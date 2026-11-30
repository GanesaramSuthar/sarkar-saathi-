import { SCHEMES } from '../../src/data/schemesData.js';

/**
 * Handle citizen inquiries with multi-turn conversation context
 */
export async function handleCitizenAiQuery(req, res) {
  try {
    const { query, language = 'hi', citizenContext = {}, conversationHistory = [] } = req.body;

    if (!query || !query.trim()) {
      return res.status(400).json({ error: 'Query text is required' });
    }

    const q = query.toLowerCase().trim();
    let matchedSchemes = [];
    let answerText = '';

    // Extract the most recently referenced scheme from conversation history if available
    let lastReferencedScheme = null;
    if (Array.isArray(conversationHistory) && conversationHistory.length > 0) {
      for (let i = conversationHistory.length - 1; i >= 0; i--) {
        const msg = conversationHistory[i];
        if (msg.recommendedSchemes && msg.recommendedSchemes.length > 0) {
          lastReferencedScheme = SCHEMES.find(s => s.id === msg.recommendedSchemes[0].id || s.id === msg.recommendedSchemes[0]);
          if (lastReferencedScheme) break;
        }
      }
    }

    // Check if the current query is a follow-up question
    const isApplyFollowUp = q.includes('apply') || q.includes('aavedan') || q.includes('registration') || q.includes('form') || q.includes('kaise karein') || q.includes('kaise kar sakta');
    const isDocumentFollowUp = q.includes('document') || q.includes('dastaavez') || q.includes('kagaz') || q.includes('kya kya chahiye') || q.includes('paper');
    const isEligibilityFollowUp = q.includes('patra') || q.includes('eligible') || q.includes('eligibility') || q.includes('shart') || q.includes('kaun');
    const hasAnaphoricReference = q.includes('iske') || q.includes('isme') || q.includes('is yojana') || q.includes('this scheme') || q.includes('this') || q.includes('it');

    // 1. Direct scheme name queries
    if (q.includes('pm kisan') || q.includes('kisan samman') || q.includes('pm-kisan')) {
      const scheme = SCHEMES.find(s => s.id === 'pm-kisan');
      matchedSchemes = [scheme];
      answerText = language === 'hi'
        ? "प्रधानमंत्री किसान सम्मान निधि (PM-KISAN) के तहत सभी पात्र भूमिधारक किसान परिवारों को प्रति वर्ष ₹6,000 की वित्तीय सहायता ₹2,000 की तीन समान किस्तों में सीधे बैंक खाते में दी जाती है। क्या आप इसके आवेदन की प्रक्रिया या पात्रता नियम जानना चाहते हैं?"
        : "Under PM Kisan Samman Nidhi (PM-KISAN), eligible landholding farmer families receive ₹6,000 per year directly in their bank accounts in three equal installments of ₹2,000. Would you like to know the application process or eligibility rules?";
    } else if (q.includes('ayushman') || q.includes('pm-jay') || q.includes('pmjay') || q.includes('golden card') || q.includes('5 lakh')) {
      const scheme = SCHEMES.find(s => s.id === 'ayushman-bharat');
      matchedSchemes = [scheme];
      answerText = language === 'hi'
        ? "आयुष्मान भारत (PM-JAY) योजना के तहत प्रत्येक पात्र परिवार को प्रति वर्ष ₹5 लाख तक का कैशलेस और मुफ्त इलाज सभी सूचीबद्ध सरकारी और निजी अस्पतालों में मिलता है। 70 वर्ष से अधिक उम्र के सभी वरिष्ठ नागरिक भी अब इसमें शामिल हैं।"
        : "Under Ayushman Bharat (PM-JAY), eligible families get up to ₹5 Lakh cashless treatment per year across empanelled hospitals. Senior citizens aged 70+ are now covered under Ayushman Vaya Vandana.";
    } else if (q.includes('atal pension') || q.includes('apy')) {
      const scheme = SCHEMES.find(s => s.id === 'atal-pension-yojana');
      matchedSchemes = [scheme];
      answerText = language === 'hi'
        ? "अटल पेंशन योजना (APY) 18 से 40 वर्ष की आयु के नागरिकों के लिए एक सरकारी पेंशन योजना है। 60 वर्ष की आयु पूरी होने पर आपको ₹1,000 से ₹5,000 तक की आजीवन गारंटीड मासिक पेंशन मिलती है।"
        : "Atal Pension Yojana (APY) provides a guaranteed monthly pension of ₹1,000 to ₹5,000 after reaching 60 years of age for citizens joining between 18 and 40 years.";
    } else if (q.includes('sukanya') || q.includes('ssy')) {
      const scheme = SCHEMES.find(s => s.id === 'sukanya-samriddhi');
      matchedSchemes = [scheme];
      answerText = language === 'hi'
        ? "सुकन्या समृद्धि योजना (SSY) में 10 वर्ष तक की बालिकाओं के नाम पर 8.2% की आकर्षक ब्याज दर और पूर्ण आयकर छूट (80C) के साथ खाता खोला जा सकता है।"
        : "Sukanya Samriddhi Yojana (SSY) is a savings scheme for girl children up to 10 years offering an 8.2% sovereign guaranteed interest rate with complete tax exemption.";
    } else if (q.includes('mudra') || q.includes('shishu loan') || q.includes('tarun loan')) {
      const scheme = SCHEMES.find(s => s.id === 'pm-mudra');
      matchedSchemes = [scheme];
      answerText = language === 'hi'
        ? "प्रधानमंत्री मुद्रा योजना (PMMY) में छोटे व्यवसायों को बिना किसी गारंटी के 3 श्रेणियों (शिशु, किशोर, तरुण) में ₹50,000 से ₹10 लाख (नए नियमों में ₹20 लाख तक) का ऋण मिलता है।"
        : "PM MUDRA Yojana provides collateral-free loans up to ₹10 Lakhs (and up to ₹20 Lakhs) across Shishu, Kishore, and Tarun categories for small enterprises.";
    } else if (q.includes('vishwakarma') || q.includes('karigar') || q.includes('artisan')) {
      const scheme = SCHEMES.find(s => s.id === 'pm-vishwakarma');
      matchedSchemes = [scheme];
      answerText = language === 'hi'
        ? "पीएम विश्वकर्मा योजना 18 पारंपरिक व्यवसायों (बढ़ई, लोहार, कुम्हार, दर्जी आदि) के कारीगरों को ₹15,000 टूलकिट अनुदान, ₹500/दिन प्रशिक्षण स्टाइपेंड और 5% रियायती ब्याज पर ₹3 लाख तक का ऋण देती है।"
        : "PM Vishwakarma provides ₹15,000 toolkit grants, ₹500/day training stipend, and 5% concessional credit up to ₹3 Lakh for traditional artisans.";
    }
    // 2. Follow-up handling using conversation context
    else if ((isApplyFollowUp || isDocumentFollowUp || isEligibilityFollowUp || hasAnaphoricReference) && lastReferencedScheme) {
      matchedSchemes = [lastReferencedScheme];
      if (isApplyFollowUp) {
        answerText = language === 'hi'
          ? `आप ${lastReferencedScheme.nameHi} के लिए आधिकारिक पोर्टल (${lastReferencedScheme.applicationProcess.officialPortalUrl}) पर जाकर ऑनलाइन आवेदन कर सकते हैं, या अपने नजदीकी सीएससी (Common Service Center) केंद्र पर जाकर बायोमेट्रिक सत्यापन के साथ आवेदन करा सकते हैं।`
          : `You can apply for ${lastReferencedScheme.nameEn} directly on the official portal (${lastReferencedScheme.applicationProcess.officialPortalUrl}) or by visiting your nearest Common Service Center (CSC).`;
      } else if (isDocumentFollowUp) {
        const docNames = lastReferencedScheme.documentsRequired.map(d => d.nameHi || d.nameEn).slice(0, 3).join(', ');
        answerText = language === 'hi'
          ? `${lastReferencedScheme.nameHi} के लिए मुख्य दस्तावेज: ${docNames} और बैंक पासबुक आवश्यक हैं। क्या आप दस्तावेज चेकलिस्ट देखना चाहते हैं?`
          : `For ${lastReferencedScheme.nameEn}, essential documents required are: ${lastReferencedScheme.documentsRequired.map(d => d.nameEn).slice(0, 3).join(', ')}.`;
      } else {
        answerText = language === 'hi'
          ? `${lastReferencedScheme.nameHi} की मुख्य शर्तें: ${lastReferencedScheme.eligibilitySummaryHi}। विस्तृत पात्रता जांचने के लिए आप 'Check Eligibility' बटन का उपयोग कर सकते हैं।`
          : `Eligibility criteria for ${lastReferencedScheme.nameEn}: ${lastReferencedScheme.eligibilitySummaryEn}.`;
      }
    }
    // 3. Category domain intent matching
    else if (q.includes('kisan') || q.includes('kisaan') || q.includes('farmer') || q.includes('kheti') || q.includes('fasal') || q.includes('krishi') || q.includes('agriculture')) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'agriculture');
      answerText = language === 'hi'
        ? "नमस्ते! किसानों के लिए मुख्य योजना 'पीएम किसान सम्मान निधि' (PM-KISAN) है, जिसके तहत पात्र किसानों को प्रतिवर्ष ₹6,000 की वित्तीय सहायता सीधे बैंक खाते में मिलती है। इसके अलावा किसान क्रेडिट कार्ड (KCC) से 4% रियायती ब्याज दर पर ऋण भी उपलब्ध है।"
        : "Namaste! For farmers, the primary scheme is 'PM Kisan Samman Nidhi' (PM-KISAN) providing ₹6,000 per year direct income support. In addition, Kisan Credit Card provides credit at a 4% subsidized interest rate.";
    } else if (q.includes('hospital') || q.includes('ilaj') || q.includes('bimar') || q.includes('health') || q.includes('swasthya') || q.includes('treatment')) {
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
    } else if (q.includes('loan') || q.includes('vyapar') || q.includes('vendor') || q.includes('thela') || q.includes('rehri') || q.includes('dukan')) {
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
        ? `मैंने आपके प्रश्न को समझा: "${query}"। आपकी सहायता के लिए संबंधित प्रमुख सरकारी योजनाएं नीचे दी गई हैं। आप अपनी उम्र, व्यवसाय या राज्य का नाम भी बता सकते हैं ताकि मैं और सटीक योजना बता सकूँ।`
        : `I understood your query: "${query}". Here are the matching verified schemes. You can also tell me your occupation, age, or state for more tailored recommendations.`;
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
        officialPortalUrl: s.applicationProcess?.officialPortalUrl || '#'
      }))
    });
  } catch (error) {
    console.error('AI Query Error:', error);
    return res.status(500).json({ error: 'Failed to process inquiry' });
  }
}
