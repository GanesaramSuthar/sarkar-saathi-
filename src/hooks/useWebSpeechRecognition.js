import { useState, useRef, useEffect, useCallback } from 'react';

/**
 * Robust, production-grade hook for Browser-Native Web Speech API
 * (SpeechRecognition / webkitSpeechRecognition)
 *
 * Fixes:
 * 1. Removed competing getUserMedia audio stream that causes "audio-capture" errors.
 * 2. Deduplication guarantee: calculates finalized and interim text deterministically.
 * 3. Handles long sentences, natural pauses, and continuous recognition without dropouts.
 * 4. Automatic cleanup of recognition instances on unmount.
 * 5. Supports 'hi-IN' (Hindi/Hinglish) and 'en-IN' (Indian English).
 */
export function useWebSpeechRecognition({
  language = 'hi',
  continuous = false,
  onInterim,
  onFinal,
  onError,
  onStart,
  onEnd
} = {}) {
  const [isSupported, setIsSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimText, setInterimText] = useState('');
  const [error, setError] = useState(null);

  const recognitionRef = useRef(null);
  const isExplicitlyStoppedRef = useRef(false);
  const restartTimeoutRef = useRef(null);
  const accumulatedFinalRef = useRef('');

  // Check Web Speech API availability
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    setIsSupported(Boolean(SpeechRecognition));
  }, []);

  const getBcp47Lang = useCallback((langCode) => {
    if (langCode === 'hi' || langCode === 'hinglish') return 'hi-IN';
    if (langCode === 'en') return 'en-IN';
    return 'hi-IN';
  }, []);

  const stopListening = useCallback(() => {
    isExplicitlyStoppedRef.current = true;
    if (restartTimeoutRef.current) {
      clearTimeout(restartTimeoutRef.current);
      restartTimeoutRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (_) {}
    }
    setIsListening(false);
    setInterimText('');
  }, []);

  const abortListening = useCallback(() => {
    isExplicitlyStoppedRef.current = true;
    if (restartTimeoutRef.current) {
      clearTimeout(restartTimeoutRef.current);
      restartTimeoutRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (_) {}
    }
    setIsListening(false);
    setInterimText('');
    accumulatedFinalRef.current = '';
    setTranscript('');
  }, []);

  const startListening = useCallback(async (customLang = null) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      const msg = 'आपके ब्राउज़र में आवाज़ पहचान (Web Speech API) समर्थित नहीं है। कृपया लिखकर पूछें।';
      setError(msg);
      onError?.(msg);
      return false;
    }

    // Stop any existing session
    stopListening();

    setError(null);
    setInterimText('');
    accumulatedFinalRef.current = '';
    isExplicitlyStoppedRef.current = false;

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;

      const targetLang = getBcp47Lang(customLang || language);
      recognition.lang = targetLang;
      recognition.continuous = continuous;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setError(null);
        onStart?.();
      };

      recognition.onresult = (event) => {
        let sessionFinal = '';
        let sessionInterim = '';

        // Deterministic scan from resultIndex 0 to prevent word duplication
        for (let i = 0; i < event.results.length; i++) {
          const res = event.results[i];
          const text = res[0].transcript;
          if (res.isFinal) {
            sessionFinal += (sessionFinal ? ' ' : '') + text.trim();
          } else {
            sessionInterim += (sessionInterim ? ' ' : '') + text.trim();
          }
        }

        if (sessionInterim) {
          setInterimText(sessionInterim);
          onInterim?.(sessionInterim, sessionFinal);
        }

        if (sessionFinal && sessionFinal !== accumulatedFinalRef.current) {
          accumulatedFinalRef.current = sessionFinal;
          setTranscript(sessionFinal);
          setInterimText('');
          onFinal?.(sessionFinal);
        }
      };

      recognition.onerror = (event) => {
        let userMessage = '';

        switch (event.error) {
          case 'not-allowed':
          case 'service-not-allowed':
            userMessage = 'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग्स में माइक्रोफ़ोन की अनुमति दें।';
            isExplicitlyStoppedRef.current = true;
            break;
          case 'no-speech':
            // No speech within recognition window - not a fatal crash
            userMessage = 'कोई आवाज़ सुनाई नहीं दी। कृपया दोबारा बोलें।';
            break;
          case 'audio-capture':
            userMessage = 'माइक्रोफ़ोन नहीं मिला या किसी अन्य एप्लिकेशन द्वारा उपयोग किया जा रहा है।';
            isExplicitlyStoppedRef.current = true;
            break;
          case 'network':
            userMessage = 'स्पीच रिकॉग्निशन नेटवर्क त्रुटि। कृपया इंटरनेट कनेक्शन जांचें।';
            break;
          case 'aborted':
            // Intentional cancel, do not show alert
            return;
          default:
            userMessage = `वॉइस त्रुटि: ${event.error}`;
        }

        if (userMessage && event.error !== 'no-speech') {
          setError(userMessage);
          onError?.(userMessage);
        }

        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);

        // If continuous mode is enabled and user did not click stop, gracefully restart after brief pause
        if (continuous && !isExplicitlyStoppedRef.current) {
          restartTimeoutRef.current = setTimeout(() => {
            if (!isExplicitlyStoppedRef.current) {
              try {
                recognition.start();
              } catch (_) {}
            }
          }, 300);
        } else {
          onEnd?.();
        }
      };

      recognition.start();
      return true;
    } catch (err) {
      if (err.name !== 'InvalidStateError') {
        console.error('Failed to start speech recognition:', err);
        const msg = err.message || 'स्पीच रिकॉग्निशन शुरू नहीं हो सका।';
        setError(msg);
        onError?.(msg);
      }
      setIsListening(false);
      return false;
    }
  }, [language, continuous, getBcp47Lang, onInterim, onFinal, onError, onStart, onEnd, stopListening]);

  // Clean up on component unmount
  useEffect(() => {
    return () => {
      isExplicitlyStoppedRef.current = true;
      if (restartTimeoutRef.current) clearTimeout(restartTimeoutRef.current);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (_) {}
      }
    };
  }, []);

  return {
    isSupported,
    isListening,
    transcript,
    interimText,
    error,
    startListening,
    stopListening,
    abortListening,
    setTranscript,
    setError
  };
}
