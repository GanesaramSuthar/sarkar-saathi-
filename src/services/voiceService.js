/**
 * Voice Client Service
 *
 * Interfaces with the backend voice endpoints, fetches provider status,
 * submits 16kHz audio for Wispr Flow / Whisper transcription, and
 * manages Web Speech API fallback.
 */

export async function fetchVoiceProviderStatus() {
  try {
    const res = await fetch('/api/voice/status');
    if (!res.ok) {
      throw new Error(`Voice status HTTP ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    console.warn('[voiceService] Failed to fetch server voice status:', err.message);
    // Return sensible client-side fallback
    return {
      configuredProvider: 'wispr',
      activeProvider: 'web_speech',
      fallbackActive: true,
      fallbackReason: 'Backend voice endpoint unreachable; using client Web Speech API.',
      providers: {
        wispr: { name: 'Wispr Flow', configured: false },
        openai_whisper: { name: 'OpenAI Whisper', configured: false },
        web_speech: { name: 'Browser Web Speech API', configured: true, clientSide: true }
      }
    };
  }
}

/**
 * Transcribe recorded 16kHz WAV audio via backend provider (Wispr Flow / Whisper)
 * @param {Object} options
 * @param {string} options.audioBase64
 * @param {string} options.language - 'hi' | 'en' | 'auto'
 * @param {string} [options.provider] - 'wispr' | 'openai_whisper'
 * @param {Object} [options.context]
 */
export async function transcribeAudioViaBackend({ audioBase64, language = 'hi', provider = 'wispr', context = {} }) {
  const response = await fetch('/api/voice/transcribe', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      audio: audioBase64,
      language,
      provider,
      context
    })
  });

  const data = await response.json();
  return data;
}
