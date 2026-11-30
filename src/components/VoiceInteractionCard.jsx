import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  MicOff, 
  Square, 
  Send, 
  RotateCcw, 
  Trash2, 
  Check, 
  AlertCircle, 
  Sparkles, 
  Radio, 
  Settings2, 
  ChevronDown,
  Volume2,
  Loader2
} from 'lucide-react';
import { AudioRecorder } from '../utils/audioRecorder';
import { fetchVoiceProviderStatus, transcribeAudioViaBackend } from '../services/voiceService';

export default function VoiceInteractionCard({
  onSendMessage,
  lang = 'hi',
  onLanguageChange,
  isAiThinking = false
}) {
  // Voice provider configuration state
  const [providerConfig, setProviderConfig] = useState({
    configuredProvider: 'wispr',
    activeProvider: 'web_speech',
    fallbackActive: true,
    fallbackReason: 'Checking voice providers...',
    providers: {
      wispr: { name: 'Wispr Flow', configured: false },
      openai_whisper: { name: 'OpenAI Whisper', configured: false },
      web_speech: { name: 'Browser Web Speech API', configured: true }
    }
  });

  const [selectedProvider, setSelectedProvider] = useState('wispr');
  const [showProviderModal, setShowProviderModal] = useState(false);

  // Workflow states: 'idle' | 'recording' | 'transcribing' | 'reviewing'
  const [voiceState, setVoiceState] = useState('idle');
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioLevel, setAudioLevel] = useState(0);
  const [waveformBars, setWaveformBars] = useState([15, 20, 25, 40, 25, 20, 15, 20, 30, 20, 15, 10]);

  // Transcribed text and manual input
  const [transcribedText, setTranscribedText] = useState('');
  const [manualText, setManualText] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const audioRecorderRef = useRef(null);
  const recognitionRef = useRef(null);
  const timerRef = useRef(null);
  const textareaRef = useRef(null);

  // Load voice provider configuration on mount
  useEffect(() => {
    loadProviderConfig();
    return () => {
      cleanupActiveRecording();
    };
  }, []);

  const loadProviderConfig = async () => {
    try {
      const config = await fetchVoiceProviderStatus();
      setProviderConfig(config);
      setSelectedProvider(config.configuredProvider || 'wispr');
    } catch (e) {
      console.warn('Could not load voice config:', e);
    }
  };

  const cleanupActiveRecording = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioRecorderRef.current) {
      audioRecorderRef.current.cleanup();
      audioRecorderRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (_) {}
      recognitionRef.current = null;
    }
  };

  // Start voice recording session
  const startRecording = async () => {
    setErrorMessage('');
    setStatusMessage('');
    cleanupActiveRecording();

    // Determine whether to use Backend Audio Recording (Wispr/Whisper) or Web Speech API
    const useWebSpeechDirectly = 
      selectedProvider === 'web_speech' || 
      (selectedProvider === 'wispr' && !providerConfig.providers?.wispr?.configured && !window.location.search.includes('force_wispr'));

    if (useWebSpeechDirectly) {
      startWebSpeechRecognition();
    } else {
      startAudioStreamRecording();
    }
  };

  // Mode A: AudioStream Recording for Wispr Flow / OpenAI Whisper
  const startAudioStreamRecording = async () => {
    try {
      const recorder = new AudioRecorder();
      audioRecorderRef.current = recorder;

      await recorder.startRecording((level, freqData) => {
        setAudioLevel(level);
        if (freqData && freqData.length > 0) {
          // Sample 12 frequencies for animated visualizer bars
          const step = Math.floor(freqData.length / 12);
          const newBars = [];
          for (let i = 0; i < 12; i++) {
            const val = freqData[i * step] || 10;
            const heightPercent = Math.max(12, Math.min(100, Math.round((val / 255) * 100)));
            newBars.push(heightPercent);
          }
          setWaveformBars(newBars);
        }
      });

      setVoiceState('recording');
      setRecordingSeconds(0);
      setStatusMessage(lang === 'hi' ? 'Wispr Flow सुन रहा है... बोलिए' : 'Wispr Flow listening... Speak now');

      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => {
          if (prev >= 45) {
            // Auto stop at 45 seconds safety cap
            stopAudioStreamRecording();
            return prev;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (err) {
      console.error('Mic access error:', err);
      setVoiceState('idle');
      if (err.name === 'NotAllowedError') {
        setErrorMessage(
          lang === 'hi'
            ? 'माइक्रोफ़ोन की अनुमति अस्वीकृत है। कृपया ब्राउज़र सेटिंग्स में माइक्रोफ़ोन चालू करें।'
            : 'Microphone permission denied. Please allow microphone access in your browser settings.'
        );
      } else {
        // Smoothly fall back to Web Speech API
        console.log('Falling back to Web Speech API due to media recorder error');
        startWebSpeechRecognition();
      }
    }
  };

  // Stop AudioStream Recording and submit to Wispr Flow
  const stopAudioStreamRecording = async () => {
    if (!audioRecorderRef.current) return;

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setVoiceState('transcribing');
    setStatusMessage(
      lang === 'hi' 
        ? 'Wispr Flow द्वारा आवाज़ को टेक्स्ट में बदला जा रहा है...' 
        : 'Transcribing speech via Wispr Flow AI...'
    );

    try {
      const { base64, durationSeconds } = await audioRecorderRef.current.stopRecording();
      audioRecorderRef.current = null;

      if (durationSeconds < 0.6) {
        setVoiceState('idle');
        setStatusMessage(lang === 'hi' ? 'आवाज़ बहुत छोटी थी, कृपया दोबारा बोलें।' : 'Audio too short. Please try again.');
        return;
      }

      // Submit to backend voice service
      const result = await transcribeAudioViaBackend({
        audioBase64: base64,
        language: lang === 'hi' ? 'hi' : 'en',
        provider: selectedProvider,
        context: {
          app: { name: 'Sarkar Saathi AI', type: 'ai' }
        }
      });

      if (result.success && result.text) {
        setTranscribedText(result.text.trim());
        setVoiceState('reviewing');
        setStatusMessage(
          lang === 'hi'
            ? `ट्रांसक्रिप्शन पूरा हुआ (${result.provider === 'wispr' ? 'Wispr Flow' : result.provider})। नीचे संदेश जांचें या बदलें:`
            : `Transcribed successfully via ${result.provider === 'wispr' ? 'Wispr Flow' : result.provider}. Review below:`
        );
      } else if (result.fallbackToWebSpeech) {
        // Wispr key not configured or pending approval: seamlessly invoke Web Speech fallback
        console.log('Backend suggested fallback to Web Speech:', result.message);
        setStatusMessage(
          lang === 'hi'
            ? 'Wispr Flow अनुमोदन प्रक्रिया में है; वेब स्पीच बैकअप सक्रिय किया गया।'
            : 'Wispr API pending approval; using browser Web Speech fallback.'
        );
        startWebSpeechRecognition();
      } else {
        throw new Error(result.message || 'Transcription returned empty');
      }
    } catch (err) {
      console.warn('Wispr transcription error:', err);
      // Fallback to Web Speech API
      setVoiceState('idle');
      setErrorMessage(
        lang === 'hi'
          ? `Wispr सेवा से उत्तर नहीं मिला। आप वेब स्पीच मोड में बोल सकते हैं। (${err.message})`
          : `Wispr voice service unavailable: ${err.message}. Try Web Speech mode.`
      );
    }
  };

  // Mode B: Browser Web Speech API (Working Fallback)
  const startWebSpeechRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceState('idle');
      setErrorMessage(
        lang === 'hi'
          ? 'आपके ब्राउज़र में आवाज़ पहचान समर्थित नहीं है। कृपया लिखकर पूछें।'
          : 'Web Speech recognition not supported in this browser. Please type below.'
      );
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
      recognition.continuous = false;
      recognition.interimResults = true;

      recognition.onstart = () => {
        setVoiceState('recording');
        setRecordingSeconds(0);
        setStatusMessage(
          lang === 'hi' ? 'वेब स्पीच सुन रहा है... बोलिए' : 'Web Speech listening... Speak now'
        );

        timerRef.current = setInterval(() => {
          setRecordingSeconds((prev) => prev + 1);
        }, 1000);
      };

      let interimResult = '';
      recognition.onresult = (event) => {
        let final = '';
        interimResult = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            final += event.results[i][0].transcript;
          } else {
            interimResult += event.results[i][0].transcript;
          }
        }

        if (interimResult) {
          setTranscribedText(interimResult);
        }

        if (final) {
          setTranscribedText(final.trim());
          setVoiceState('reviewing');
          setStatusMessage(
            lang === 'hi'
              ? 'आवाज़ पहचानी गई! भेजने से पहले नीचे अपना प्रश्न जांचें या संपादित करें:'
              : 'Speech captured! Review or edit your query below before sending:'
          );
        }
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error !== 'no-speech') {
          setErrorMessage(
            lang === 'hi' ? `आवाज़ पहचान त्रुटि: ${event.error}` : `Recognition error: ${event.error}`
          );
        }
        cleanupActiveRecording();
        setVoiceState('idle');
      };

      recognition.onend = () => {
        if (voiceState === 'recording') {
          if (interimResult && !transcribedText) {
            setTranscribedText(interimResult.trim());
            setVoiceState('reviewing');
          } else if (!transcribedText) {
            setVoiceState('idle');
            setStatusMessage('');
          }
        }
        cleanupActiveRecording();
      };

      recognition.start();
    } catch (err) {
      console.error(err);
      setVoiceState('idle');
      setErrorMessage(err.message);
    }
  };

  const stopWebSpeechRecognition = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (_) {}
    }
  };

  // Primary toggle action for the central microphone button
  const handleMicrophoneClick = () => {
    if (voiceState === 'recording') {
      if (audioRecorderRef.current) {
        stopAudioStreamRecording();
      } else {
        stopWebSpeechRecognition();
      }
    } else if (voiceState === 'idle' || voiceState === 'error') {
      startRecording();
    } else if (voiceState === 'reviewing') {
      // If already reviewing, tapping mic restarts recording (Retry)
      handleRetry();
    }
  };

  // Workflow Action 1: Discard/Clear transcription
  const handleClear = () => {
    setTranscribedText('');
    setVoiceState('idle');
    setStatusMessage('');
    setErrorMessage('');
    cleanupActiveRecording();
  };

  // Workflow Action 2: Retry speaking
  const handleRetry = () => {
    setTranscribedText('');
    startRecording();
  };

  // Workflow Action 3: Send confirmed message to AI
  const handleSend = () => {
    const textToSend = transcribedText.trim();
    if (!textToSend) return;

    onSendMessage(textToSend);
    setTranscribedText('');
    setVoiceState('idle');
    setStatusMessage('');
  };

  // Direct manual text submit
  const handleManualSubmit = (e) => {
    e?.preventDefault();
    if (!manualText.trim()) return;
    onSendMessage(manualText.trim());
    setManualText('');
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-yellow-300 p-4 sm:p-5 shadow-lg relative overflow-hidden transition-all">
      {/* Top Controls: Provider Badge & Language Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-gray-100 text-xs">
        {/* Voice Provider Badge / Switcher */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowProviderModal(!showProviderModal)}
            className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-yellow-50 hover:bg-yellow-100 border border-yellow-300 text-[#172554] font-bold transition-colors"
            title="Configure Voice Provider"
          >
            <Radio className={`w-3.5 h-3.5 ${providerConfig.providers?.wispr?.configured ? 'text-green-600' : 'text-amber-500'}`} />
            <span>
              Voice Engine: {providerConfig.providers?.wispr?.configured ? 'Wispr Flow' : 'Wispr (Web Speech Fallback)'}
            </span>
            <ChevronDown className="w-3 h-3 text-gray-500" />
          </button>
        </div>

        {/* Language Selection Pills */}
        <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-full">
          <button
            type="button"
            onClick={() => onLanguageChange && onLanguageChange('hi')}
            className={`px-3 py-1 rounded-full text-xs font-black transition-all ${
              lang === 'hi'
                ? 'bg-[#172554] text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            हिन्दी
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange && onLanguageChange('en')}
            className={`px-3 py-1 rounded-full text-xs font-black transition-all ${
              lang === 'en'
                ? 'bg-[#172554] text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Provider Details Popover Modal */}
      {showProviderModal && (
        <div className="mb-4 p-3.5 bg-yellow-50/70 border-2 border-yellow-300 rounded-2xl text-xs space-y-2 animate-fadeIn">
          <div className="flex items-center justify-between font-bold text-[#172554]">
            <span className="flex items-center space-x-1.5">
              <Settings2 className="w-4 h-4 text-[#F5B91B]" />
              <span>Voice Provider Architecture (Round 2)</span>
            </span>
            <button
              onClick={() => setShowProviderModal(false)}
              className="text-gray-500 hover:text-gray-800 font-bold"
            >
              ✕
            </button>
          </div>
          <p className="text-gray-600 leading-relaxed">
            <strong>Wispr Flow Integration:</strong> Native 16kHz WAV streaming connected to{' '}
            <code className="bg-white px-1 py-0.5 rounded border border-yellow-200">platform-api.wisprflow.ai</code>.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <div className={`p-2 rounded-xl border ${selectedProvider === 'wispr' ? 'bg-white border-[#172554]' : 'bg-gray-50 border-gray-200'}`}>
              <div className="flex items-center justify-between font-bold">
                <span>1. Wispr Flow (Primary)</span>
                {providerConfig.providers?.wispr?.configured ? (
                  <span className="text-[10px] bg-green-100 text-green-800 px-1.5 py-0.2 rounded font-bold">Active</span>
                ) : (
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded font-bold">Key Pending</span>
                )}
              </div>
              <p className="text-[11px] text-gray-500 mt-1">Configured in backend (.env: WISPR_API_KEY).</p>
            </div>
            <div className={`p-2 rounded-xl border ${selectedProvider === 'web_speech' ? 'bg-white border-[#172554]' : 'bg-gray-50 border-gray-200'}`}>
              <div className="flex items-center justify-between font-bold">
                <span>2. Web Speech API (Fallback)</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded font-bold">Ready</span>
              </div>
              <p className="text-[11px] text-gray-500 mt-1">Zero-latency offline browser fallback.</p>
            </div>
          </div>
        </div>
      )}

      {/* Error Banner */}
      {errorMessage && (
        <div className="mb-3 p-3 bg-red-50 border border-red-300 rounded-2xl flex items-start space-x-2 text-xs text-red-700 animate-shake">
          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold">{errorMessage}</p>
          </div>
          <button onClick={() => setErrorMessage('')} className="font-bold text-red-600 hover:text-red-800">
            ✕
          </button>
        </div>
      )}

      {/* Central Visual State Area */}
      {voiceState === 'recording' && (
        <div className="py-2 flex flex-col items-center justify-center space-y-3 animate-fadeIn">
          {/* Animated Waveform Visualizer */}
          <div className="flex items-end justify-center space-x-1.5 h-16 w-full max-w-xs px-4">
            {waveformBars.map((height, idx) => (
              <div
                key={idx}
                className="w-2 rounded-full transition-all duration-75"
                style={{
                  height: `${height}%`,
                  backgroundColor: idx % 2 === 0 ? '#F5B91B' : '#172554'
                }}
              />
            ))}
          </div>

          {/* Recording Timer & Status */}
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
            <span className="text-sm font-black text-red-600 tracking-wider">
              00:{recordingSeconds < 10 ? `0${recordingSeconds}` : recordingSeconds}
            </span>
            <span className="text-xs font-bold text-gray-600">
              {statusMessage || (lang === 'hi' ? 'बोल रहे हैं... पूरा होने पर लाल बटन दबाएं' : 'Speaking... Tap red button when done')}
            </span>
          </div>
        </div>
      )}

      {voiceState === 'transcribing' && (
        <div className="py-6 flex flex-col items-center justify-center space-y-3 animate-fadeIn">
          <Loader2 className="w-10 h-10 text-[#F5B91B] animate-spin" />
          <p className="text-sm font-bold text-[#172554] animate-pulse">
            {statusMessage}
          </p>
        </div>
      )}

      {/* WORKFLOW STAGE: Reviewing & Editing Transcribed Text */}
      {voiceState === 'reviewing' && (
        <div className="mb-4 p-4 bg-yellow-50/80 rounded-2xl border-2 border-yellow-400 space-y-3 animate-fadeIn shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#172554] flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>{lang === 'hi' ? 'बोलने के बाद लिखा गया संदेश (जांचें या बदलें):' : 'Speech Transcribed (Review & Edit):'}</span>
            </span>
            <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
              {lang === 'hi' ? 'संपादन योग्य' : 'Editable'}
            </span>
          </div>

          {/* Editable Textarea */}
          <textarea
            ref={textareaRef}
            value={transcribedText}
            onChange={(e) => setTranscribedText(e.target.value)}
            rows={3}
            placeholder={lang === 'hi' ? 'यहाँ अपना प्रश्न संपादित करें...' : 'Edit your question here...'}
            className="w-full bg-white border-2 border-yellow-300 rounded-xl p-3 text-sm sm:text-base font-semibold text-gray-900 focus:outline-none focus:border-[#172554] shadow-inner resize-none"
          />

          {/* Action Button Row: Clear | Retry | Send */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center space-x-2">
              {/* Clear Button */}
              <button
                type="button"
                onClick={handleClear}
                className="px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs flex items-center space-x-1.5 transition-colors"
                title="Discard transcription"
              >
                <Trash2 className="w-3.5 h-3.5 text-red-500" />
                <span>{lang === 'hi' ? 'हटाएं' : 'Clear'}</span>
              </button>

              {/* Retry Button */}
              <button
                type="button"
                onClick={handleRetry}
                className="px-3.5 py-2 rounded-xl bg-yellow-100 hover:bg-yellow-200 text-[#172554] font-bold text-xs flex items-center space-x-1.5 transition-colors"
                title="Re-record speech"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'hi' ? 'दोबारा बोलें' : 'Retry'}</span>
              </button>
            </div>

            {/* Confirm & Send Button */}
            <button
              type="button"
              onClick={handleSend}
              disabled={!transcribedText.trim() || isAiThinking}
              className="px-5 py-2.5 rounded-xl bg-[#172554] hover:bg-blue-900 disabled:bg-gray-300 text-white font-extrabold text-xs sm:text-sm flex items-center space-x-2 transition-transform active:scale-95 shadow-md"
            >
              <span>{lang === 'hi' ? 'प्रश्न पूछें' : 'Send to AI'}</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Large Central Microphone Button (Visible in Idle or Recording) */}
      {voiceState !== 'reviewing' && voiceState !== 'transcribing' && (
        <div className="flex flex-col items-center justify-center my-2">
          <div className="relative">
            {/* Audio Wave Ring when recording */}
            {voiceState === 'recording' && (
              <span className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-60" />
            )}

            <button
              type="button"
              onClick={handleMicrophoneClick}
              disabled={isAiThinking}
              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center transition-all shadow-xl active:scale-95 ${
                voiceState === 'recording'
                  ? 'bg-red-600 text-white voice-wave-active ring-8 ring-red-200'
                  : 'bg-[#F5B91B] hover:bg-yellow-400 text-[#172554] ring-4 ring-yellow-200 hover:ring-yellow-300'
              }`}
              aria-label={voiceState === 'recording' ? 'Stop recording' : 'Start speaking'}
            >
              {voiceState === 'recording' ? (
                <>
                  <Square className="w-8 h-8 fill-current stroke-[2.5]" />
                  <span className="text-[10px] font-black uppercase mt-1">
                    {lang === 'hi' ? 'रोकें' : 'Stop'}
                  </span>
                </>
              ) : (
                <>
                  <Mic className="w-9 h-9 sm:w-10 sm:h-10 stroke-[2.5]" />
                  <span className="text-[10px] font-black uppercase mt-0.5">
                    {lang === 'hi' ? 'बोलें' : 'Speak'}
                  </span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs font-bold text-gray-700 text-center mt-2.5">
            {voiceState === 'recording'
              ? (lang === 'hi' ? 'बोलना पूरा होने पर बटन दबाएं' : 'Tap to finish speaking')
              : (lang === 'hi' ? 'माइक दबाकर अपनी भाषा (हिन्दी/English) में पूछें' : 'Tap microphone and speak in Hindi or English')}
          </p>
        </div>
      )}

      {/* Alternative Direct Text Input Form */}
      <form onSubmit={handleManualSubmit} className="w-full mt-3 flex items-center space-x-2 pt-3 border-t border-gray-100">
        <input
          type="text"
          value={manualText}
          onChange={(e) => setManualText(e.target.value)}
          disabled={isAiThinking}
          placeholder={lang === 'hi' ? 'या यहाँ लिखकर पूछें (उदा. मुझे किसान योजना चाहिए)...' : 'Or type your question here...'}
          className="flex-1 bg-gray-50 border-2 border-gray-200 rounded-2xl py-2.5 px-4 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-[#172554] focus:bg-white font-medium"
        />
        <button
          type="submit"
          disabled={!manualText.trim() || isAiThinking}
          className="p-2.5 bg-[#172554] hover:bg-blue-900 disabled:bg-gray-300 text-white rounded-2xl transition-colors shadow-sm flex items-center justify-center flex-shrink-0"
          aria-label="Send message"
        >
          <Send className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </form>
    </div>
  );
}
