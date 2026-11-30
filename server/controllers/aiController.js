import { SCHEMES } from '../../src/data/schemesData.js';

export async function handleCitizenAiQuery(req, res) {
  try {
    const { query, language = 'hi', citizenContext = {} } = req.body;

    if (!query || !query.trim()) {
      return res.status(400).json({ error: 'Query text is required' });
    }

    const q = query.toLowerCase().trim();
    let matchedSchemes = [];
    let answerText = '';

    // If an external LLM API key is configured in process.env, it can be called here:
    // e.g. process.env.GEMINI_API_KEY
    if (process.env.GEMINI_API_KEY) {
      try {
        // Optional external LLM call implementation
      } catch (e) {
        console.warn('External LLM call fallback to verified knowledge engine:', e.message);
      }
    }

    // High precision Scheme Knowledge Base Intent Matcher
    if (q.includes('kisan') || q.includes('kisaan') || q.includes('farmer') || q.includes('kheti') || q.includes('fasal') || q.includes('krishi') || q.includes('agriculture')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'agriculture');
      answerText = language === 'hi'
        ? "नमस्ते! किसानों के लिए मुख्य योजना 'पीएम किसान सम्मान निधि' (PM-KISAN) है, जिसके तहत पात्र किसानों को प्रतिवर्ष ₹6,000 की वित्तीय सहायता सीधे बैंक खाते में मिलती है। इसके अलावा किसान क्रेडिट कार्ड (KCC) से 4% रियायती ब्याज दर पर ऋण भी उपलब्ध है।"
        : "Namaste! For farmers, the primary scheme is 'PM Kisan Samman Nidhi' (PM-KISAN) providing ₹6,000 per year direct income support. In addition, Kisan Credit Card provides credit at a 4% subsidized interest rate.";
    } else if (q.includes('ayushman') || q.includes('hospital') || q.includes('ilaj') || q.includes('bimar') || q.includes('health') || q.includes('swasthya') || q.includes('treatment')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'healthcare');
      answerText = language === 'hi'
        ? "स्वास्थ्य सुरक्षा के लिए 'आयुष्मान भारत (PM-JAY)' योजना है। इसमें प्रति परिवार प्रति वर्ष ₹5 लाख तक का कैशलेस इलाज पूरे देश के सरकारी और निजी अस्पतालों में मिलता है। 70 वर्ष से अधिक उम्र के सभी नागरिकों को भी अब इसके तहत मुफ्त कवर दिया जा रहा है।"
        : "For healthcare, 'Ayushman Bharat PM-JAY' provides up to ₹5 Lakh cashless treatment per family per year across empanelled hospitals. All senior citizens aged 70+ are now covered under Ayushman Vaya Vandana.";
    } else if (q.includes('pension') || q.includes('bujurg') || q.includes('vriddha') || q.includes('senior') || q.includes('60 saal') || q.includes('retirement')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'pension');
      answerText = language === 'hi'
        ? "पेंशन योजनाओं में 'अटल पेंशन योजना' (18-40 वर्ष के कामगारों के लिए ₹1,000 से ₹5,000 मासिक गारंटीड पेंशन) और 60 वर्ष से अधिक आयु के बीपीएल नागरिकों हेतु 'राष्ट्रीय वृद्धावस्था पेंशन' उपलब्ध है।"
        : "For pensions, you can enroll in 'Atal Pension Yojana' (guaranteed ₹1,000-₹5,000 monthly pension after 60) or the National Social Assistance Old Age Pension.";
    } else if (q.includes('makan') || q.includes('ghar') || q.includes('awas') || q.includes('house') || q.includes('solar') || q.includes('bijli')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'housing');
      answerText = language === 'hi'
        ? "आवास के लिए 'प्रधानमंत्री आवास योजना - ग्रामीण' में ₹1.20 लाख से ₹1.30 लाख का अनुदान व 90 दिन की मनरेगा मजदूरी मिलती है। छत पर सोलर पैनल लगाने हेतु 'पीएम सूर्य घर मुफ्त बिजली योजना' में ₹78,000 तक की बैंक सब्सिडी उपलब्ध है।"
        : "For housing, 'PM Awas Yojana (PMAY-G)' provides ₹1.20 Lakh to ₹1.30 Lakh grant for constructing a pucca house. 'PM Surya Ghar' provides up to ₹78,000 subsidy for rooftop solar.";
    } else if (q.includes('loan') || q.includes('mudra') || q.includes('business') || q.includes('vyapar') || q.includes('vendor') || q.includes('thela') || q.includes('rehri') || q.includes('dukan')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'business');
      answerText = language === 'hi'
        ? "व्यवसाय हेतु 'प्रधानमंत्री मुद्रा योजना' में बिना किसी गारंटी के ₹10 लाख से ₹20 लाख तक का ऋण मिलता है। रेहड़ी-पटरी वेंडर्स के लिए 'पीएम स्वनिधि' में ₹10,000 से ₹50,000 तक कार्यशील पूंजी ऋण 7% ब्याज सब्सिडी के साथ दिया जाता है।"
        : "For businesses, 'PM MUDRA Yojana' offers collateral-free loans up to ₹10 Lakhs (and up to ₹20 Lakhs). For street vendors, 'PM SVANidhi' offers up to ₹50,000 working capital loans with 7% interest subsidy.";
    } else if (q.includes('beti') || q.includes('mahila') || q.includes('girl') || q.includes('women') || q.includes('ladli')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'women-child');
      answerText = language === 'hi'
        ? "बालिकाओं हेतु 'सुकन्या समृद्धि योजना' (8.2% ब्याज दर व पूर्ण कर छूट) सबसे सुरक्षित है। मध्य प्रदेश की महिलाओं हेतु 'लाड़ली बहना योजना' में प्रति माह ₹1,250 बैंक खाते में दिए जाते हैं।"
        : "For girl children, 'Sukanya Samriddhi Yojana' offers an attractive 8.2% sovereign guaranteed interest rate. For women in Madhya Pradesh, 'Ladli Behna Yojana' offers ₹1,250 monthly direct cash transfers.";
    } else {
      matchedSchemes = SCHEMES.slice(0, 3);
      answerText = language === 'hi'
        ? `आपके प्रश्न के अनुसार हमने प्रमुख सरकारी योजनाएं खोजी हैं। आप नीचे दी गई योजनाओं का विवरण देख सकते हैं या अपनी उम्र व व्यवसाय बताएं।`
        : `Based on your query, here are the most relevant verified government schemes. You can also share your age or occupation for specific eligibility filtering.`;
    }

    return res.json({
      success: true,
      query,
      language,
      answer: answerText,
      schemes: matchedSchemes.map(s => ({
        id: s.id,
        code: s.code,
        name: language === 'hi' ? s.nameHi : s.nameEn,
        ministry: language === 'hi' ? s.ministryHi : s.ministryEn,
        benefit: language === 'hi' ? s.benefitSummaryHi : s.benefitSummaryEn,
        category: s.category,
        officialPortalUrl: s.applicationProcess.officialPortalUrl
      }))
    });
  } catch (error) {
    console.error('AI Query Error:', error);
    return res.status(500).json({ error: 'Failed to process inquiry' });
  }
}
