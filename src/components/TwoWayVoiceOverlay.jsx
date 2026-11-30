import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Square, 
  RotateCcw, 
  X, 
  Sparkles, 
  ArrowRight, 
  Bot, 
  User, 
  Radio, 
  Loader2, 
  AlertCircle,
  HelpCircle,
  Repeat
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWebSpeechRecognition } from '../hooks/useWebSpeechRecognition';

/**
 * Feature Two: Real Two-Way Voice Conversation (ChatGPT Voice Mode Style)
 *
 * User speaks -> Speech converted to text -> AI backend generates response ->
 * Response spoken aloud via SpeechSynthesis -> Microphone automatically listens
 * again for next question in continuous conversation!
 */
export default function TwoWayVoiceOverlay({
  onSendMessage,
  lang = 'hi',
  onLanguageChange,
  speakText,
  stopSpeaking,
  isSpeaking,
  onClose,
  latestAiMessage,
  isThinking = false
}) {
  // Voice Mode States: 'IDLE' | 'LISTENING' | 'PROCESSING' | 'AI_SPEAKING' | 'ERROR'
  const [voiceState, setVoiceState] = useState('IDLE');
  const [continuousMode, setContinuousMode] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [lastUserSpeech, setLastUserSpeech] = useState('');
  const [statusText, setStatusText] = useState('');
  const [recordingSeconds, setRecordingSeconds] = useState(0);

  const timerRef = useRef(null);
  const isMountedRef = useRef(true);
  const lastProcessedSpeechRef = useRef('');

  // Setup Web Speech Recognition Hook
  const {
    isSupported,
    isListening,
    startListening,
    stopListening,
    abortListening,
    error: speechError,
    setError: setSpeechError
  } = useWebSpeechRecognition({
    language: lang,
    continuous: false,
    onStart: () => {
      setVoiceState('LISTENING');
      setStatusText(lang === 'hi' ? 'सुन रहा हूँ... अपनी बात बोलिए' : 'Listening... Speak your question');
      startTimer();
    },
    onInterim: (interim) => {
      setCurrentTranscript(interim);
    },
    onFinal: (finalText) => {
      stopTimer();
      handleFinalUserSpeech(finalText);
    },
    onError: (err) => {
      stopTimer();
      setVoiceState('ERROR');
      setStatusText(err);
    },
    onEnd: () => {
      stopTimer();
      // If we ended without text and still in LISTENING state
      if (voiceState === 'LISTENING' && !currentTranscript) {
        setVoiceState('IDLE');
        setStatusText(lang === 'hi' ? 'माइक पर टैप करके पूछें' : 'Tap microphone to speak');
      }
    }
  });

  const startTimer = () => {
    stopTimer();
    setRecordingSeconds(0);
    timerRef.current = setInterval(() => {
      setRecordingSeconds(prev => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRecordingSeconds(0);
  };

  // Safe trigger to start listening (only if not already speaking or unmounted)
  const safeStartListening = useCallback(() => {
    if (!isMountedRef.current) return;
    stopSpeaking();
    setCurrentTranscript('');
    startListening();
  }, [startListening, stopSpeaking]);

  // Handle final transcribed text from user speech
  const handleFinalUserSpeech = async (speechText) => {
    const clean = speechText?.trim();
    if (!clean) {
      setVoiceState('IDLE');
      setStatusText(lang === 'hi' ? 'कोई आवाज़ सुनाई नहीं दी। दोबारा बोलने के लिए टैप करें।' : 'No speech heard. Tap to speak again.');
      return;
    }

    // Prevent duplicate submission of identical transcript in quick succession
    if (clean === lastProcessedSpeechRef.current && voiceState === 'PROCESSING') return;
    lastProcessedSpeechRef.current = clean;

    setLastUserSpeech(clean);
    setCurrentTranscript('');
    setVoiceState('PROCESSING');
    setStatusText(lang === 'hi' ? 'सरकार साथी AI सोच रहा है...' : 'Sarkar Saathi AI is processing...');

    try {
      // Send to existing AI backend
      const result = await onSendMessage(clean);

      if (!isMountedRef.current) return;

      const replyText = result?.replyText || (typeof result === 'string' ? result : '');

      if (replyText) {
        setVoiceState('AI_SPEAKING');
        setStatusText(lang === 'hi' ? 'AI जवाब दे रहा है...' : 'AI is speaking response...');

        if (!isMuted) {
          // Play speech synthesis with event callback for continuous conversation!
          speakText(replyText, {
            lang: lang === 'hi' ? 'hi-IN' : 'en-IN',
            onStart: () => {
              if (isMountedRef.current) setVoiceState('AI_SPEAKING');
            },
            onEnd: () => {
              // Core of Feature Two: After AI finishes speaking, auto-listen again!
              if (isMountedRef.current) {
                if (continuousMode) {
                  setTimeout(() => {
                    if (isMountedRef.current && continuousMode) {
                      safeStartListening();
                    } else {
                      setVoiceState('IDLE');
                      setStatusText(lang === 'hi' ? 'बोलने के लिए टैप करें' : 'Tap to speak');
                    }
                  }, 600); // 600ms natural conversational pause
                } else {
                  setVoiceState('IDLE');
                  setStatusText(lang === 'hi' ? 'अगला सवाल पूछने के लिए माइक दबाएं' : 'Tap microphone for next question');
                }
              }
            },
            onError: () => {
              if (isMountedRef.current) {
                setVoiceState('IDLE');
                setStatusText(lang === 'hi' ? 'बोलने के लिए टैप करें' : 'Tap to speak');
              }
            }
          });
        } else {
          // If muted, wait a brief pause then listen again if continuous
          if (continuousMode) {
            setTimeout(() => {
              if (isMountedRef.current && continuousMode) safeStartListening();
            }, 1200);
          } else {
            setVoiceState('IDLE');
          }
        }
      } else {
        setVoiceState('IDLE');
      }
    } catch (err) {
      console.error('Two-way voice error:', err);
      if (isMountedRef.current) {
        setVoiceState('ERROR');
        setStatusText(err.message || 'त्रुटि हुई। कृपया दोबारा पूछें।');
      }
    }
  };

  // User taps the central Orb
  const handleCentralOrbClick = () => {
    if (voiceState === 'AI_SPEAKING') {
      // Natural interruption: user wants to interrupt AI speech and speak immediately!
      stopSpeaking();
      safeStartListening();
    } else if (voiceState === 'LISTENING') {
      // User tapped to finish speaking manually
      stopListening();
    } else if (voiceState === 'PROCESSING') {
      // Currently generating reply, do not interfere
    } else {
      // IDLE or ERROR: start listening
      safeStartListening();
    }
  };

  // Replay last AI response
  const handleReplayResponse = () => {
    if (latestAiMessage?.text) {
      setVoiceState('AI_SPEAKING');
      speakText(latestAiMessage.text, {
        lang: lang === 'hi' ? 'hi-IN' : 'en-IN',
        onEnd: () => {
          if (isMountedRef.current) {
            setVoiceState('IDLE');
          }
        }
      });
    }
  };

  // Toggle Mute
  const handleToggleMute = () => {
    if (!isMuted) {
      stopSpeaking();
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
  };

  // Clean exit from Voice Mode
  const handleExitVoiceMode = () => {
    isMountedRef.current = false;
    abortListening();
    stopSpeaking();
    stopTimer();
    if (onClose) onClose();
  };

  // Auto-start listening on initial launch
  useEffect(() => {
    isMountedRef.current = true;
    const timer = setTimeout(() => {
      safeStartListening();
    }, 400);

    return () => {
      isMountedRef.current = false;
      stopTimer();
      abortListening();
      stopSpeaking();
    };
  }, []);

  return (
    <div className="bg-white rounded-3xl border-2 border-yellow-400 p-5 shadow-2xl relative overflow-hidden transition-all animate-fadeIn">
      {/* Decorative top ambient glow */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 transition-colors duration-500 ${
        voiceState === 'LISTENING' ? 'bg-red-500 animate-pulse' :
        voiceState === 'PROCESSING' ? 'bg-amber-400 animate-pulse' :
        voiceState === 'AI_SPEAKING' ? 'bg-[#172554] animate-pulse' :
        'bg-yellow-400'
      }`} />

      {/* Top Header inside Voice Mode */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-[#172554] text-[#F5B91B] flex items-center justify-center font-bold text-xs shadow-sm">
            <Radio className="w-4 h-4 animate-pulse text-[#F5B91B]" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-[#172554] flex items-center space-x-1.5">
              <span>{lang === 'hi' ? 'दोतरफा वॉइस बातचीत' : 'Two-Way Voice Mode'}</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-full">
                Live
              </span>
            </h3>
            <p className="text-[11px] text-gray-500 font-medium">
              {continuousMode 
                ? (lang === 'hi' ? 'लगातार बातचीत चालू (Continuous On)' : 'Continuous Voice Active')
                : (lang === 'hi' ? 'सिंगल प्रश्न मोड' : 'Single Question Mode')}
            </p>
          </div>
        </div>

        {/* Header Action Buttons: Language + Close */}
        <div className="flex items-center space-x-1.5">
          {/* Language Switcher */}
          <div className="flex bg-gray-100 p-0.5 rounded-full text-xs">
            <button
              type="button"
              onClick={() => onLanguageChange && onLanguageChange('hi')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                lang === 'hi' ? 'bg-[#172554] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              हिन्दी
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange && onLanguageChange('en')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                lang === 'en' ? 'bg-[#172554] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              English
            </button>
          </div>

          {/* Exit Voice Mode Button */}
          <button
            type="button"
            onClick={handleExitVoiceMode}
            className="p-1.5 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"
            title={lang === 'hi' ? 'वॉइस मोड बंद करें' : 'Exit Voice Mode'}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Central Interactive Voice Orb Section */}
      <div className="py-6 sm:py-8 flex flex-col items-center justify-center relative">
        {/* Ambient Ring Animations based on state */}
        <div className="relative flex items-center justify-center">
          {voiceState === 'LISTENING' && (
            <>
              <span className="absolute w-36 h-36 rounded-full bg-red-400 opacity-20 animate-ping" />
              <span className="absolute w-48 h-48 rounded-full bg-red-300 opacity-15 animate-pulse" />
            </>
          )}

          {voiceState === 'AI_SPEAKING' && (
            <>
              <span className="absolute w-36 h-36 rounded-full bg-blue-400 opacity-25 animate-ping" />
              <span className="absolute w-44 h-44 rounded-full bg-yellow-400 opacity-20 animate-pulse" />
            </>
          )}

          {voiceState === 'PROCESSING' && (
            <span className="absolute w-36 h-36 rounded-full border-4 border-dashed border-amber-400 animate-spin" />
          )}

          {/* The Large Central Interactive Orb */}
          <button
            type="button"
            onClick={handleCentralOrbClick}
            className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full flex flex-col items-center justify-center shadow-2xl transition-all duration-300 active:scale-95 relative z-10 ${
              voiceState === 'LISTENING'
                ? 'bg-gradient-to-tr from-red-600 to-red-500 text-white ring-8 ring-red-200 shadow-red-200'
                : voiceState === 'AI_SPEAKING'
                ? 'bg-gradient-to-tr from-[#172554] to-blue-900 text-[#F5B91B] ring-8 ring-blue-100 shadow-blue-200'
                : voiceState === 'PROCESSING'
                ? 'bg-gradient-to-tr from-yellow-500 to-amber-500 text-white ring-8 ring-yellow-200'
                : 'bg-gradient-to-tr from-[#F5B91B] to-yellow-400 text-[#172554] ring-8 ring-yellow-100 hover:ring-yellow-200'
            }`}
            aria-label="Toggle voice conversation"
          >
            {voiceState === 'LISTENING' ? (
              <>
                <Square className="w-10 h-10 fill-current stroke-[2.5]" />
                <span className="text-[11px] font-black uppercase mt-1 tracking-wider">
                  {lang === 'hi' ? 'रोकें' : 'Stop'}
                </span>
              </>
            ) : voiceState === 'AI_SPEAKING' ? (
              <>
                <Volume2 className="w-10 h-10 animate-bounce stroke-[2.5]" />
                <span className="text-[10px] font-black uppercase mt-1 tracking-wider text-white">
                  {lang === 'hi' ? 'बोल रहा है' : 'Speaking'}
                </span>
              </>
            ) : voiceState === 'PROCESSING' ? (
              <>
                <Loader2 className="w-10 h-10 animate-spin" />
                <span className="text-[10px] font-black uppercase mt-1 tracking-wider">
                  {lang === 'hi' ? 'सोच रहा है' : 'Thinking'}
                </span>
              </>
            ) : (
              <>
                <Mic className="w-11 h-11 stroke-[2.5]" />
                <span className="text-[11px] font-black uppercase mt-1 tracking-wider">
                  {lang === 'hi' ? 'बोलें' : 'Speak'}
                </span>
              </>
            )}
          </button>
        </div>

        {/* State Feedback Badge & Subtitle */}
        <div className="text-center mt-5 space-y-1 max-w-sm">
          <div className="flex items-center justify-center space-x-2">
            {voiceState === 'LISTENING' && (
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
            )}
            {voiceState === 'AI_SPEAKING' && (
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
            )}
            <p className="text-sm font-extrabold text-[#172554] tracking-tight">
              {statusText || (lang === 'hi' ? 'बोलकर बातचीत करें' : 'Talk with Sarkar Saathi AI')}
            </p>
          </div>

          {/* Hint text */}
          <p className="text-xs text-gray-500 font-medium">
            {voiceState === 'AI_SPEAKING'
              ? (lang === 'hi' ? 'बीच में रोकने के लिए बटन पर टैप करें (Tap to interrupt)' : 'Tap orb to interrupt and ask your next question')
              : voiceState === 'LISTENING'
              ? (lang === 'hi' ? 'बोलना पूरा होने पर AI खुद जवाब देगा' : 'AI will automatically reply when you finish')
              : (lang === 'hi' ? 'कोई भी सरकारी योजना या पात्रता के बारे में पूछें' : 'Ask about any scheme or eligibility rules')}
          </p>
        </div>
      </div>

      {/* Live Transcript Subtitles Box (What citizen said or is saying) */}
      {(currentTranscript || lastUserSpeech) && (
        <div className="mb-3 p-3 bg-yellow-50/70 border border-yellow-300 rounded-2xl animate-fadeIn">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-gray-600 mb-1">
            <User className="w-3.5 h-3.5 text-[#172554]" />
            <span>{lang === 'hi' ? 'आपकी बात:' : 'You said:'}</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-gray-900 leading-snug">
            {currentTranscript || lastUserSpeech}
            {currentTranscript && <span className="animate-pulse"> ...</span>}
          </p>
        </div>
      )}

      {/* Latest AI Spoken Response Card */}
      {latestAiMessage?.text && voiceState !== 'PROCESSING' && (
        <div className="mb-4 p-3.5 bg-white border-2 border-gray-200 rounded-2xl shadow-xs space-y-2 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-[#172554]">
              <Bot className="w-4 h-4 text-amber-500" />
              <span>Sarkar Saathi AI:</span>
            </div>
            <button
              type="button"
              onClick={handleReplayResponse}
              className="text-xs font-bold text-blue-900 hover:text-blue-700 flex items-center space-x-1"
              title="Replay Audio"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{lang === 'hi' ? 'दोबारा सुनें' : 'Replay'}</span>
            </button>
          </div>
          <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
            {latestAiMessage.text}
          </p>

          {/* Scheme pills if AI recommended any */}
          {latestAiMessage.recommendedSchemes && latestAiMessage.recommendedSchemes.length > 0 && (
            <div className="pt-1 flex flex-wrap gap-1.5">
              {latestAiMessage.recommendedSchemes.map(s => (
                <Link
                  key={s.id}
                  to={`/scheme/${s.id}`}
                  className="px-2.5 py-1 bg-yellow-100 hover:bg-yellow-200 text-[#172554] rounded-lg text-[11px] font-bold inline-flex items-center space-x-1 transition-colors"
                >
                  <span>{s.code || s.name}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Bottom Voice Controls Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-xs">
        {/* Continuous Conversation Toggle Switch */}
        <label className="flex items-center space-x-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={continuousMode}
            onChange={(e) => setContinuousMode(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-8 h-4 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-[#172554] relative" />
          <span className="font-bold text-gray-700 text-xs">
            {lang === 'hi' ? 'लगातार बातचीत (Continuous)' : 'Auto-listen Next'}
          </span>
        </label>

        {/* Audio Mute & Close Controls */}
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={handleToggleMute}
            className={`px-3 py-1.5 rounded-xl font-bold flex items-center space-x-1 transition-colors ${
              isMuted
                ? 'bg-red-100 text-red-700'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
            title={isMuted ? 'Unmute AI' : 'Mute AI'}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{isMuted ? (lang === 'hi' ? 'अनम्यूट करें' : 'Unmute') : (lang === 'hi' ? 'म्यूट' : 'Mute')}</span>
          </button>

          <button
            type="button"
            onClick={handleExitVoiceMode}
            className="px-3 py-1.5 rounded-xl bg-yellow-100 hover:bg-yellow-200 text-[#172554] font-extrabold transition-colors"
          >
            {lang === 'hi' ? 'टेक्स्ट चैट पर जाएं' : 'Switch to Text Chat'}
          </button>
        </div>
      </div>
    </div>
  );
}
