import express from 'express';
import { SCHEMES } from '../../src/data/schemesData.js';
import { CATEGORIES } from '../../src/data/categoriesData.js';
import { handleCitizenAiQuery } from '../controllers/aiController.js';
import { voiceManager } from '../services/voiceManager.js';

const router = express.Router();

// 0. Voice Provider Status & Config Endpoint (Wispr Flow / Whisper / Web Speech)
router.get('/voice/status', (req, res) => {
  try {
    const status = voiceManager.getSystemStatus();
    res.json(status);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve voice status', message: err.message });
  }
});

// Voice Audio Transcription Endpoint
router.post('/voice/transcribe', async (req, res) => {
  try {
    const { audio, language = 'hi', provider, context } = req.body;

    if (!audio) {
      return res.status(400).json({
        success: false,
        error: 'AUDIO_REQUIRED',
        message: 'Base64 audio payload is required'
      });
    }

    // Check payload size safety (prevent excessive memory usage: max 25MB as per Wispr Flow limit)
    const approximateSizeBytes = (audio.length * 3) / 4;
    const maxSizeBytes = 25 * 1024 * 1024; // 25 MB
    if (approximateSizeBytes > maxSizeBytes) {
      return res.status(413).json({
        success: false,
        error: 'AUDIO_TOO_LARGE',
        message: 'Audio file exceeds maximum 25MB limit'
      });
    }

    const result = await voiceManager.transcribe({
      audioBase64: audio,
      language,
      requestedProvider: provider,
      context
    });

    return res.json(result);
  } catch (err) {
    console.error('Transcription endpoint error:', err);
    return res.status(500).json({
      success: false,
      error: 'TRANSCRIPTION_FAILED',
      message: err.message,
      fallbackToWebSpeech: true
    });
  }
});

// 1. Get all schemes (with optional filtering)
router.get('/schemes', (req, res) => {
  const { category, level, state, q } = req.query;

  let results = [...SCHEMES];

  if (category && category !== 'all') {
    results = results.filter(s => s.category === category);
  }

  if (level && level !== 'all') {
    const targetLevel = level === 'central' ? 'Central Government' : 'State Government';
    results = results.filter(s => s.level === targetLevel);
  }

  if (state && state !== 'All') {
    results = results.filter(s => s.state === 'All India' || s.state === state);
  }

  if (q && q.trim()) {
    const query = q.toLowerCase().trim();
    results = results.filter(s =>
      s.nameEn.toLowerCase().includes(query) ||
      s.nameHi.toLowerCase().includes(query) ||
      s.code.toLowerCase().includes(query) ||
      s.shortDescEn.toLowerCase().includes(query) ||
      s.shortDescHi.toLowerCase().includes(query) ||
      s.targetBeneficiaries.some(b => b.toLowerCase().includes(query))
    );
  }

  res.json({
    count: results.length,
    schemes: results
  });
});

// 2. Get specific scheme by ID
router.get('/schemes/:id', (req, res) => {
  const scheme = SCHEMES.find(s => s.id === req.params.id);
  if (!scheme) {
    return res.status(404).json({ error: 'Scheme not found' });
  }
  res.json(scheme);
});

// 3. Get all categories
router.get('/categories', (req, res) => {
  res.json(CATEGORIES);
});

// 4. AI Voice Assistant Query Endpoint
router.post('/ai/ask', handleCitizenAiQuery);

// 5. Eligibility Evaluation Endpoint
router.post('/eligibility/check', (req, res) => {
  const { profile } = req.body;
  if (!profile) {
    return res.status(400).json({ error: 'Citizen profile required' });
  }

  const age = parseInt(profile.age, 10) || 30;
  const income = parseInt(profile.annualIncome, 10) || 100000;

  const green = [];
  const yellow = [];
  const red = [];

  SCHEMES.forEach(scheme => {
    const rules = scheme.eligibilityRules;
    let status = 'green';
    let reasonEn = 'Meets preliminary criteria based on provided profile.';
    let reasonHi = 'दिए गए विवरण के अनुसार प्रारंभिक पात्रता शर्तें पूरी होती हैं।';

    if (rules.minAge !== undefined && age < rules.minAge) {
      status = 'red';
      reasonEn = `Minimum age is ${rules.minAge} (You are ${age}).`;
      reasonHi = `न्यूनतम आयु ${rules.minAge} वर्ष होनी चाहिए (आपकी आयु: ${age})।`;
    } else if (rules.maxAge !== undefined && age > rules.maxAge) {
      status = 'red';
      reasonEn = `Maximum age limit is ${rules.maxAge} (You are ${age}).`;
      reasonHi = `अधिकतम आयु ${rules.maxAge} वर्ष है (आपकी आयु: ${age})।`;
    }

    if (status !== 'red' && rules.incomeTaxPayerAllowed === false && profile.paysIncomeTax) {
      status = 'red';
      reasonEn = 'Income tax payers are excluded under scheme rules.';
      reasonHi = 'आयकर दाताओं को इस योजना में अपात्र घोषित किया गया है।';
    }

    const item = {
      schemeId: scheme.id,
      code: scheme.code,
      nameEn: scheme.nameEn,
      nameHi: scheme.nameHi,
      benefitEn: scheme.benefitSummaryEn,
      benefitHi: scheme.benefitSummaryHi,
      reasonEn,
      reasonHi
    };

    if (status === 'green') green.push(item);
    else if (status === 'yellow') yellow.push(item);
    else red.push(item);
  });

  res.json({
    summary: {
      greenCount: green.length,
      yellowCount: yellow.length,
      redCount: red.length
    },
    green,
    yellow,
    red
  });
});

export default router;
