import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Mic, 
  Volume2, 
  VolumeX, 
  Square, 
  RotateCcw, 
  X, 
  ArrowRight, 
  Bot, 
  User, 
  Radio, 
  Loader2, 
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWebSpeechRecognition } from '../hooks/useWebSpeechRecognition';

/**
 * Feature Two: Real Two-Way AI Voice Conversation
 * (ChatGPT Voice Mode & Gemini Live Experience)
 *
 * State Machine:
 * IDLE -> LISTENING -> TRANSCRIBING -> PROCESSING -> AI_SPEAKING -> (auto-loop back to LISTENING if continuous)
 *
 * Robust Controls:
 * - Speech recognition is strictly paused during AI speech
 * - Interruption support: tapping Orb while AI speaks stops speech instantly and begins listening
 * - Duplicate submissions prevented
 * - Continuous conversation loop after TTS finishes
 * - Full unmount/exit cleanup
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
  // Voice states: 'IDLE' | 'LISTENING' | 'TRANSCRIBING' | 'PROCESSING' | 'AI_SPEAKING' | 'ERROR' | 'STOPPED'
  const [voiceState, setVoiceState] = useState('IDLE');
  const [continuousMode, setContinuousMode] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [lastUserQuery, setLastUserQuery] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [recordingSeconds, setRecordingSeconds] = useState(0);

  const timerRef = useRef(null);
  const isMountedRef = useRef(true);
  const isInterruptedRef = useRef(false);
  const isSubmittingRef = useRef(false);
  const nextLoopTimeoutRef = useRef(null);

  // Setup Web Speech Recognition Hook
  const {
    isSupported,
    isListening,
    startListening,
    stopListening,
    abortListening,
    error: speechError
  } = useWebSpeechRecognition({
    language: lang,
    continuous: false, // Single turn per speech question for deterministic boundary
    onStart: () => {
      if (!isMountedRef.current) return;
      setVoiceState('LISTENING');
      setStatusMessage(lang === 'hi' ? 'सुन रहा हूँ... बोलिए' : 'Listening... Speak your question');
      startTimer();
    },
    onInterim: (interim) => {
      if (!isMountedRef.current) return;
      setLiveTranscript(interim);
    },
    onFinal: (finalText) => {
      if (!isMountedRef.current) return;
      stopTimer();
      setLiveTranscript(finalText);
      handleSpeechCaptured(finalText);
    },
    onError: (err) => {
      if (!isMountedRef.current) return;
      stopTimer();
      setVoiceState('ERROR');
      setStatusMessage(err);
    },
    onEnd: () => {
      stopTimer();
      // If recognition ended naturally with text already dispatched, state handles it.
      // If ended with silence and still in LISTENING, return to IDLE
      if (isMountedRef.current && voiceState === 'LISTENING' && !liveTranscript) {
        setVoiceState('IDLE');
        setStatusMessage(lang === 'hi' ? 'बोलने के लिए माइक दबाएं' : 'Tap microphone to speak');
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

  // Safe method to start listening
  const safeStartListening = useCallback(() => {
    if (!isMountedRef.current) return;
    stopSpeaking();
    setLiveTranscript('');
    isInterruptedRef.current = false;
    startListening();
  }, [startListening, stopSpeaking]);

  // Handle finalized speech input from citizen
  const handleSpeechCaptured = async (finalText) => {
    const clean = finalText?.trim();

    // Guard: ignore empty or noise
    if (!clean || clean.length < 2) {
      setVoiceState('IDLE');
      setStatusMessage(lang === 'hi' ? 'कोई आवाज़ सुनाई नहीं दी। दोबारा पूछने के लिए टैप करें।' : 'No speech heard. Tap to try again.');
      return;
    }

    // Guard: prevent duplicate submission
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;

    stopListening();
    setLastUserQuery(clean);
    setLiveTranscript('');
    setVoiceState('PROCESSING');
    setStatusMessage(lang === 'hi' ? 'सरकार साथी AI सोच रहा है...' : 'Sarkar Saathi AI is processing...');

    try {
      // 1. Submit to backend AI assistant
      const result = await onSendMessage(clean);

      if (!isMountedRef.current) {
        isSubmittingRef.current = false;
        return;
      }

      const replyText = result?.replyText || (typeof result === 'string' ? result : '');

      if (replyText) {
        setVoiceState('AI_SPEAKING');
        setStatusMessage(lang === 'hi' ? 'AI जवाब दे रहा है...' : 'AI is speaking response...');

        if (!isMuted) {
          // 2. Play speech synthesis with event callbacks
          speakText(replyText, {
            lang: lang === 'hi' ? 'hi-IN' : 'en-IN',
            onStart: () => {
              if (isMountedRef.current && !isInterruptedRef.current) {
                setVoiceState('AI_SPEAKING');
              }
            },
            onEnd: () => {
              // 3. CONTINUOUS CONVERSATION LOOP:
              // After AI speech finishes, automatically re-enable microphone!
              if (isMountedRef.current && !isInterruptedRef.current) {
                if (continuousMode) {
                  setVoiceState('LISTENING');
                  setStatusMessage(lang === 'hi' ? 'अगला सवाल बोलिए...' : 'Listening for your next question...');
                  
                  if (nextLoopTimeoutRef.current) clearTimeout(nextLoopTimeoutRef.current);
                  nextLoopTimeoutRef.current = setTimeout(() => {
                    if (isMountedRef.current && !isInterruptedRef.current && continuousMode) {
                      safeStartListening();
                    }
                  }, 500); // 500ms conversational gap
                } else {
                  setVoiceState('IDLE');
                  setStatusMessage(lang === 'hi' ? 'अगला सवाल पूछने के लिए माइक दबाएं' : 'Tap microphone for next question');
                }
              }
            },
            onError: () => {
              if (isMountedRef.current && !isInterruptedRef.current) {
                setVoiceState('IDLE');
                setStatusMessage(lang === 'hi' ? 'बोलने के लिए माइक दबाएं' : 'Tap microphone to speak');
              }
            }
          });
        } else {
          // If muted, wait a brief pause then auto-listen if continuous
          if (continuousMode) {
            nextLoopTimeoutRef.current = setTimeout(() => {
              if (isMountedRef.current && continuousMode) safeStartListening();
            }, 1000);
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
        setStatusMessage(err.message || 'त्रुटि हुई। कृपया दोबारा पूछें।');
      }
    } finally {
      isSubmittingRef.current = false;
    }
  };

  // Central Interactive Orb Click
  const handleCentralOrbClick = () => {
    if (voiceState === 'AI_SPEAKING') {
      // Natural interruption: user wants to interrupt AI speech immediately and speak!
      isInterruptedRef.current = true;
      stopSpeaking();
      safeStartListening();
    } else if (voiceState === 'LISTENING') {
      // User manually stopped speaking
      stopListening();
    } else if (voiceState === 'PROCESSING') {
      // Waiting for AI response, ignore accidental taps
    } else {
      // IDLE, ERROR, or STOPPED: start listening
      safeStartListening();
    }
  };

  // Replay AI Response
  const handleReplayResponse = () => {
    if (latestAiMessage?.text) {
      stopSpeaking();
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

  // Exit Voice Mode cleanly
  const handleExitVoiceMode = () => {
    isMountedRef.current = false;
    isInterruptedRef.current = true;
    if (nextLoopTimeoutRef.current) clearTimeout(nextLoopTimeoutRef.current);
    abortListening();
    stopSpeaking();
    stopTimer();
    if (onClose) onClose();
  };

  // Initial mount trigger: automatically begin listening
  useEffect(() => {
    isMountedRef.current = true;
    const initialTimer = setTimeout(() => {
      safeStartListening();
    }, 400);

    return () => {
      isMountedRef.current = false;
      isInterruptedRef.current = true;
      if (nextLoopTimeoutRef.current) clearTimeout(nextLoopTimeoutRef.current);
      stopTimer();
      abortListening();
      stopSpeaking();
    };
  }, []);

  return (
    <div className="bg-white rounded-3xl border-2 border-yellow-400 p-5 shadow-2xl relative overflow-hidden transition-all animate-fadeIn">
      {/* Top state ambient indicator bar */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 transition-colors duration-500 ${
        voiceState === 'LISTENING' ? 'bg-red-500 animate-pulse' :
        voiceState === 'PROCESSING' ? 'bg-amber-400 animate-pulse' :
        voiceState === 'AI_SPEAKING' ? 'bg-[#172554] animate-pulse' :
        'bg-yellow-400'
      }`} />

      {/* Header inside Voice Mode */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-[#172554] text-[#F5B91B] flex items-center justify-center font-bold text-xs shadow-sm">
            <Radio className="w-4 h-4 animate-pulse text-[#F5B91B]" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-[#172554] flex items-center space-x-1.5">
              <span>{lang === 'hi' ? 'दोतरफा वॉइस बातचीत (Voice Mode)' : 'Two-Way Voice Mode'}</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-full">
                Live
              </span>
            </h3>
            <p className="text-[11px] text-gray-500 font-medium">
              {continuousMode 
                ? (lang === 'hi' ? 'लगातार बातचीत चालू (Continuous Active)' : 'Continuous Hands-Free Active')
                : (lang === 'hi' ? 'सिंगल प्रश्न मोड' : 'Single Question Mode')}
            </p>
          </div>
        </div>

        {/* Action Controls: Language Toggle + Close */}
        <div className="flex items-center space-x-1.5">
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

      {/* Central Voice Orb & Waveform Section */}
      <div className="py-6 sm:py-8 flex flex-col items-center justify-center relative">
        <div className="relative flex items-center justify-center">
          {voiceState === 'LISTENING' && (
            <>
              <span className="absolute w-36 h-36 rounded-full bg-red-400 opacity-25 animate-ping" />
              <span className="absolute w-48 h-48 rounded-full bg-red-300 opacity-20 animate-pulse" />
            </>
          )}

          {voiceState === 'AI_SPEAKING' && (
            <>
              <span className="absolute w-36 h-36 rounded-full bg-blue-400 opacity-25 animate-ping" />
              <span className="absolute w-44 h-44 rounded-full bg-yellow-400 opacity-25 animate-pulse" />
            </>
          )}

          {voiceState === 'PROCESSING' && (
            <span className="absolute w-36 h-36 rounded-full border-4 border-dashed border-amber-400 animate-spin" />
          )}

          {/* Central Interactive Orb */}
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
            aria-label="Central Voice Action"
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
                  {lang === 'hi' ? 'रोकें' : 'Interrupt'}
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

        {/* State Status Text */}
        <div className="text-center mt-5 space-y-1 max-w-sm">
          <div className="flex items-center justify-center space-x-2">
            {voiceState === 'LISTENING' && (
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
            )}
            {voiceState === 'AI_SPEAKING' && (
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
            )}
            <p className="text-sm font-extrabold text-[#172554] tracking-tight">
              {statusMessage || (lang === 'hi' ? 'बोलकर बातचीत करें' : 'Talk with Sarkar Saathi AI')}
            </p>
          </div>

          <p className="text-xs text-gray-500 font-medium">
            {voiceState === 'AI_SPEAKING'
              ? (lang === 'hi' ? 'बीच में टोकने के लिए बटन पर टैप करें (Tap to interrupt)' : 'Tap orb to interrupt and ask your next question')
              : voiceState === 'LISTENING'
              ? (lang === 'hi' ? 'बोलना पूरा होने पर AI खुद जवाब देगा' : 'AI will automatically answer when you finish speaking')
              : (lang === 'hi' ? 'सरकारी योजनाओं के बारे में कुछ भी पूछें' : 'Ask about any government scheme or eligibility rules')}
          </p>
        </div>
      </div>

      {/* Subtitles: Live or previous user speech */}
      {(liveTranscript || lastUserQuery) && (
        <div className="mb-3 p-3 bg-yellow-50/70 border border-yellow-300 rounded-2xl animate-fadeIn">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-gray-600 mb-1">
            <User className="w-3.5 h-3.5 text-[#172554]" />
            <span>{lang === 'hi' ? 'आपकी बात:' : 'You said:'}</span>
          </div>
          <p className="text-xs sm:text-sm font-semibold text-gray-900 leading-snug">
            {liveTranscript || lastUserQuery}
            {liveTranscript && <span className="animate-pulse"> ...</span>}
          </p>
        </div>
      )}

      {/* Latest AI Answer Card with Scheme badges */}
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

      {/* Bottom Controls: Continuous Conversation Switch & Mute */}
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
            <span>{isMuted ? (lang === 'hi' ? 'अनम्यूट' : 'Unmute') : (lang === 'hi' ? 'म्यूट' : 'Mute')}</span>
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
