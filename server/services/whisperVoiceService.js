/**
 * OpenAI Whisper Voice Service (Fallback Provider)
 * Endpoint: https://api.openai.com/v1/audio/transcriptions
 *
 * Used as automatic fallback when Wispr Flow credentials are not available or pending approval.
 */

export class WhisperVoiceService {
  constructor() {
    this.apiUrl = process.env.OPENAI_API_URL || 'https://api.openai.com/v1/audio/transcriptions';
    this.apiKey = process.env.OPENAI_API_KEY || '';
  }

  /**
   * Check if OpenAI credentials are configured
   */
  isConfigured() {
    return Boolean(this.apiKey && this.apiKey.trim().length > 0 && !this.apiKey.startsWith('YOUR_'));
  }

  /**
   * Get provider metadata
   */
  getProviderInfo() {
    return {
      name: 'OpenAI Whisper',
      id: 'openai_whisper',
      configured: this.isConfigured(),
      apiUrl: this.apiUrl,
      supportedLanguages: ['hi', 'en', 'auto']
    };
  }

  /**
   * Transcribe audio using OpenAI Whisper API
   * @param {Object} options
   * @param {string} options.audioBase64 - Base64 encoded audio
   * @param {string} options.language - Language code ('hi', 'en', or 'auto')
   */
  async transcribeAudio({ audioBase64, language = 'hi' }) {
    if (!this.isConfigured()) {
      return {
        success: false,
        error: 'WHISPER_NOT_CONFIGURED',
        message: 'OpenAI Whisper API key is not configured (OPENAI_API_KEY).',
        needsFallback: true
      };
    }

    if (!audioBase64 || typeof audioBase64 !== 'string') {
      return {
        success: false,
        error: 'INVALID_AUDIO',
        message: 'No base64 audio data provided.',
        needsFallback: false
      };
    }

    try {
      const cleanBase64 = audioBase64.replace(/^data:audio\/[a-z0-9]+;base64,/, '');
      const audioBuffer = Buffer.from(cleanBase64, 'base64');

      // Prepare multipart form data using native Blob and FormData (Node 18+)
      const formData = new FormData();
      const audioBlob = new Blob([audioBuffer], { type: 'audio/wav' });
      formData.append('file', audioBlob, 'recording.wav');
      formData.append('model', 'whisper-1');

      if (language && language !== 'auto') {
        const langCode = language.includes('hi') ? 'hi' : (language.includes('en') ? 'en' : language);
        formData.append('language', langCode);
      }

      // Add domain prompt to assist Indian scheme recognition
      formData.append('prompt', 'Sarkar Saathi, PM-KISAN, Ayushman Bharat, PMAY, Atal Pension Yojana, ration card, pension, subsidy, Hindi government scheme.');

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey.trim()}`
        },
        body: formData,
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        console.warn(`[WhisperVoiceService] API returned ${response.status}:`, errorText);
        return {
          success: false,
          error: `WHISPER_HTTP_${response.status}`,
          message: `Whisper API failed with status ${response.status}`,
          needsFallback: true
        };
      }

      const data = await response.json();

      return {
        success: true,
        provider: 'openai_whisper',
        text: data.text || '',
        detectedLanguage: language
      };
    } catch (err) {
      console.error('[WhisperVoiceService] Request failed:', err.message);
      return {
        success: false,
        error: 'WHISPER_REQUEST_FAILED',
        message: err.message,
        needsFallback: true
      };
    }
  }
}

export const whisperVoiceService = new WhisperVoiceService();
