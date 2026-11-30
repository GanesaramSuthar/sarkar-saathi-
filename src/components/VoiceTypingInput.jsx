import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Square, Send, Trash2, X, AlertCircle, Loader2 } from 'lucide-react';
import { useWebSpeechRecognition } from '../hooks/useWebSpeechRecognition';

/**
 * Feature One: Voice Typing beside existing chat input
 *
 * Click microphone -> speak naturally -> live text populates the input field ->
 * user can edit -> press Send to submit to AI.
 */
export default function VoiceTypingInput({
  value = '',
  onChange,
  onSend,
  lang = 'hi',
  disabled = false,
  placeholder
}) {
  const [errorMessage, setErrorMessage] = useState('');
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const timerRef = useRef(null);
  const inputRef = useRef(null);

  // Web Speech API hook configured for live interim transcription
  const {
    isSupported,
    isListening,
    startListening,
    stopListening,
    abortListening,
    error: speechError
  } = useWebSpeechRecognition({
    language: lang,
    continuous: false,
    onStart: () => {
      setErrorMessage('');
      setRecordingSeconds(0);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    },
    onInterim: (interim) => {
      // Live text streaming into the input field!
      if (onChange) onChange(interim);
    },
    onFinal: (finalText) => {
      // Final recognized text placed in input field for editing
      if (onChange) onChange(finalText);
      stopTimer();
      inputRef.current?.focus();
    },
    onError: (err) => {
      setErrorMessage(err);
      stopTimer();
    },
    onEnd: () => {
      stopTimer();
    }
  });

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRecordingSeconds(0);
  };

  useEffect(() => {
    return () => stopTimer();
  }, []);

  const handleMicToggle = async () => {
    if (disabled) return;

    if (isListening) {
      stopListening();
    } else {
      setErrorMessage('');
      const started = await startListening();
      if (!started && !isSupported) {
        setErrorMessage(
          lang === 'hi'
            ? 'आपके ब्राउज़र में आवाज़ पहचान समर्थित नहीं है। कृपया लिखकर पूछें।'
            : 'Speech recognition is not supported in this browser. Please type your query.'
        );
      }
    }
  };

  const handleCancelRecording = () => {
    abortListening();
    stopTimer();
    if (onChange) onChange('');
  };

  const handleClearText = () => {
    if (onChange) onChange('');
    inputRef.current?.focus();
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (isListening) stopListening();
    if (!value || !value.trim() || disabled) return;
    onSend(value.trim());
  };

  return (
    <div className="w-full space-y-2">
      {/* Error / Permission Alert Banner */}
      {(errorMessage || speechError) && (
        <div className="p-2.5 bg-red-50 border border-red-300 rounded-2xl flex items-center justify-between text-xs text-red-700 animate-fadeIn">
          <div className="flex items-center space-x-1.5 flex-1 mr-2">
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
            <span className="font-semibold">{errorMessage || speechError}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMessage('')}
            className="text-red-500 hover:text-red-800 font-bold px-1"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Input Form with Embedded Microphone Button */}
      <form
        onSubmit={handleSubmit}
        className={`flex items-center bg-white border-2 rounded-2xl p-1.5 transition-all shadow-sm ${
          isListening
            ? 'border-red-500 ring-4 ring-red-100 bg-red-50/20'
            : 'border-yellow-400 focus-within:border-[#172554] focus-within:ring-2 focus-within:ring-yellow-200'
        }`}
      >
        {/* Microphone Button directly beside the chat input */}
        <div className="relative flex items-center pl-1">
          {isListening && (
            <span className="absolute inset-0 rounded-xl bg-red-400 animate-ping opacity-75" />
          )}

          <button
            type="button"
            onClick={handleMicToggle}
            disabled={disabled}
            className={`p-2.5 rounded-xl transition-all flex items-center justify-center flex-shrink-0 relative ${
              isListening
                ? 'bg-red-600 text-white shadow-md active:scale-95'
                : 'bg-yellow-100 hover:bg-yellow-200 text-[#172554] active:scale-95'
            }`}
            title={
              isListening
                ? (lang === 'hi' ? 'बोलना पूरा हुआ (क्लिक करें)' : 'Stop listening')
                : (lang === 'hi' ? 'बोलकर लिखें (Click to speak)' : 'Voice typing: Click to speak')
            }
            aria-label={isListening ? 'Stop recording' : 'Start voice typing'}
          >
            {isListening ? (
              <Square className="w-5 h-5 fill-current stroke-[2.5]" />
            ) : (
              <Mic className="w-5 h-5 stroke-[2.5]" />
            )}
          </button>
        </div>

        {/* Live Recording Indicator or Timer */}
        {isListening && (
          <div className="flex items-center space-x-1 px-2 flex-shrink-0 text-red-600 font-bold text-xs">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            <span className="tabular-nums">00:{recordingSeconds < 10 ? `0${recordingSeconds}` : recordingSeconds}</span>
          </div>
        )}

        {/* The Question Input Field */}
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          disabled={disabled}
          placeholder={
            isListening
              ? (lang === 'hi' ? 'सुन रहा हूँ... आप जो बोलेंगे यहाँ लिखा जाएगा' : 'Listening... Your speech will appear here')
              : (placeholder || (lang === 'hi' ? 'बोलकर या लिखकर पूछें (उदा. मुझे किसान योजना चाहिए)...' : 'Speak or type your question here...'))
          }
          className="flex-1 bg-transparent px-3 py-2 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 font-medium focus:outline-none min-w-0"
        />

        {/* Cancel Recording / Clear Button */}
        {isListening ? (
          <button
            type="button"
            onClick={handleCancelRecording}
            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
            title={lang === 'hi' ? 'रद्द करें' : 'Cancel'}
          >
            <X className="w-4 h-4" />
          </button>
        ) : value ? (
          <button
            type="button"
            onClick={handleClearText}
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
            title={lang === 'hi' ? 'हटाएं' : 'Clear text'}
          >
            <X className="w-4 h-4" />
          </button>
        ) : null}

        {/* Send Button */}
        <button
          type="submit"
          disabled={!value.trim() || disabled}
          className="p-2.5 bg-[#172554] hover:bg-blue-900 disabled:bg-gray-200 disabled:text-gray-400 text-white rounded-xl transition-all shadow-sm flex items-center justify-center flex-shrink-0 ml-1 active:scale-95"
          aria-label="Send query"
          title={lang === 'hi' ? 'प्रश्न भेजें' : 'Send question'}
        >
          <Send className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </form>
    </div>
  );
}
