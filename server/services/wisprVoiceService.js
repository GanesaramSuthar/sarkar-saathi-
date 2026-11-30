/**
 * Wispr Flow Voice Service
 * Official Documentation: https://wisprflow.ai/developers
 * Platform Endpoint: https://platform-api.wisprflow.ai/api/v1/dash/api
 *
 * Implements Wispr Flow's REST API for converting citizen speech audio into
 * formatted, entity-aware text.
 */

// Domain dictionary for Indian Government schemes & terminology to boost transcription accuracy
const INDIAN_GOV_DICTIONARY = [
  'Sarkar Saathi',
  'PM-KISAN',
  'Pradhan Mantri Kisan Samman Nidhi',
  'Ayushman Bharat',
  'PM-JAY',
  'Atal Pension Yojana',
  'APY',
  'Pradhan Mantri Awas Yojana',
  'PMAY',
  'PM MUDRA Yojana',
  'PM SVANidhi',
  'PM Vishwakarma',
  'Sukanya Samriddhi Yojana',
  'Kisan Credit Card',
  'Aadhaar',
  'Ration Card',
  'BPL',
  'Jan Dhan Yojana'
];

export class WisprVoiceService {
  constructor() {
    this.apiUrl = process.env.WISPR_API_URL || 'https://platform-api.wisprflow.ai/api/v1/dash/api';
    this.apiKey = process.env.WISPR_API_KEY || '';
  }

  /**
   * Check if Wispr Flow credentials are configured
   */
  isConfigured() {
    return Boolean(this.apiKey && this.apiKey.trim().length > 0 && !this.apiKey.startsWith('YOUR_'));
  }

  /**
   * Get provider metadata
   */
  getProviderInfo() {
    return {
      name: 'Wispr Flow',
      id: 'wispr',
      configured: this.isConfigured(),
      apiUrl: this.apiUrl,
      requiresApproval: true,
      docsUrl: 'https://wisprflow.ai/developers',
      supportedLanguages: ['hi', 'en', 'hinglish', 'auto']
    };
  }

  /**
   * Transcribe audio using Wispr Flow API
   * @param {Object} options
   * @param {string} options.audioBase64 - Base64-encoded 16kHz WAV audio
   * @param {string} options.language - Language code ('hi', 'en', or 'auto')
   * @param {Object} options.clientContext - Optional app context metadata
   * @returns {Promise<Object>} Transcription result
   */
  async transcribeAudio({ audioBase64, language = 'hi', clientContext = {} }) {
    if (!this.isConfigured()) {
      return {
        success: false,
        error: 'WISPR_NOT_CONFIGURED',
        message: 'Wispr Flow API key is not configured in backend environment variables (WISPR_API_KEY).',
        needsFallback: true
      };
    }

    if (!audioBase64 || typeof audioBase64 !== 'string') {
      return {
        success: false,
        error: 'INVALID_AUDIO',
        message: 'No base64 audio data provided for transcription.',
        needsFallback: false
      };
    }

    // Strip data URL header if present (e.g., 'data:audio/wav;base64,...')
    const cleanBase64 = audioBase64.replace(/^data:audio\/[a-z0-9]+;base64,/, '');

    // Map language code to Wispr Flow format
    let languageArray = [];
    if (language === 'hi' || language === 'hi-IN') {
      languageArray = ['hi'];
    } else if (language === 'en' || language === 'en-IN') {
      languageArray = ['en'];
    } else if (language !== 'auto' && language) {
      languageArray = [language];
    }

    const payload = {
      audio: cleanBase64,
      context: {
        app: {
          name: 'Sarkar Saathi AI',
          type: 'ai'
        },
        dictionary_context: INDIAN_GOV_DICTIONARY,
        ...clientContext
      }
    };

    if (languageArray.length > 0) {
      payload.language = languageArray;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout

    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey.trim()}`
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        let errorDetails = {};
        try {
          errorDetails = JSON.parse(errorText);
        } catch (_) {
          errorDetails = { raw: errorText };
        }

        console.warn(`[WisprVoiceService] API returned ${response.status}:`, errorDetails);

        return {
          success: false,
          error: `WISPR_API_HTTP_${response.status}`,
          statusCode: response.status,
          message: errorDetails.message || `Wispr Flow API error (${response.status})`,
          needsFallback: true,
          details: errorDetails
        };
      }

      const data = await response.json();

      return {
        success: true,
        provider: 'wispr',
        text: data.text || '',
        id: data.id,
        detectedLanguage: data.detected_language || language,
        processingTimeMs: data.total_time,
        tokens: data.generated_tokens
      };
    } catch (err) {
      clearTimeout(timeoutId);
      const isTimeout = err.name === 'AbortError';

      console.error('[WisprVoiceService] Request failed:', err.message);

      return {
        success: false,
        error: isTimeout ? 'WISPR_TIMEOUT' : 'WISPR_NETWORK_ERROR',
        message: isTimeout 
          ? 'Wispr Flow API timed out after 15 seconds.' 
          : `Wispr Flow connection error: ${err.message}`,
        needsFallback: true
      };
    }
  }
}

export const wisprVoiceService = new WisprVoiceService();
