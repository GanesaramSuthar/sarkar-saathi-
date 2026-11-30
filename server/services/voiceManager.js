/**
 * Central Voice Provider Manager
 *
 * Implements configurable multi-provider voice processing with automatic fallback:
 * Priority 1: Wispr Flow (VOICE_PROVIDER=wispr)
 * Priority 2: OpenAI Whisper (VOICE_PROVIDER=openai_whisper or automatic fallback)
 * Priority 3: Browser Web Speech API (VOICE_PROVIDER=web_speech or client-side fallback)
 * Priority 4: Manual text input
 */

import { wisprVoiceService } from './wisprVoiceService.js';
import { whisperVoiceService } from './whisperVoiceService.js';

export class VoiceManager {
  constructor() {
    this.defaultProvider = (process.env.VOICE_PROVIDER || 'wispr').toLowerCase();
  }

  /**
   * Get the current status and capabilities of all voice providers
   */
  getSystemStatus() {
    const configuredProvider = (process.env.VOICE_PROVIDER || 'wispr').toLowerCase();
    const wisprInfo = wisprVoiceService.getProviderInfo();
    const whisperInfo = whisperVoiceService.getProviderInfo();

    // Determine the active operational provider
    let activeProvider = configuredProvider;
    let fallbackActive = false;
    let fallbackReason = null;

    if (configuredProvider === 'wispr') {
      if (!wisprInfo.configured) {
        if (whisperInfo.configured) {
          activeProvider = 'openai_whisper';
          fallbackActive = true;
          fallbackReason = 'Wispr Flow API key not detected; fell back to OpenAI Whisper.';
        } else {
          activeProvider = 'web_speech';
          fallbackActive = true;
          fallbackReason = 'Wispr Flow API key awaiting configuration/approval; running in high-performance Web Speech API mode.';
        }
      }
    } else if (configuredProvider === 'openai_whisper') {
      if (!whisperInfo.configured) {
        activeProvider = 'web_speech';
        fallbackActive = true;
        fallbackReason = 'OpenAI API key not detected; fell back to Web Speech API.';
      }
    } else {
      activeProvider = 'web_speech';
    }

    return {
      configuredProvider,
      activeProvider,
      fallbackActive,
      fallbackReason,
      providers: {
        wispr: wisprInfo,
        openai_whisper: whisperInfo,
        web_speech: {
          name: 'Browser Web Speech API',
          id: 'web_speech',
          configured: true,
          clientSide: true,
          supportedLanguages: ['hi-IN', 'en-IN', 'en-US']
        }
      },
      supportedLanguages: [
        { code: 'hi', label: 'हिन्दी (Hindi)', bcp47: 'hi-IN' },
        { code: 'en', label: 'English (India)', bcp47: 'en-IN' },
        { code: 'hinglish', label: 'Hinglish', bcp47: 'hi-IN' }
      ]
    };
  }

  /**
   * Process an audio transcription request through the provider chain
   * @param {Object} params
   * @param {string} params.audioBase64 - Base64 16kHz WAV audio
   * @param {string} params.language - 'hi' | 'en' | 'auto'
   * @param {string} [params.requestedProvider] - Optional override from client
   * @param {Object} [params.context] - Domain context
   */
  async transcribe({ audioBase64, language = 'hi', requestedProvider, context = {} }) {
    const targetProvider = (requestedProvider || process.env.VOICE_PROVIDER || 'wispr').toLowerCase();

    // 1. If Web Speech is explicitly requested or active
    if (targetProvider === 'web_speech') {
      return {
        success: false,
        error: 'USE_CLIENT_WEB_SPEECH',
        message: 'Client-side Web Speech API is designated as active.',
        provider: 'web_speech'
      };
    }

    // 2. Try Wispr Flow first if target is wispr
    if (targetProvider === 'wispr') {
      console.log('[VoiceManager] Attempting transcription via Wispr Flow API...');
      const wisprResult = await wisprVoiceService.transcribeAudio({
        audioBase64,
        language,
        clientContext: context
      });

      if (wisprResult.success) {
        return {
          ...wisprResult,
          fallbackUsed: false
        };
      }

      console.warn(`[VoiceManager] Wispr Flow unavailable (${wisprResult.error}): ${wisprResult.message}`);

      // If Wispr failed and fallback is needed, check OpenAI Whisper
      if (whisperVoiceService.isConfigured()) {
        console.log('[VoiceManager] Falling back to OpenAI Whisper...');
        const whisperResult = await whisperVoiceService.transcribeAudio({ audioBase64, language });
        if (whisperResult.success) {
          return {
            ...whisperResult,
            fallbackUsed: true,
            fallbackFrom: 'wispr',
            fallbackReason: wisprResult.message
          };
        }
      }

      // If neither backend provider succeeded, signal the client to fall back to Web Speech API
      return {
        success: false,
        fallbackToWebSpeech: true,
        error: wisprResult.error,
        message: wisprResult.message,
        provider: 'wispr',
        suggestion: 'Switching client to Web Speech API fallback for uninterrupted voice recognition.'
      };
    }

    // 3. If target is OpenAI Whisper
    if (targetProvider === 'openai_whisper') {
      const whisperResult = await whisperVoiceService.transcribeAudio({ audioBase64, language });
      if (whisperResult.success) {
        return {
          ...whisperResult,
          fallbackUsed: false
        };
      }

      return {
        success: false,
        fallbackToWebSpeech: true,
        error: whisperResult.error,
        message: whisperResult.message,
        provider: 'openai_whisper'
      };
    }

    return {
      success: false,
      fallbackToWebSpeech: true,
      error: 'UNKNOWN_PROVIDER',
      message: `Unknown voice provider '${targetProvider}'.`,
      provider: targetProvider
    };
  }
}

export const voiceManager = new VoiceManager();
