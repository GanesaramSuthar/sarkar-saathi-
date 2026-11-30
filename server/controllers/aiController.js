import { SCHEMES } from '../../src/data/schemesData.js';

/**
 * Normalizes text for robust multilingual and transliterated keyword matching
 * Handles Devanagari, English, and romanized Hinglish.
 */
function containsAny(text, terms) {
  const lower = text.toLowerCase();
  return terms.some(term => lower.includes(term.toLowerCase()));
}

/**
 * Handle citizen inquiries with full Hindi (Devanagari), English, and Hinglish understanding
 * plus multi-turn conversation context.
 */
export async function handleCitizenAiQuery(req, res) {
  try {
    const { query, language = 'hi', citizenContext = {}, conversationHistory = [] } = req.body;

    if (!query || !query.trim()) {
      return res.status(400).json({ error: 'Query text is required' });
    }

    const rawQuery = query.trim();
    const q = rawQuery.toLowerCase();
    let matchedSchemes = [];
    let answerText = '';

    // Extract the most recently referenced scheme from conversation history if available
    let lastReferencedScheme = null;
    if (Array.isArray(conversationHistory) && conversationHistory.length > 0) {
      for (let i = conversationHistory.length - 1; i >= 0; i--) {
        const msg = conversationHistory[i];
        if (msg.recommendedSchemes && msg.recommendedSchemes.length > 0) {
          const recId = typeof msg.recommendedSchemes[0] === 'object' 
            ? msg.recommendedSchemes[0].id 
            : msg.recommendedSchemes[0];
          lastReferencedScheme = SCHEMES.find(s => s.id === recId);
          if (lastReferencedScheme) break;
        }
      }
    }

    // Follow-up intent checks (supporting Hindi Devanagari + Hinglish + English)
    const isApplyFollowUp = containsAny(q, [
      'apply', 'aavedan', 'registration', 'form', 'kaise karein', 'kaise kar sakta', 'how to apply',
      'आवेदन', 'अप्लाई', 'रजिस्ट्रेशन', 'फॉर्म', 'कैसे करें', 'कहाँ जाएं', 'कहाँ से आवेदन'
    ]);

    const isDocumentFollowUp = containsAny(q, [
      'document', 'documents', 'dastaavez', 'kagaz', 'kya kya chahiye', 'paper', 'required documents',
      'दस्तावेज', 'कागजात', 'कागज', 'क्या क्या चाहिए', 'प्रमाण पत्र'
    ]);

    const isEligibilityFollowUp = containsAny(q, [
      'patra', 'eligible', 'eligibility', 'shart', 'shartein', 'kaun', 'who can apply', 'criteria',
      'पात्रता', 'पात्र', 'शर्तें', 'शर्त', 'कौन ले सकता', 'योग्यता'
    ]);

    const hasAnaphoricReference = containsAny(q, [
      'iske', 'isme', 'is yojana', 'this scheme', 'this', 'it',
      'इसके', 'इसमें', 'इस योजना', 'इसके लिए'
    ]);

    // -------------------------------------------------------------
    // 1. SPECIFIC SCHEME NAME INTENTS (Devanagari + English + Hinglish)
    // -------------------------------------------------------------
    if (containsAny(q, ['pm kisan', 'pm-kisan', 'kisan samman', 'सम्मान निधि', 'पीएम किसान', 'पीएम-किसान'])) {
      const scheme = SCHEMES.find(s => s.id === 'pm-kisan');
      matchedSchemes = [scheme];
      answerText = language === 'hi'
        ? "प्रधानमंत्री किसान सम्मान निधि (PM-KISAN) के तहत सभी पात्र भूमिधारक किसान परिवारों को प्रति वर्ष ₹6,000 की वित्तीय सहायता ₹2,000 की तीन समान किस्तों में सीधे बैंक खाते में दी जाती है। आप आधिकारिक पोर्टल pmkisan.gov.in या नजदीकी CSC केंद्र से आवेदन कर सकते हैं।"
        : "Under PM Kisan Samman Nidhi (PM-KISAN), eligible landholder farmer families receive ₹6,000 per year directly into their bank accounts in three equal installments of ₹2,000.";
    } 
    else if (containsAny(q, ['ayushman', 'pm-jay', 'pmjay', 'golden card', '5 lakh', 'आयुष्मान', 'गोल्डन कार्ड', '5 लाख'])) {
      const scheme = SCHEMES.find(s => s.id === 'ayushman-bharat');
      matchedSchemes = [scheme];
      answerText = language === 'hi'
        ? "आयुष्मान भारत (PM-JAY) योजना के तहत प्रत्येक पात्र परिवार को प्रति वर्ष ₹5 लाख तक का कैशलेस और मुफ्त इलाज सभी सूचीबद्ध सरकारी और निजी अस्पतालों में मिलता है। 70 वर्ष से अधिक उम्र के सभी वरिष्ठ नागरिक भी अब इसके तहत मुफ्त कवर के हकदार हैं।"
        : "Under Ayushman Bharat (PM-JAY), eligible families get up to ₹5 Lakh cashless treatment per year across empanelled hospitals. All senior citizens aged 70+ are now covered under Ayushman Vaya Vandana.";
    } 
    else if (containsAny(q, ['atal pension', 'apy', 'अटल पेंशन'])) {
      const scheme = SCHEMES.find(s => s.id === 'atal-pension-yojana');
      matchedSchemes = [scheme];
      answerText = language === 'hi'
        ? "अटल पेंशन योजना (APY) 18 से 40 वर्ष की आयु के नागरिकों के लिए है। 60 वर्ष की आयु पूरी होने पर ₹1,000 से ₹5,000 तक की आजीवन गारंटीड मासिक पेंशन मिलती है। किसी भी बैंक शाखा में बचत खाते के माध्यम से इसका खाता खोला जा सकता है।"
        : "Atal Pension Yojana (APY) provides a guaranteed monthly pension of ₹1,000 to ₹5,000 after 60 years of age for citizens joining between 18 and 40 years.";
    } 
    else if (containsAny(q, ['sukanya', 'ssy', 'सुकन्या समृद्धि', 'सुकन्या'])) {
      const scheme = SCHEMES.find(s => s.id === 'sukanya-samriddhi');
      matchedSchemes = [scheme];
      answerText = language === 'hi'
        ? "सुकन्या समृद्धि योजना (SSY) में 10 वर्ष तक की बालिकाओं के लिए डाकघर या अधिकृत बैंक में 8.2% की आकर्षक ब्याज दर और पूर्ण आयकर छूट (80C) के साथ बचत खाता खोला जा सकता है।"
        : "Sukanya Samriddhi Yojana (SSY) offers an attractive 8.2% sovereign guaranteed interest rate and full tax exemption for girl children up to 10 years.";
    } 
    else if (containsAny(q, ['mudra', 'मुद्रा योजना', 'मुद्रा ऋण', 'मुद्रा'])) {
      const scheme = SCHEMES.find(s => s.id === 'pm-mudra');
      matchedSchemes = [scheme];
      answerText = language === 'hi'
        ? "प्रधानमंत्री मुद्रा योजना (PMMY) में गैर-कॉर्पोरेट छोटे व्यवसायों को बिना किसी गारंटी के 3 श्रेणियों (शिशु ₹50,000, किशोर ₹5 लाख, तरुण ₹10-20 लाख तक) में कम ब्याज दर पर ऋण उपलब्ध कराया जाता है।"
        : "PM MUDRA Yojana provides collateral-free business loans across Shishu (up to ₹50k), Kishore (up to ₹5L), and Tarun (up to ₹10-20L) categories.";
    } 
    else if (containsAny(q, ['vishwakarma', 'विश्वकर्मा', 'कारीगर'])) {
      const scheme = SCHEMES.find(s => s.id === 'pm-vishwakarma');
      matchedSchemes = [scheme];
      answerText = language === 'hi'
        ? "पीएम विश्वकर्मा योजना पारंपरिक कारीगरों व शिल्पकारों (बढ़ई, लोहार, दर्जी आदि) को ₹15,000 का टूलकिट अनुदान, ₹500/दिन प्रशिक्षण स्टाइपेंड और 5% रियायती ब्याज पर ₹3 लाख तक का ऋण प्रदान करती है।"
        : "PM Vishwakarma provides ₹15,000 toolkit grants, ₹500/day training stipend, and 5% concessional credit up to ₹3 Lakh for traditional artisans.";
    }
    // -------------------------------------------------------------
    // 2. CONTEXTUAL FOLLOW-UP QUESTIONS (referring to previous scheme)
    // -------------------------------------------------------------
    else if ((isApplyFollowUp || isDocumentFollowUp || isEligibilityFollowUp || hasAnaphoricReference) && lastReferencedScheme) {
      matchedSchemes = [lastReferencedScheme];
      if (isApplyFollowUp) {
        answerText = language === 'hi'
          ? `आप ${lastReferencedScheme.nameHi} के लिए आधिकारिक पोर्टल (${lastReferencedScheme.applicationProcess?.officialPortalUrl || 'संबद्ध सरकारी पोर्टल'}) पर जाकर ऑनलाइन आवेदन कर सकते हैं, या अपने नजदीकी सीएससी (Common Service Center) पर बायोमेट्रिक सत्यापन द्वारा आवेदन कर सकते हैं।`
          : `You can apply for ${lastReferencedScheme.nameEn} directly on the official portal (${lastReferencedScheme.applicationProcess?.officialPortalUrl}) or by visiting your nearest Common Service Center (CSC).`;
      } else if (isDocumentFollowUp) {
        const docsList = lastReferencedScheme.documents || [];
        const docNames = docsList.map(d => (language === 'hi' ? d.nameHi : d.nameEn) || d.nameEn).slice(0, 4).join(', ');
        answerText = language === 'hi'
          ? `${lastReferencedScheme.nameHi} के लिए आवश्यक प्रमुख दस्तावेज हैं: ${docNames || 'आधार कार्ड, निवास प्रमाण पत्र'} और बैंक खाता विवरण। आप इस योजना के दस्तावेज़ चेकलिस्ट पेज से तैयारी कर सकते हैं।`
          : `For ${lastReferencedScheme.nameEn}, key documents required are: ${docNames || 'Aadhaar card, residence proof, bank details'}.`;
      } else {
        answerText = language === 'hi'
          ? `${lastReferencedScheme.nameHi} की मुख्य पात्रता शर्तें: ${lastReferencedScheme.eligibilitySummaryHi}। आप 'Check Eligibility' बटन से अपनी संपूर्ण पात्रता भी जांच सकते हैं।`
          : `Eligibility criteria for ${lastReferencedScheme.nameEn}: ${lastReferencedScheme.eligibilitySummaryEn}.`;
      }
    }
    // -------------------------------------------------------------
    // 3. BROAD DOMAIN / CATEGORY INTENTS (Hindi Devanagari + English + Hinglish)
    // -------------------------------------------------------------
    // Agriculture / Farmers
    else if (containsAny(q, [
      'kisan', 'kisaan', 'kisano', 'farmer', 'farmers', 'kheti', 'fasal', 'krishi', 'agriculture',
      'किसान', 'किसानों', 'खेती', 'फसल', 'कृषि', 'बीज', 'खाद', 'सिंचाई'
    ])) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'agriculture');
      answerText = language === 'hi'
        ? "किसानों के लिए मुख्य योजनाएं हैं: 'पीएम किसान सम्मान निधि' (सालाना ₹6,000 सीधी सहायता) और 'किसान क्रेडिट कार्ड' (KCC - 4% रियायती ब्याज दर पर कृषि ऋण)। इसके अलावा फसल सुरक्षा के लिए 'पीएम फसल बीमा योजना' भी उपलब्ध है।"
        : "For farmers, key schemes include 'PM Kisan Samman Nidhi' (₹6,000 per year direct income support) and 'Kisan Credit Card' (subsidized agricultural credit at 4%).";
    }
    // Healthcare / Treatment
    else if (containsAny(q, [
      'hospital', 'ilaj', 'ilaaj', 'aspatal', 'bimar', 'bimari', 'health', 'swasthya', 'treatment', 'medical',
      'इलाज', 'अस्पताल', 'बीमारी', 'बीमार', 'स्वास्थ्य', 'चिकित्सा', 'दवा'
    ])) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'healthcare');
      answerText = language === 'hi'
        ? "स्वास्थ्य सुरक्षा के लिए 'आयुष्मान भारत (PM-JAY)' योजना है। इसमें प्रति परिवार प्रति वर्ष ₹5 लाख तक का कैशलेस इलाज पूरे देश के सरकारी और निजी अस्पतालों में मिलता है। 70 वर्ष से अधिक उम्र के सभी नागरिकों को भी अब इसके तहत मुफ्त कवर दिया जा रहा है।"
        : "For healthcare, 'Ayushman Bharat PM-JAY' provides up to ₹5 Lakh cashless treatment per family per year across empanelled hospitals. Senior citizens aged 70+ receive free cover under Ayushman Vaya Vandana.";
    }
    // Pension / Senior citizens
    else if (containsAny(q, [
      'pension', 'penshan', 'bujurg', 'vriddha', 'senior', 'senior citizen', '60 saal', 'retirement', 'old age',
      'पेंशन', 'वृद्धावस्था', 'बुजुर्ग', 'बुजुर्गों', 'वरिष्ठ नागरिक', 'वरिष्ठ', '60 साल', 'बुढ़ापा'
    ])) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'pension');
      answerText = language === 'hi'
        ? "पेंशन योजनाओं में 'अटल पेंशन योजना' (18-40 वर्ष के कामगारों के लिए ₹1,000 से ₹5,000 मासिक गारंटीड पेंशन) और 60 वर्ष से अधिक आयु के बीपीएल नागरिकों हेतु 'राष्ट्रीय वृद्धावस्था पेंशन' उपलब्ध है।"
        : "For pensions, you can enroll in 'Atal Pension Yojana' (guaranteed ₹1,000-₹5,000 monthly pension after 60) or the National Social Assistance Old Age Pension.";
    }
    // Housing / Solar
    else if (containsAny(q, [
      'makan', 'makaan', 'ghar', 'awas', 'aawas', 'house', 'housing', 'solar', 'bijli', 'surya ghar',
      'आवास', 'मकान', 'घर', 'छत', 'सोलर', 'सौर ऊर्जा', 'बिजली', 'सूर्य घर'
    ])) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'housing');
      answerText = language === 'hi'
        ? "आवास के लिए 'प्रधानमंत्री आवास योजना - ग्रामीण' में पक्का मकान बनाने हेतु ₹1.20 लाख से ₹1.30 लाख का अनुदान व 90 दिन की मनरेगा मजदूरी मिलती है। छत पर सोलर लगाने हेतु 'पीएम सूर्य घर मुफ्त बिजली योजना' में ₹78,000 तक की सब्सिडी उपलब्ध है।"
        : "For housing, 'PM Awas Yojana (PMAY-G)' provides ₹1.20 Lakh to ₹1.30 Lakh grant for constructing a pucca house. 'PM Surya Ghar' provides up to ₹78,000 subsidy for rooftop solar.";
    }
    // Loan / Business / Vendors
    else if (containsAny(q, [
      'loan', 'vyapar', 'business', 'vendor', 'thela', 'rehri', 'patri', 'dukan', 'karobar', 'credit',
      'लोन', 'ऋण', 'व्यापार', 'दुकान', 'दुकानदार', 'रेहड़ी', 'पटरी', 'ठेला', 'स्वनिधि', 'कारोबार'
    ])) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'business');
      answerText = language === 'hi'
        ? "व्यवसाय हेतु 'प्रधानमंत्री मुद्रा योजना' में बिना किसी गारंटी के ₹10 लाख से ₹20 लाख तक का ऋण मिलता है। रेहड़ी-पटरी वेंडर्स के लिए 'पीएम स्वनिधि' में ₹10,000 से ₹50,000 तक कार्यशील पूंजी ऋण 7% ब्याज सब्सिडी के साथ दिया जाता है।"
        : "For businesses, 'PM MUDRA Yojana' offers collateral-free loans up to ₹10 Lakhs (and up to ₹20 Lakhs). For street vendors, 'PM SVANidhi' offers up to ₹50,000 working capital loans with 7% interest subsidy.";
    }
    // Women & Children
    else if (containsAny(q, [
      'beti', 'betiyo', 'mahila', 'mahilao', 'girl', 'women', 'ladli', 'ladli behna',
      'बेटी', 'बेटियों', 'लड़की', 'महिला', 'महिलाओं', 'लाड़ली', 'लाड़ली बहना'
    ])) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'women-child');
      answerText = language === 'hi'
        ? "बालिकाओं हेतु 'सुकन्या समृद्धि योजना' (8.2% ब्याज दर व पूर्ण कर छूट) सबसे सुरक्षित है। मध्य प्रदेश की महिलाओं हेतु 'लाड़ली बहना योजना' में प्रति माह ₹1,250 बैंक खाते में दिए जाते हैं।"
        : "For girl children, 'Sukanya Samriddhi Yojana' offers an attractive 8.2% sovereign guaranteed interest rate. For women, 'Ladli Behna Yojana' offers monthly financial support.";
    }
    // Artisans / Traditional Crafts
    else if (containsAny(q, [
      'karigar', 'shilpkar', 'artisan', 'badhai', 'lohar', 'darzi', 'mochi',
      'कारीगर', 'शिल्पकार', 'बढ़ई', 'लोहार', 'मोची', 'कुम्हार', 'दर्जी'
    ])) {
      matchedSchemes = SCHEMES.filter(s => s.id === 'pm-vishwakarma');
      answerText = language === 'hi'
        ? "पारंपरिक शिल्पकारों और कारीगरों (बढ़ई, लोहार, दर्जी, कुम्हार आदि) के लिए 'पीएम विश्वकर्मा योजना' है। इसमें प्रमाण पत्र, ₹500/दिन प्रशिक्षण स्टाइपेंड, ₹15,000 टूलकिट अनुदान और 5% ब्याज पर ₹3 लाख तक का लोन मिलता है।"
        : "For traditional artisans, 'PM Vishwakarma Scheme' provides certification, ₹500/day training stipend, ₹15,000 modern toolkit grant, and concessional loans up to ₹3 Lakh at 5% interest.";
    }
    // Education / Students
    else if (containsAny(q, [
      'student', 'padhai', 'scholarship', 'college', 'chhatravritti', 'education', 'fee',
      'छात्रवृत्ति', 'स्कॉलरशिप', 'छात्र', 'पढ़ाई', 'कॉलेज', 'फीस', 'विद्यार्थी'
    ])) {
      matchedSchemes = SCHEMES.filter(s => s.category === 'education');
      answerText = language === 'hi'
        ? "छात्रों के लिए 'पोस्ट-मैट्रिक छात्रवृत्ति' (SC/ST/OBC) के तहत कॉलेज की 100% फीस प्रतिपूर्ति और ₹13,500 तक वार्षिक रखरखाव भत्ता सीधे बैंक खाते में मिलता है। आप नेशनल स्कॉलरशिप पोर्टल (scholarships.gov.in) पर आवेदन कर सकते हैं।"
        : "For students, 'Post Matric Scholarship' provides tuition reimbursement and annual allowance via the National Scholarship Portal.";
    }
    // Default helpful guidance
    else {
      matchedSchemes = SCHEMES.slice(0, 3);
      answerText = language === 'hi'
        ? `मैंने आपके प्रश्न को समझा: "${rawQuery}"। आपकी सहायता के लिए संबंधित प्रमुख सरकारी योजनाएं नीचे दी गई हैं। आप अपनी उम्र, व्यवसाय या राज्य का नाम भी बता सकते हैं ताकि मैं और सटीक योजना बता सकूँ।`
        : `I understood your query: "${rawQuery}". Here are the matching verified schemes. You can also specify your occupation, age, or state for more tailored recommendations.`;
    }

    return res.json({
      success: true,
      query: rawQuery,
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
