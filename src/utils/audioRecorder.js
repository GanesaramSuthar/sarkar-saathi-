/**
 * Audio Recorder & 16kHz WAV Converter Utility
 *
 * Captures microphone audio, extracts real-time volume/waveform frequencies,
 * and encodes raw PCM into 16kHz mono 16-bit WAV (Wispr Flow specification).
 */

export class AudioRecorder {
  constructor() {
    this.mediaStream = null;
    this.mediaRecorder = null;
    this.audioContext = null;
    this.analyser = null;
    this.audioChunks = [];
    this.isRecording = false;
    this.startTime = null;
  }

  /**
   * Request microphone access and initialize audio analysis pipeline
   * @param {Function} onAudioLevel - Callback receiving volume level (0 to 100)
   */
  async startRecording(onAudioLevel) {
    if (this.isRecording) return;

    try {
      // Request mic stream with noise suppression
      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });

      // Initialize Web Audio API for frequency/waveform visualization
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new AudioCtx();
      const source = this.audioContext.createMediaStreamSource(this.mediaStream);
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 256;
      source.connect(this.analyser);

      // Animation frame loop for real-time waveform visualization
      if (onAudioLevel) {
        const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
        const checkVolume = () => {
          if (!this.isRecording || !this.analyser) return;
          this.analyser.getByteFrequencyData(dataArray);

          // Compute average root mean square level
          let sum = 0;
          for (let i = 0; i < dataArray.length; i++) {
            sum += dataArray[i];
          }
          const avg = sum / dataArray.length;
          const normalized = Math.min(100, Math.round((avg / 128) * 100));
          onAudioLevel(normalized, dataArray);

          requestAnimationFrame(checkVolume);
        };
        requestAnimationFrame(checkVolume);
      }

      this.audioChunks = [];
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : (MediaRecorder.isTypeSupported('audio/mp4') ? 'audio/mp4' : '');

      this.mediaRecorder = mimeType
        ? new MediaRecorder(this.mediaStream, { mimeType })
        : new MediaRecorder(this.mediaStream);

      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          this.audioChunks.push(event.data);
        }
      };

      this.mediaRecorder.start(100); // 100ms chunks
      this.isRecording = true;
      this.startTime = Date.now();
    } catch (err) {
      this.cleanup();
      throw err;
    }
  }

  /**
   * Stop recording and export 16kHz Mono 16-bit WAV audio (Wispr Flow requirement)
   * @returns {Promise<{ blob: Blob, base64: string, durationSeconds: number, sizeBytes: number }>}
   */
  async stopRecording() {
    if (!this.isRecording || !this.mediaRecorder) {
      throw new Error('Recorder is not active');
    }

    return new Promise((resolve, reject) => {
      this.mediaRecorder.onstop = async () => {
        try {
          const durationSeconds = Math.max(0.5, (Date.now() - (this.startTime || Date.now())) / 1000);
          const rawBlob = new Blob(this.audioChunks, { type: this.mediaRecorder.mimeType || 'audio/webm' });

          // Convert recorded audio blob into 16kHz 16-bit Mono WAV
          const wavBlob = await this.convertTo16kHzWav(rawBlob);
          const base64 = await this.blobToBase64(wavBlob);

          this.cleanup();

          resolve({
            blob: wavBlob,
            base64,
            durationSeconds: parseFloat(durationSeconds.toFixed(1)),
            sizeBytes: wavBlob.size
          });
        } catch (error) {
          this.cleanup();
          reject(error);
        }
      };

      this.mediaRecorder.stop();
      this.isRecording = false;
    });
  }

  /**
   * Resamples and encodes raw browser audio into 16kHz mono 16-bit PCM WAV
   */
  async convertTo16kHzWav(blob) {
    const arrayBuffer = await blob.arrayBuffer();
    const tempCtx = new (window.AudioContext || window.webkitAudioContext)();
    const audioBuffer = await tempCtx.decodeAudioData(arrayBuffer);

    // Resample to 16,000 Hz target sample rate
    const targetSampleRate = 16000;
    const offlineCtx = new OfflineAudioContext(
      1, // Mono channel
      Math.ceil(audioBuffer.duration * targetSampleRate),
      targetSampleRate
    );

    // Mix down to mono
    const bufferSource = offlineCtx.createBufferSource();
    bufferSource.buffer = audioBuffer;
    bufferSource.connect(offlineCtx.destination);
    bufferSource.start(0);

    const renderedBuffer = await offlineCtx.startRendering();
    const channelData = renderedBuffer.getChannelData(0);

    // Encode to 16-bit PCM WAV format
    const wavBuffer = this.encodeWAV(channelData, targetSampleRate);
    return new Blob([wavBuffer], { type: 'audio/wav' });
  }

  /**
   * Writes standard 44-byte RIFF/WAVE header and 16-bit PCM data
   */
  encodeWAV(samples, sampleRate) {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);

    /* RIFF identifier */
    this.writeString(view, 0, 'RIFF');
    /* file length */
    view.setUint32(4, 36 + samples.length * 2, true);
    /* RIFF type */
    this.writeString(view, 8, 'WAVE');
    /* format chunk identifier */
    this.writeString(view, 12, 'fmt ');
    /* format chunk length */
    view.setUint32(16, 16, true);
    /* sample format (raw PCM = 1) */
    view.setUint16(20, 1, true);
    /* channel count (1 = mono) */
    view.setUint16(22, 1, true);
    /* sample rate */
    view.setUint32(24, sampleRate, true);
    /* byte rate (sampleRate * 1 * 2) */
    view.setUint32(28, sampleRate * 2, true);
    /* block align (1 * 2) */
    view.setUint16(32, 2, true);
    /* bits per sample (16-bit) */
    view.setUint16(34, 16, true);
    /* data chunk identifier */
    this.writeString(view, 36, 'data');
    /* data chunk length */
    view.setUint32(40, samples.length * 2, true);

    // Write PCM 16-bit samples (clamped between -1 and 1)
    let offset = 44;
    for (let i = 0; i < samples.length; i++) {
      const s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
      offset += 2;
    }

    return buffer;
  }

  writeString(view, offset, string) {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  }

  blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  /**
   * Release audio tracks and close contexts immediately
   */
  cleanup() {
    this.isRecording = false;

    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((track) => track.stop());
      this.mediaStream = null;
    }

    if (this.audioContext && this.audioContext.state !== 'closed') {
      try {
        this.audioContext.close();
      } catch (_) {}
      this.audioContext = null;
    }

    this.analyser = null;
    this.mediaRecorder = null;
  }
}
