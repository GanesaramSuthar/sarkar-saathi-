import { useState, useRef, useEffect, useCallback } from 'react';

/**
 * Custom Hook for Browser-Native Web Speech API (SpeechRecognition / webkitSpeechRecognition)
 *
 * Zero external API keys, 100% browser-native speech-to-text.
 * Supports:
 * - hi-IN (Hindi & Hinglish)
 * - en-IN (Indian English)
 * - Live interim results & final transcription
 * - Clean hardware stream cleanup and error handling
 */
export function useWebSpeechRecognition({
  language = 'hi', // 'hi' | 'en' | 'hinglish'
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
  const isManuallyStoppedRef = useRef(false);
  const activeMediaStreamRef = useRef(null);

  // Check browser support on mount
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    setIsSupported(Boolean(SpeechRecognition));
  }, []);

  // Map app language code to BCP-47 tag
  const getBcp47Lang = useCallback((lang) => {
    if (lang === 'hi' || lang === 'hinglish') return 'hi-IN';
    if (lang === 'en') return 'en-IN';
    return 'hi-IN';
  }, []);

  const cleanupMicrophoneStream = useCallback(() => {
    if (activeMediaStreamRef.current) {
      activeMediaStreamRef.current.getTracks().forEach((track) => track.stop());
      activeMediaStreamRef.current = null;
    }
  }, []);

  const stopListening = useCallback(() => {
    isManuallyStoppedRef.current = true;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (_) {}
    }
    cleanupMicrophoneStream();
    setIsListening(false);
  }, [cleanupMicrophoneStream]);

  const abortListening = useCallback(() => {
    isManuallyStoppedRef.current = true;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (_) {}
    }
    cleanupMicrophoneStream();
    setIsListening(false);
    setInterimText('');
  }, [cleanupMicrophoneStream]);

  const startListening = useCallback(async (customLang = null) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      const msg = 'आपके ब्राउज़र में आवाज़ पहचान (Web Speech API) समर्थित नहीं है। कृपया लिखकर पूछें।';
      setError(msg);
      onError?.(msg);
      return false;
    }

    // Stop any current session
    stopListening();
    setError(null);
    setInterimText('');
    isManuallyStoppedRef.current = false;

    try {
      // Optional: request mic explicitly to ensure permission grant and track cleanup
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          activeMediaStreamRef.current = stream;
        } catch (permErr) {
          if (permErr.name === 'NotAllowedError' || permErr.name === 'PermissionDeniedError') {
            const msg = 'माइक्रोफ़ोन की अनुमति अस्वीकृत है। कृपया ब्राउज़र सेटिंग्स में माइक्रोफ़ोन चालू करें।';
            setError(msg);
            onError?.(msg);
            return false;
          }
        }
      }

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
        let currentInterim = '';
        let currentFinal = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const item = event.results[i];
          if (item.isFinal) {
            currentFinal += item[0].transcript;
          } else {
            currentInterim += item[0].transcript;
          }
        }

        if (currentInterim) {
          setInterimText(currentInterim);
          onInterim?.(currentInterim);
        }

        if (currentFinal) {
          const finalized = currentFinal.trim();
          setTranscript(finalized);
          setInterimText('');
          onFinal?.(finalized);
        }
      };

      recognition.onerror = (event) => {
        console.warn('SpeechRecognition error:', event.error);
        let errorMsg = '';

        switch (event.error) {
          case 'not-allowed':
          case 'service-not-allowed':
            errorMsg = 'माइक्रोफ़ोन की अनुमति अस्वीकृत है। (Permission Denied)';
            break;
          case 'no-speech':
            errorMsg = 'कोई आवाज़ सुनाई नहीं दी। कृपया दोबारा बोलें। (No speech detected)';
            break;
          case 'audio-capture':
            errorMsg = 'माइक्रोफ़ोन नहीं मिला या व्यस्त है। (No microphone found)';
            break;
          case 'network':
            errorMsg = 'स्पीच रिकॉग्निशन नेटवर्क कनेक्शन त्रुटि। (Network Error)';
            break;
          case 'aborted':
            // Intentional user cancellation, do not trigger error alert
            break;
          default:
            errorMsg = `वॉइस त्रुटि: ${event.error}`;
        }

        if (errorMsg) {
          setError(errorMsg);
          onError?.(errorMsg);
        }

        setIsListening(false);
        cleanupMicrophoneStream();
      };

      recognition.onend = () => {
        setIsListening(false);
        cleanupMicrophoneStream();
        onEnd?.();
      };

      recognition.start();
      return true;
    } catch (err) {
      console.error('Failed to start speech recognition:', err);
      const msg = err.message || 'स्पीच रिकॉग्निशन शुरू नहीं हो सका।';
      setError(msg);
      onError?.(msg);
      setIsListening(false);
      cleanupMicrophoneStream();
      return false;
    }
  }, [language, continuous, getBcp47Lang, onInterim, onFinal, onError, onStart, onEnd, stopListening, cleanupMicrophoneStream]);

  // Clean up on component unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (_) {}
      }
      cleanupMicrophoneStream();
    };
  }, [cleanupMicrophoneStream]);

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
