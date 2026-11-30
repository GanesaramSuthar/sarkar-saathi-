export const SCHEMES = [
  {
    id: 'pm-kisan',
    code: 'PM-KISAN',
    nameEn: 'PM Kisan Samman Nidhi Yojana',
    nameHi: 'प्रधानमंत्री किसान सम्मान निधि योजना',
    category: 'agriculture',
    ministryEn: 'Ministry of Agriculture & Farmers Welfare',
    ministryHi: 'कृषि एवं किसान कल्याण मंत्रालय, भारत सरकार',
    level: 'Central Government',
    state: 'All India',
    targetBeneficiaries: ['Small Farmers', 'Marginal Farmers', 'Landholding Families'],
    targetBeneficiariesHi: ['छोटे किसान', 'सीमांत किसान', 'भूमिधारक परिवार'],
    shortDescEn: 'Provides ₹6,000 per year income support in three equal installments of ₹2,000 directly into the bank accounts of all landholding farmer families.',
    shortDescHi: 'सभी पात्र भूमिधारक किसान परिवारों को प्रति वर्ष ₹6,000 की वित्तीय सहायता तीन समान किस्तों में सीधे बैंक खाते में दी जाती है।',
    benefitSummaryEn: '₹6,000 / year direct bank transfer (₹2,000 every 4 months)',
    benefitSummaryHi: '₹6,000 प्रति वर्ष सीधा बैंक खाता हस्तांतरण (हर 4 माह में ₹2,000)',
    popularityStars: 5,
    verifiedDate: 'November 2024 (18th Installment Active)',
    badgeColor: 'border-green-600 text-green-700 bg-green-50',
    bannerImage: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80',
    overview: {
      aboutEn: 'The Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) is a Central Sector Scheme launched to supplement the financial needs of all landholding farmers families in procuring various inputs to ensure proper crop health and appropriate yields.',
      aboutHi: 'प्रधानमंत्री किसान सम्मान निधि योजना देश के छोटे और सीमांत किसानों को आर्थिक मदद पहुंचाने के उद्देश्य से शुरू की गई है ताकि वे बीज, खाद और कृषि जरूरतों को बिना कर्ज के पूरा कर सकें।',
      keyBenefits: [
        { en: 'Direct cash benefit of ₹6,000 annually via DBT', hi: 'डीबीटी के माध्यम से प्रति वर्ष ₹6,000 का प्रत्यक्ष नकद लाभ' },
        { en: 'Transferred in 3 equal installments of ₹2,000', hi: '₹2,000 की 3 समान किस्तों में 4-4 माह के अंतराल पर' },
        { en: 'Zero processing fee or middleman involvement', hi: 'बिना किसी बिचौलिये या प्रोसेसिंग शुल्क के सीधा बैंक ट्रांसफर' },
        { en: 'Automatic linkage with Kisan Credit Card (KCC) benefits', hi: 'किसान क्रेडिट कार्ड (KCC) सुविधा से आसान जुड़ाव' }
      ],
      implementingAgency: 'Department of Agriculture & Farmers Welfare, GoI',
      launchYear: 2019
    },
    eligibilityRules: {
      minAge: 18,
      maxAge: 100,
      occupations: ['Farmer', 'Agriculture'],
      landholdingRequired: true,
      incomeTaxPayerAllowed: false,
      institutionalLandholderAllowed: false,
      summaryEn: 'All landholding farmer families having cultivable land in their names. Must have Aadhaar-seeded bank account and eKYC completed.',
      summaryHi: 'वे सभी किसान परिवार जिनके नाम पर कृषि योग्य भूमि दर्ज है। बैंक खाता आधार से लिंक और ई-केवाईसी होना अनिवार्य है।',
      exclusionsEn: [
        'Institutional landholders',
        'Farmer families holding constitutional posts (former/current MPs, MLAs, Ministers)',
        'Serving or retired officers of Central/State Govt and PSUs (excluding Group D / Multi-tasking staff)',
        'All persons who paid Income Tax in last assessment year',
        'Professionals like Doctors, Engineers, Lawyers, CA registered with professional councils'
      ],
      exclusionsHi: [
        'संस्थागत भूमि धारक',
        'संवैधानिक पदों पर रहे या आसीन व्यक्ति (सांसद, विधायक, मंत्री)',
        'सरकारी विभागों अथवा पीएसयू के सेवारत या सेवानिवृत्त अधिकारी (ग्रुप डी को छोड़कर)',
        'गत निर्धारण वर्ष में आयकर का भुगतान करने वाले व्यक्ति',
        'पंजीकृत पेशेवर जैसे डॉक्टर, इंजीनियर, वकील, चार्टर्ड एकाउंटेंट'
      ]
    },
    documents: [
      { id: 'aadhaar', nameEn: 'Aadhaar Card', nameHi: 'आधार कार्ड', required: true, descEn: 'Mandatory identity proof, must be linked to mobile number for eKYC OTP', descHi: 'पहचान हेतु अनिवार्य, ओटीपी हेतु मोबाइल से लिंक होना चाहिए' },
      { id: 'land_records', nameEn: 'Land Ownership Record (Khatauni / 7-12 / Jamabandi)', nameHi: 'जमीन का मालिकाना दस्तावेज (खतौनी / 7/12 / जमाबंदी)', required: true, descEn: 'Updated land record showing applicant as owner of cultivable land', descHi: 'अद्यतन खतौनी या जमीन के कागजात जिसमें आवेदक का नाम दर्ज हो' },
      { id: 'bank_passbook', nameEn: 'Bank Passbook / Account Details', nameHi: 'बैंक पासबुक / खाता विवरण', required: true, descEn: 'Aadhaar-seeded active bank account passbook copy with IFSC code', descHi: 'आधार सीडेड (DBT सक्रिय) बैंक खाते की पासबुक' },
      { id: 'mobile_number', nameEn: 'Aadhaar-linked Mobile Number', nameHi: 'आधार लिंक मोबाइल नंबर', required: true, descEn: 'For receiving verification OTP and payment SMS status', descHi: 'ई-केवाईसी और किस्त की सूचना प्राप्त करने हेतु' }
    ],
    applicationProcess: {
      mode: 'Online via Official Portal or Offline via CSC Center',
      modeHi: 'आधिकारिक पोर्टल से ऑनलाइन या सीएससी केंद्र पर ऑफलाइन',
      steps: [
        { step: 1, titleEn: 'Complete eKYC', titleHi: 'ई-केवाईसी पूरी करें', descEn: 'Visit pmkisan.gov.in and click on "eKYC" option using your Aadhaar number and OTP.', descHi: 'पीएम-किसान पोर्टल पर जाएं और आधार नंबर दर्ज करके ओटीपी से ई-केवाईसी पूरी करें।' },
        { step: 2, titleEn: 'Farmer Registration', titleHi: 'नया किसान पंजीकरण', descEn: 'Select "New Farmer Registration" on the official portal, choose Rural or Urban farmer, enter Aadhaar and State.', descHi: 'पोर्टल पर "New Farmer Registration" चुनें, ग्रामीण या शहरी किसान का चयन करें और आधार दर्ज करें।' },
        { step: 3, titleEn: 'Fill Land & Bank Details', titleHi: 'जमीन व बैंक विवरण भरें', descEn: 'Enter Khata number, Khasra number, land survey area and upload revenue extract copy.', descHi: 'खाता संख्या, खसरा संख्या और जमीन का क्षेत्रफल दर्ज करें तथा खतौनी की प्रति अपलोड करें।' },
        { step: 4, titleEn: 'District Verification & Approval', titleHi: 'तहसील व जिला सत्यापन', descEn: 'State nodal officer and Patwari verify land records; upon approval, ₹2,000 installment begins.', descHi: 'पटवारी व नोडल अधिकारी द्वारा भूमि सत्यापन के पश्चात पहली किस्त बैंक खाते में जारी होती है।' }
      ],
      officialPortalUrl: 'https://pmkisan.gov.in',
      helpline: '155261 / 011-24300606 (Toll-Free Kisan Helpdesk)'
    }
  },
  {
    id: 'ayushman-bharat',
    code: 'PM-JAY',
    nameEn: 'Ayushman Bharat PM Jan Arogya Yojana',
    nameHi: 'आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना (PM-JAY)',
    category: 'healthcare',
    ministryEn: 'Ministry of Health and Family Welfare',
    ministryHi: 'स्वास्थ्य एवं परिवार कल्याण मंत्रालय, भारत सरकार',
    level: 'Central Government',
    state: 'All India',
    targetBeneficiaries: ['Low-income Families', 'Deprived Rural Households', 'Identified Urban Workers', 'Senior Citizens 70+'],
    targetBeneficiariesHi: ['गरीब परिवार', 'ग्रामीण वंचित परिवार', 'चिह्नित शहरी श्रमिक', '70 वर्ष से अधिक वरिष्ठ नागरिक'],
    shortDescEn: 'Provides health assurance of up to ₹5 Lakh per family per year for secondary and tertiary care hospitalisation across empanelled public and private hospitals.',
    shortDescHi: 'देश के किसी भी सूचीबद्ध सरकारी या निजी अस्पताल में माध्यमिक और तृतीयक देखभाल हेतु प्रति परिवार प्रति वर्ष ₹5 लाख तक का कैशलेस इलाज।',
    benefitSummaryEn: 'Up to ₹5,00,000 / family / year free cashless treatment',
    benefitSummaryHi: 'प्रति परिवार प्रति वर्ष ₹5 लाख तक का निःशुल्क कैशलेस इलाज',
    popularityStars: 5,
    verifiedDate: 'November 2024 (Includes Senior Citizens 70+ Expansion)',
    badgeColor: 'border-red-600 text-red-700 bg-red-50',
    bannerImage: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    overview: {
      aboutEn: 'Ayushman Bharat PM-JAY is the world’s largest health assurance scheme aimed at providing a health cover of ₹5 Lakh per eligible family per year, covering over 12 crore poor and vulnerable families. Recently expanded to include all senior citizens aged 70 and above irrespective of income.',
      aboutHi: 'आयुष्मान भारत दुनिया की सबसे बड़ी स्वास्थ्य सुरक्षा योजना है जो 12 करोड़ से अधिक पात्र परिवारों को ₹5 लाख तक मुफ्त अस्पताल इलाज की सुविधा देती है। अब 70 वर्ष से ऊपर के सभी वरिष्ठ नागरिकों को भी आय सीमा के बिना आयुष्मान वय वंदना कार्ड दिया जा रहा है।',
      keyBenefits: [
        { en: 'Cashless and paperless access to services at point of care', hi: 'अस्पताल में भर्ती होने पर पूरी तरह कैशलेस और पेपरलेस इलाज' },
        { en: 'Covers up to 3 days pre-hospitalization and 15 days post-hospitalization', hi: 'अस्पताल में भर्ती होने से 3 दिन पहले और छुट्टी के बाद 15 दिनों की दवाएं शामिल' },
        { en: 'Covers medical examination, consultation, ICU, surgeries and medicines', hi: 'जांच, आईसीयू, ऑपरेशन, दवाएं और भोजन का पूरा खर्च शामिल' },
        { en: 'Valid across 29,000+ empanelled government and private hospitals across India', hi: 'पूरे भारत के 29,000 से अधिक सूचीबद्ध सरकारी व निजी अस्पतालों में मान्य' }
      ],
      implementingAgency: 'National Health Authority (NHA)',
      launchYear: 2018
    },
    eligibilityRules: {
      minAge: 0,
      maxAge: 120,
      occupations: ['Any', 'Daily wage', 'Farmer', 'Domestic worker', 'Street vendor'],
      incomeTaxPayerAllowed: false,
      seniorCitizenExemption: true,
      summaryEn: 'Households listed under SECC 2011 deprivation criteria, active NFSA/Ration Card holders in participating states, or ANY citizen aged 70+ (under Ayushman Vaya Vandana).',
      summaryHi: 'एसईसीसी 2011 सूची में शामिल परिवार, राष्ट्रीय खाद्य सुरक्षा (राशन कार्ड) धारक परिवार या 70 वर्ष से अधिक आयु के कोई भी वरिष्ठ नागरिक।',
      exclusionsEn: [
        'Families owning motorized vehicles or mechanized 3/4 wheeler agricultural equipment (for general quota)',
        'Government employees with regular monthly salary',
        'Families with pucca roof house with more than 3 rooms (for rural SECC criteria)'
      ],
      exclusionsHi: [
        'चौपहिया वाहन या मशीनीकृत कृषि उपकरण रखने वाले परिवार (सामान्य वर्ग हेतु)',
        'नियमित मासिक वेतन पाने वाले सरकारी कर्मचारी',
        'पक्के मकान में 3 से अधिक कमरों वाले परिवार'
      ]
    },
    documents: [
      { id: 'aadhaar', nameEn: 'Aadhaar Card', nameHi: 'आधार कार्ड', required: true, descEn: 'Mandatory for all family members to create individual Ayushman Card', descHi: 'प्रत्येक सदस्य के नाम से आयुष्मान कार्ड जनरेट करने हेतु अनिवार्य' },
      { id: 'ration_card', nameEn: 'Ration Card (NFSA / Antyodaya)', nameHi: 'राशन कार्ड (पात्र गृहस्थी या अंत्योदय)', required: true, descEn: 'Used to verify family unit details in state database', descHi: 'परिवार के सभी सदस्यों के नाम सत्यापन हेतु' },
      { id: 'mobile_number', nameEn: 'Active Mobile Number', nameHi: 'सक्रिय मोबाइल नंबर', required: true, descEn: 'For authentication OTP and digital card download', descHi: 'ओटीपी सत्यापन व डिजिटल कार्ड डाउनलोड करने हेतु' }
    ],
    applicationProcess: {
      mode: 'Online on beneficiary.nha.gov.in or Offline at Government Hospital / CSC Center',
      modeHi: 'ऑनलाइन beneficiary.nha.gov.in पर अथवा सरकारी अस्पताल / सीएससी केंद्र में',
      steps: [
        { step: 1, titleEn: 'Check Name in Database', titleHi: 'पात्रता सूची में नाम जांचें', descEn: 'Go to beneficiary.nha.gov.in, enter mobile number, select State and search by Ration Card or Aadhaar.', descHi: 'पोर्टल पर जाएं, मोबाइल नंबर दर्ज करें और राशन कार्ड या आधार संख्या से नाम सर्च करें।' },
        { step: 2, titleEn: 'Complete Aadhaar eKYC', titleHi: 'आधार ई-केवाईसी करें', descEn: 'Click on eKYC icon next to your name, authenticate via Aadhaar OTP or biometric at CSC.', descHi: 'अपने नाम के आगे ई-केवाईसी बटन दबाएं और आधार ओटीपी या बायोमेट्रिक से पुष्टि करें।' },
        { step: 3, titleEn: 'Instant Card Generation', titleHi: 'आयुष्मान कार्ड डाउनलोड', descEn: 'Once verified by state agency (usually instant or within 24 hours), download PVC Ayushman Card.', descHi: 'सत्यापन के तुरंत बाद डिजिटल आयुष्मान कार्ड डाउनलोड करें व प्रिंट करा लें।' }
      ],
      officialPortalUrl: 'https://beneficiary.nha.gov.in',
      helpline: '14555 (Toll-Free 24x7 National Health Helpline)'
    }
  },
  {
    id: 'atal-pension-yojana',
    code: 'APY',
    nameEn: 'Atal Pension Yojana',
    nameHi: 'अटल पेंशन योजना (APY)',
    category: 'pension',
    ministryEn: 'Ministry of Finance / PFRDA',
    ministryHi: 'वित्त मंत्रालय एवं पेंशन निधि विनियामक (PFRDA)',
    level: 'Central Government',
    state: 'All India',
    targetBeneficiaries: ['Unorganized Sector Workers', 'Daily Wage Earners', 'Shopkeepers', 'Self-Employed'],
    targetBeneficiariesHi: ['असंगठित क्षेत्र के श्रमिक', 'दिहाड़ी मजदूर', 'छोटे दुकानदार', 'स्वरोजगार में लगे लोग'],
    shortDescEn: 'Guaranteed minimum monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000 or ₹5,000 per month starting at age 60, based on small monthly contributions.',
    shortDescHi: '60 वर्ष की आयु पूर्ण होने पर ₹1,000 से लेकर ₹5,000 तक की निश्चित मासिक पेंशन। छोटे मासिक अंशदान पर सरकार द्वारा गारंटीकृत योजना।',
    benefitSummaryEn: 'Guaranteed lifetime pension of ₹1,000 to ₹5,000 / month after age 60',
    benefitSummaryHi: '60 वर्ष के बाद ₹1,000 से ₹5,000 प्रति माह आजीवन पेंशन',
    popularityStars: 4,
    verifiedDate: 'November 2024',
    badgeColor: 'border-purple-600 text-purple-700 bg-purple-50',
    bannerImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    overview: {
      aboutEn: 'Atal Pension Yojana is a pension scheme focused on citizens working in the unorganised sector. It provides a guaranteed pension of ₹1,000 to ₹5,000 to the subscriber on reaching 60 years. In case of death of the subscriber, the pension is paid to the spouse; and on death of spouse, the accumulated pension corpus is returned to the nominee.',
      aboutHi: 'अटल पेंशन योजना असंगठित क्षेत्र के कामगारों के बुढ़ापे का सहारा है। 18 से 40 वर्ष की उम्र में मामूली बचत जमा करके 60 वर्ष के बाद आजीवन पेंशन प्राप्त की जा सकती है। अंशधारक की मृत्यु के बाद पत्नी को पेंशन तथा दोनों के बाद नॉमिनी को पूरी जमा पूंजी वापस मिलती है।',
      keyBenefits: [
        { en: 'Government-guaranteed pension between ₹1,000 to ₹5,000 monthly', hi: 'सरकार द्वारा गारंटीकृत ₹1,000 से ₹5,000 तक की मासिक पेंशन' },
        { en: 'Spouse receives same pension after subscriber demise', hi: 'अंशधारक के निधन के बाद जीवनसाथी को समान आजीवन पेंशन' },
        { en: 'Complete corpus returned to nominee upon demise of both', hi: 'दोनों के निधन के पश्चात पूरी संचित राशि नॉमिनी को वापस' },
        { en: 'Tax benefits under Section 80CCD(1B)', hi: 'आयकर धारा 80CCD के तहत कर छूट का लाभ' }
      ],
      implementingAgency: 'Pension Fund Regulatory and Development Authority (PFRDA)',
      launchYear: 2015
    },
    eligibilityRules: {
      minAge: 18,
      maxAge: 40,
      occupations: ['Any', 'Unorganized Worker', 'Self-Employed', 'Daily wage', 'Farmer'],
      incomeTaxPayerAllowed: false,
      summaryEn: 'Any Indian citizen aged between 18 and 40 years having a savings bank account or post office account. Must NOT be an income tax payer.',
      summaryHi: '18 से 40 वर्ष की आयु का कोई भी भारतीय नागरिक जिसका बैंक या डाकघर में बचत खाता हो। आयकर दाता नहीं होना चाहिए।',
      exclusionsEn: [
        'Persons who are or have been income-tax payers as per rule effective from 1st Oct 2022',
        'Persons already covered under statutory social security schemes (like EPFO, NPS for govt employees)'
      ],
      exclusionsHi: [
        '1 अक्टूबर 2022 के नियमानुसार कोई भी व्यक्ति जो आयकर दाता है अथवा रहा है',
        'सरकारी कर्मचारी जो पहले से ईपीएफ या सरकारी एनपीएस से आच्छादित हैं'
      ]
    },
    documents: [
      { id: 'aadhaar', nameEn: 'Aadhaar Card', nameHi: 'आधार कार्ड', required: true, descEn: 'Mandatory identity and address proof', descHi: 'पहचान और पते के प्रमाण हेतु' },
      { id: 'bank_account', nameEn: 'Savings Bank Account Passbook', nameHi: 'बचत बैंक खाता पासबुक', required: true, descEn: 'Auto-debit mandate is set up on this account', descHi: 'मासिक अंशदान ऑटो-डेबिट करने हेतु बैंक खाता' },
      { id: 'mobile_number', nameEn: 'Registered Mobile Number', nameHi: 'मोबाइल नंबर', required: true, descEn: 'For receiving contribution confirmation and PRAN alerts', descHi: 'मासिक कटौती व प्रान (PRAN) की जानकारी हेतु' }
    ],
    applicationProcess: {
      mode: 'Through Bank Branch or NetBanking / Mobile Banking App',
      modeHi: 'बैंक शाखा अथवा नेट बैंकिंग / मोबाइल बैंकिंग ऐप के माध्यम से',
      steps: [
        { step: 1, titleEn: 'Visit Your Bank or Post Office', titleHi: 'अपनी बैंक शाखा या डाकघर जाएं', descEn: 'Approach the bank branch where you have your savings account or log into your netbanking app.', descHi: 'जिस बैंक में आपका बचत खाता है, वहां जाएं या नेट बैंकिंग ऐप में APY सेक्शन खोलें।' },
        { step: 2, titleEn: 'Fill APY Registration Form', titleHi: 'एपीवाई फॉर्म भरें', descEn: 'Select desired pension amount (₹1,000 to ₹5,000), nominee details, and auto-debit frequency (monthly/quarterly).', descHi: 'वांछित पेंशन राशि (₹1,000 से ₹5,000), नॉमिनी का नाम और ऑटो-डेबिट विकल्प चुनें।' },
        { step: 3, titleEn: 'PRAN Allotment', titleHi: 'प्रान (PRAN) नंबर प्राप्ति', descEn: 'Bank generates your Permanent Retirement Account Number (PRAN) and first monthly debit takes place.', descHi: 'बैंक द्वारा परमानेंट रिटायरमेंट अकाउंट नंबर जारी किया जाएगा और खाता सक्रिय हो जाएगा।' }
      ],
      officialPortalUrl: 'https://npscra.nsdl.co.in/scheme-details.php',
      helpline: '1800-110-069 (PFRDA APY Toll-Free)'
    }
  },
  {
    id: 'pm-awas-yojana-gramin',
    code: 'PMAY-G',
    nameEn: 'Pradhan Mantri Awas Yojana - Gramin',
    nameHi: 'प्रधानमंत्री आवास योजना - ग्रामीण',
    category: 'housing',
    ministryEn: 'Ministry of Rural Development',
    ministryHi: 'ग्रामीण विकास मंत्रालय, भारत सरकार',
    level: 'Central Government',
    state: 'All India',
    targetBeneficiaries: ['Houseless Rural Citizens', 'Families living in Kutcha / Dilapidated Houses'],
    targetBeneficiariesHi: ['बेघर ग्रामीण नागरिक', 'कच्चे या जीर्ण-शीर्ण मकानों में रहने वाले परिवार'],
    shortDescEn: 'Provides direct financial assistance of ₹1.20 Lakh in plain areas and ₹1.30 Lakh in hilly/difficult areas for constructing a pucca house with basic amenities.',
    shortDescHi: 'ग्रामीण क्षेत्र में पक्का मकान बनाने हेतु मैदानी इलाकों में ₹1.20 लाख तथा पहाड़ी क्षेत्रों में ₹1.30 लाख की सीधी आर्थिक मदद और 90 दिन की मनरेगा मजदूरी।',
    benefitSummaryEn: '₹1.20 Lakh to ₹1.30 Lakh grant + 90 days MGNREGA wages + ₹12,000 for toilet',
    benefitSummaryHi: '₹1.20 लाख से ₹1.30 लाख अनुदान + 90 दिन मनरेगा मजदूरी + शौचालय हेतु ₹12,000',
    popularityStars: 5,
    verifiedDate: 'November 2024 (PMAY-G Phase 2 Target Active)',
    badgeColor: 'border-yellow-600 text-yellow-800 bg-yellow-50',
    bannerImage: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80',
    overview: {
      aboutEn: 'Pradhan Mantri Awas Yojana - Gramin aims to provide a pucca house with basic amenities to all houseless households and households living in kutcha and dilapidated houses in rural areas.',
      aboutHi: 'प्रधानमंत्री आवास योजना (ग्रामीण) का उद्देश्य ग्रामीण क्षेत्रों में बेघर और कच्चे घरों में रहने वाले सभी पात्र परिवारों को बुनियादी सुविधाओं से युक्त पक्का मकान उपलब्ध कराना है। सहायता राशि सीधे तीन किस्तों में बैंक खाते में भेजी जाती है।',
      keyBenefits: [
        { en: 'Financial assistance of ₹1.20 Lakh (plains) / ₹1.30 Lakh (hills/NE states)', hi: 'मैदानी क्षेत्रों में ₹1.20 लाख और दुर्गम/पहाड़ी क्षेत्रों में ₹1.30 लाख की सीधी सहायता' },
        { en: 'Additional 90-95 days of unskilled labour wages under MGNREGA (~₹20,000+)', hi: 'मकान निर्माण हेतु मनरेगा के तहत 90-95 दिनों की अकुशल मजदूरी का अतिरिक्त भुगतान' },
        { en: '₹12,000 assistance for toilet construction under Swachh Bharat Mission', hi: 'स्वच्छ भारत मिशन के तहत शौचालय निर्माण हेतु ₹12,000 की अलग सहायता' },
        { en: 'Ujjwala LPG connection and Saubhagya electricity connection convergence', hi: 'उज्ज्वला योजना के तहत मुफ्त गैस कनेक्शन और बिजली कनेक्शन की सुविधा' }
      ],
      implementingAgency: 'Rural Development Departments of State Governments',
      launchYear: 2016
    },
    eligibilityRules: {
      minAge: 18,
      maxAge: 100,
      occupations: ['Any', 'Laborer', 'Farmer', 'Rural Citizen'],
      puccaHouseAllowed: false,
      summaryEn: 'Houseless families and households living in zero, one or two-room houses with kutcha wall and kutcha roof in rural areas as per Awaas+ / SECC survey.',
      summaryHi: 'ग्रामीण क्षेत्रों के बेघर परिवार या कच्चे व जर्जर एक/दो कमरों वाले मकान में रहने वाले परिवार जिनका नाम आवास+ सूची में दर्ज हो।',
      exclusionsEn: [
        'Families possessing motorized 2/3/4 wheeler or fishing boat',
        'Mechanized 3-4 wheeler agricultural equipment or tractor',
        'Any member of family earning more than ₹15,000 per month',
        'Households paying income tax or professional tax'
      ],
      exclusionsHi: [
        'दोपहिया, तिपहिया, चौपहिया वाहन अथवा नाव रखने वाले परिवार',
        'ट्रैक्टर या भारी कृषि यंत्र रखने वाले परिवार',
        'परिवार का कोई सदस्य ₹15,000 प्रति माह से अधिक कमाता हो',
        'आयकर या पेशेवर कर का भुगतान करने वाले परिवार'
      ]
    },
    documents: [
      { id: 'aadhaar', nameEn: 'Aadhaar Card', nameHi: 'आधार कार्ड', required: true, descEn: 'Mandatory for all adult family members', descHi: 'परिवार के सभी बालिग सदस्यों का आधार कार्ड' },
      { id: 'job_card', nameEn: 'MGNREGA Job Card', nameHi: 'मनरेगा जॉब कार्ड', required: true, descEn: 'To receive the construction labour wages component', descHi: 'मकान निर्माण की 90 दिन की मजदूरी प्राप्त करने हेतु' },
      { id: 'bank_passbook', nameEn: 'Aadhaar-seeded Bank Passbook', nameHi: 'बैंक खाता पासबुक', required: true, descEn: 'Installments released directly via DBT upon geo-tagging stages', descHi: 'सीधे बैंक खाते में किस्त ट्रांसफर हेतु' },
      { id: 'land_photo', nameEn: 'Photograph of Existing Kutcha House / Land', nameHi: 'वर्तमान कच्चे मकान / भूमि का फोटो', required: true, descEn: 'Geo-tagged photograph taken by Gram Panchayat / Awas Sahayak', descHi: 'आवास सहायक द्वारा मौके पर लिया जाने वाला जियो-टैग फोटो' }
    ],
    applicationProcess: {
      mode: 'Through Gram Panchayat / Village Secretary / Block Development Officer',
      modeHi: 'ग्राम पंचायत सचिव / ब्लॉक विकास अधिकारी (BDO) के माध्यम से',
      steps: [
        { step: 1, titleEn: 'Verification in Awaas+ Priority List', titleHi: 'आवास+ सूची में नाम जांच', descEn: 'Gram Sabha verifies the eligible beneficiary list published by Rural Development department.', descHi: 'ग्राम सभा की बैठक में पात्र परिवारों की प्राथमिकता सूची का सत्यापन किया जाता है।' },
        { step: 2, titleEn: 'Geo-tagging of Kutcha House', titleHi: 'कच्चे मकान की जियो-टैगिंग', descEn: 'Awas Sahayak visits site and uploads geo-tagged photo of existing land/kutcha structure on AwaasSoft app.', descHi: 'आवास सहायक द्वारा मौके पर जाकर आवास ऐप से पहली जियो-टैगिंग की जाती है।' },
        { step: 3, titleEn: 'Stage-wise Installment Release', titleHi: 'चरणबद्ध किस्तों का भुगतान', descEn: 'First installment released for plinth level, second at lintel level, third upon roof completion.', descHi: 'नींव स्तर पर पहली किस्त, लिंटल पर दूसरी और छत डलने पर तीसरी किस्त खाते में आती है।' }
      ],
      officialPortalUrl: 'https://pmayg.nic.in',
      helpline: '1800-11-6446 (PMAY-G Toll-Free Rural Helpline)'
    }
  },
  {
    id: 'pm-vishwakarma',
    code: 'PM-VISHWAKARMA',
    nameEn: 'PM Vishwakarma Scheme',
    nameHi: 'पीएम विश्वकर्मा योजना',
    category: 'employment',
    ministryEn: 'Ministry of Micro, Small & Medium Enterprises (MSME)',
    ministryHi: 'सूक्ष्म, लघु एवं मध्यम उद्यम मंत्रालय (MSME)',
    level: 'Central Government',
    state: 'All India',
    targetBeneficiaries: ['Artisans', 'Craftspeople', 'Carpenters', 'Blacksmiths', 'Potters', 'Tailors', 'Cobblers'],
    targetBeneficiariesHi: ['पारंपरिक कारीगर', 'दस्तकार', 'बढ़ई', 'लोहार', 'कुम्हार', 'दर्जी', 'मोची', 'मूर्तिकार'],
    shortDescEn: 'Provides holistic support to traditional artisans: official Vishwakarma certificate & ID, ₹500/day training stipend, ₹15,000 modern toolkit grant, and collateral-free loans up to ₹3 Lakh at 5% interest.',
    shortDescHi: 'पारंपरिक कारीगरों को विश्वकर्मा प्रमाण पत्र, ₹500 प्रतिदिन मानदेय सहित कौशल प्रशिक्षण, ₹15,000 का आधुनिक टूलकिट अनुदान और 5% रियायती ब्याज पर ₹3 लाख तक बिना गारंटी ऋण।',
    benefitSummaryEn: '₹15,000 toolkit voucher + ₹500/day training stipend + ₹3 Lakh credit at 5%',
    benefitSummaryHi: '₹15,000 टूलकिट अनुदान + ₹500/दिन प्रशिक्षण स्टाइपेंड + ₹3 लाख तक 5% ब्याज पर लोन',
    popularityStars: 5,
    verifiedDate: 'November 2024',
    badgeColor: 'border-teal-600 text-teal-800 bg-teal-50',
    bannerImage: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    overview: {
      aboutEn: 'PM Vishwakarma is an ambitious central scheme created to support traditional craftspeople and artisans who work with their hands and tools. Covers 18 traditional trades such as Carpenter, Blacksmith, Goldsmith, Potter, Sculptor, Cobbler, Mason, Basket Maker, Doll/Toy maker, Barber, Garland maker, Washerman, Tailor and Fishing Net maker.',
      aboutHi: 'पीएम विश्वकर्मा योजना हाथ और पारंपरिक औजारों से काम करने वाले 18 प्रकार के शिल्पकारों के उत्थान के लिए शुरू की गई है। इसमें प्रशिक्षण, आधुनिक औजारों का खर्च और अपने व्यवसाय को बड़ा करने के लिए रियायती ब्याज दर पर आसान लोन उपलब्ध कराया जाता है।',
      keyBenefits: [
        { en: 'Official Recognition: PM Vishwakarma Certificate & ID card', hi: 'आधिकारिक पहचान: पीएम विश्वकर्मा प्रमाण पत्र और डिजिटल आईडी कार्ड' },
        { en: 'Free Basic Skill Training (5-7 days) with ₹500 per day stipend', hi: '5 से 7 दिनों का निःशुल्क कौशल प्रशिक्षण और ₹500 प्रतिदिन स्टाइपेंड' },
        { en: '₹15,000 e-Voucher for modern toolkits upon training completion', hi: 'प्रशिक्षण पूरा होने पर आधुनिक औजार खरीदने के लिए ₹15,000 का ई-वाउचर' },
        { en: 'Collateral-free credit: ₹1 Lakh (Tranche 1) and ₹2 Lakh (Tranche 2) at only 5% interest', hi: 'बिना गारंटी ऋण: पहली किस्त ₹1 लाख और दूसरी ₹2 लाख, मात्र 5% ब्याज दर पर' }
      ],
      implementingAgency: 'Ministry of MSME, Skill Development & Financial Services',
      launchYear: 2023
    },
    eligibilityRules: {
      minAge: 18,
      maxAge: 100,
      occupations: ['Artisan', 'Craftsperson', 'Carpenter', 'Blacksmith', 'Potter', 'Tailor', 'Cobbler', 'Mason'],
      summaryEn: 'An artisan or craftsperson working in one of the 18 traditional trades on self-employment basis. One member per family.',
      summaryHi: '18 पारंपरिक व्यवसायों में से किसी एक में स्वरोजगार करने वाला कारीगर। परिवार में केवल एक सदस्य पात्र।',
      exclusionsEn: [
        'Persons who have availed credit under similar self-employment schemes (PMEGP, PM SVANidhi, Mudra) in last 5 years with active default',
        'Government servants and their family members'
      ],
      exclusionsHi: [
        'वे व्यक्ति जिन्होंने पिछले 5 वर्षों में पीएमईजीपी, स्वनिधि या मुद्रा से लोन लिया हो और डिफ़ॉल्ट में हों',
        'सरकारी कर्मचारी और उनके परिवार के सदस्य'
      ]
    },
    documents: [
      { id: 'aadhaar', nameEn: 'Aadhaar Card', nameHi: 'आधार कार्ड', required: true, descEn: 'Biometric authentication required during registration at CSC', descHi: 'सीएससी केंद्र पर बायोमेट्रिक प्रमाणीकरण हेतु' },
      { id: 'mobile_number', nameEn: 'Aadhaar-linked Mobile Number', nameHi: 'आधार लिंक मोबाइल नंबर', required: true, descEn: 'For receiving verification OTP', descHi: 'ओटीपी सत्यापन के लिए' },
      { id: 'bank_passbook', nameEn: 'Bank Account Details', nameHi: 'बैंक खाता विवरण', required: true, descEn: 'For receiving stipend, toolkit incentive and loan credit', descHi: 'स्टाइपेंड, टूलकिट ग्रांट और लोन राशि प्राप्त करने हेतु' },
      { id: 'ration_card', nameEn: 'Ration Card', nameHi: 'राशन कार्ड / परिवार विवरण', required: false, descEn: 'To verify family definition (1 beneficiary per household)', descHi: 'परिवार के सदस्यों के सत्यापन हेतु' }
    ],
    applicationProcess: {
      mode: 'Through Common Service Centre (CSC) with Biometric Authentication',
      modeHi: 'कॉमन सर्विस सेंटर (CSC) पर बायोमेट्रिक प्रमाणीकरण द्वारा',
      steps: [
        { step: 1, titleEn: 'CSC Registration', titleHi: 'सीएससी केंद्र पर पंजीकरण', descEn: 'Visit nearest CSC with Aadhaar and bank details; operator submits form on pmvishwakarma.gov.in.', descHi: 'नजदीकी सीएससी केंद्र पर जाएं, बायोमेट्रिक लगाकर फॉर्म भरवाएं।' },
        { step: 2, titleEn: 'Three-Stage Verification', titleHi: 'तीन स्तरीय सत्यापन', descEn: 'Verified first by Gram Panchayat / Urban Local Body, then District Implementation Committee, then Screening Committee.', descHi: 'ग्राम प्रधान / नगर निकाय, जिला समिति और राज्य स्क्रीनिंग कमेटी द्वारा सत्यापन।' },
        { step: 3, titleEn: 'Skill Training & Toolkit Grant', titleHi: 'प्रशिक्षण व टूलकिट वाउचर', descEn: 'Complete 5-day training at designated centre, get ₹500/day and receive ₹15,000 digital toolkit voucher.', descHi: '5 दिवसीय प्रशिक्षण पूरा करें, प्रतिदिन ₹500 पाएं और ₹15,000 का टूलकिट वाउचर प्राप्त करें।' }
      ],
      officialPortalUrl: 'https://pmvishwakarma.gov.in',
      helpline: '1800-267-7777 / 17923 (PM Vishwakarma Champions)'
    }
  },
  {
    id: 'sukanya-samriddhi',
    code: 'SSY',
    nameEn: 'Sukanya Samriddhi Yojana',
    nameHi: 'सुकन्या समृद्धि योजना (SSY)',
    category: 'women-child',
    ministryEn: 'Ministry of Finance / Department of Posts',
    ministryHi: 'वित्त मंत्रालय एवं डाक विभाग, भारत सरकार',
    level: 'Central Government',
    state: 'All India',
    targetBeneficiaries: ['Girl Child up to 10 years of age', 'Parents / Legal Guardians'],
    targetBeneficiariesHi: ['10 वर्ष तक की बेटियां', 'अभिभावक एवं माता-पिता'],
    shortDescEn: 'Small-deposit government-backed savings scheme for girl child offering high interest rate (currently 8.2% p.a.), tax exemptions under 80C, and secure maturity for higher education and marriage.',
    shortDescHi: 'बेटियों के उज्ज्वल भविष्य हेतु सरकार की बचत योजना। वर्तमान में 8.2% वार्षिक ब्याज दर, 80C के तहत आयकर छूट, और 21 वर्ष में परिपक्वता पर सुरक्षित फंड।',
    benefitSummaryEn: '8.2% guaranteed interest rate + triple tax exemption (EEE)',
    benefitSummaryHi: '8.2% आकर्षक वार्षिक ब्याज दर + पूर्णतः कर-मुक्त परिपक्वता राशि (EEE)',
    popularityStars: 5,
    verifiedDate: 'Q3 FY 2024-25 Interest Rates Active',
    badgeColor: 'border-pink-600 text-pink-700 bg-pink-50',
    bannerImage: 'https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=800&q=80',
    overview: {
      aboutEn: 'Sukanya Samriddhi Yojana (SSY) was launched as part of the "Beti Bachao, Beti Padhao" campaign. It enables parents to open an account for a girl child below 10 years with a minimum deposit of just ₹250 per year up to maximum ₹1.5 Lakh per year.',
      aboutHi: 'सुकन्या समृद्धि योजना "बेटी बचाओ, बेटी पढ़ाओ" अभियान का एक प्रमुख हिस्सा है। इसमें माता-पिता मात्र ₹250 की न्यूनतम राशि से डाकघर या किसी भी बैंक में खाता खोल सकते हैं और अधिकतम ₹1.5 लाख प्रतिवर्ष जमा कर सकते हैं। 21 वर्ष बाद मिलने वाली पूरी राशि कर मुक्त होती है।',
      keyBenefits: [
        { en: 'Highest sovereign guaranteed interest rate among small saving schemes (8.2% p.a.)', hi: 'लघु बचत योजनाओं में सबसे अधिक संप्रभु गारंटीकृत ब्याज दर (8.2% वार्षिक)' },
        { en: 'Minimum deposit of just ₹250 per financial year', hi: 'प्रति वित्तीय वर्ष मात्र ₹250 का न्यूनतम अंशदान' },
        { en: 'Triple tax benefit (EEE): Investment, interest, and maturity amount are 100% tax-free', hi: 'ट्रिपल टैक्स छूट: जमा राशि, ब्याज और निकासी तीनों पूरी तरह टैक्स फ्री' },
        { en: 'Partial withdrawal of up to 50% allowed after age 18 for higher education', hi: 'बेटी के 18 वर्ष का होने पर उच्च शिक्षा हेतु 50% तक राशि निकालने की सुविधा' }
      ],
      implementingAgency: 'India Post & Designated Commercial Banks',
      launchYear: 2015
    },
    eligibilityRules: {
      minAge: 0,
      maxAge: 10,
      gender: 'Female',
      summaryEn: 'Account can be opened by biological or legal guardian for a girl child from her birth until she turns 10 years old. Maximum 2 girls per family (allowed for triplets/twins).',
      summaryHi: 'बेटी के जन्म से लेकर 10 वर्ष की उम्र तक माता-पिता द्वारा खाता खोला जा सकता है। एक परिवार में अधिकतम 2 बेटियों हेतु।',
      exclusionsEn: [
        'Girl child above 10 years of age at the time of opening account',
        'More than two girl children per household (except in case of twin/triplet births)'
      ],
      exclusionsHi: [
        'खाता खोलते समय 10 वर्ष से अधिक आयु की बालिका',
        'एक परिवार में 2 से अधिक बालिकाओं के खाते (जुड़वां बच्चों के अपवाद को छोड़कर)'
      ]
    },
    documents: [
      { id: 'birth_cert', nameEn: 'Birth Certificate of Girl Child', nameHi: 'बालिका का जन्म प्रमाण पत्र', required: true, descEn: 'Issued by Municipal Corporation, Gram Panchayat or Hospital', descHi: 'नगर निगम या ग्राम पंचायत द्वारा जारी जन्म प्रमाण पत्र' },
      { id: 'parent_id', nameEn: 'Identity Proof of Parent / Guardian', nameHi: 'अभिभावक का पहचान पत्र (आधार / पैन)', required: true, descEn: 'Aadhaar Card / PAN Card of mother, father or legal guardian', descHi: 'माता/पिता का आधार कार्ड व पैन कार्ड' },
      { id: 'parent_address', nameEn: 'Address Proof of Parent / Guardian', nameHi: 'निवास प्रमाण पत्र / बिजली बिल', required: true, descEn: 'Electricity bill, Ration card or Voter ID', descHi: 'निवास का पता सत्यापित करने हेतु' },
      { id: 'photos', nameEn: 'Passport Size Photographs', nameHi: 'पासपोर्ट साइज फोटो', required: true, descEn: '2 photographs of child and guardian', descHi: 'अभिभावक व बालिका की 2-2 फोटो' }
    ],
    applicationProcess: {
      mode: 'Offline at any Post Office or Designated Bank Branch',
      modeHi: 'किसी भी डाकघर या राष्ट्रीयकृत बैंक की शाखा में ऑफलाइन',
      steps: [
        { step: 1, titleEn: 'Collect SSY Form', titleHi: 'डाकघर/बैंक से फॉर्म लें', descEn: 'Obtain Sukanya Samriddhi Account opening form from nearest Post Office or authorized bank.', descHi: 'नजदीकी डाकघर या बैंक से सुकन्या समृद्धि खाता खोलने का फॉर्म प्राप्त करें।' },
        { step: 2, titleEn: 'Attach Documents & Deposit', titleHi: 'दस्तावेज संलग्न करें व पहली राशि जमा करें', descEn: 'Attach child’s birth certificate and guardian Aadhaar/PAN. Deposit initial amount (minimum ₹250).', descHi: 'बेटी का जन्म प्रमाण पत्र और अभिभावक का आधार लगाकर कम से कम ₹250 जमा करें।' },
        { step: 3, titleEn: 'Receive SSY Passbook', titleHi: 'पासबुक प्राप्त करें', descEn: 'Bank/Post Office issues a dedicated SSY passbook with account number and interest credits tracked.', descHi: 'डाकघर/बैंक द्वारा सुकन्या पासबुक जारी की जाती है, जिसे ऑनलाइन भी देखा जा सकता है।' }
      ],
      officialPortalUrl: 'https://www.indiapost.gov.in/Financial/Pages/Content/Sukanya-Samriddhi-Account.aspx',
      helpline: '1800-266-6868 (India Post Toll-Free)'
    }
  },
  {
    id: 'pm-mudra-yojana',
    code: 'PMMY',
    nameEn: 'Pradhan Mantri Mudra Yojana',
    nameHi: 'प्रधानमंत्री मुद्रा योजना (PMMY)',
    category: 'business',
    ministryEn: 'Ministry of Finance / Department of Financial Services',
    ministryHi: 'वित्त मंत्रालय, भारत सरकार',
    level: 'Central Government',
    state: 'All India',
    targetBeneficiaries: ['Small Business Owners', 'Shopkeepers', 'Fruit/Vegetable Vendors', 'Artisans', 'Service Units'],
    targetBeneficiariesHi: ['छोटे कारोबारी', 'दुकानदार', 'सब्जी/फल विक्रेता', 'सर्विस सेंटर संचालक', 'लघु निर्माता'],
    shortDescEn: 'Provides collateral-free loans up to ₹10 Lakhs (and up to ₹20 Lakhs under Tarun Plus) across Shishu, Kishore, and Tarun categories to help non-corporate small enterprises.',
    shortDescHi: 'छोटे व्यवसाय, दुकान, वर्कशॉप और विनिर्माण इकाई शुरू करने या बढ़ाने के लिए बिना किसी गारंटी के ₹10 लाख तक (तरुण प्लस में ₹20 लाख तक) का मुद्रा लोन।',
    benefitSummaryEn: 'Collateral-free business loans up to ₹10 Lakhs to ₹20 Lakhs',
    benefitSummaryHi: 'बिना किसी गिरवी/गारंटी के ₹10 लाख से ₹20 लाख तक का बिजनेस लोन',
    popularityStars: 4,
    verifiedDate: 'November 2024 (Tarun Plus limit expanded to ₹20L)',
    badgeColor: 'border-indigo-600 text-indigo-700 bg-indigo-50',
    bannerImage: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=800&q=80',
    overview: {
      aboutEn: 'Pradhan Mantri Mudra Yojana (PMMY) enables non-corporate, non-farm small/micro enterprises to access institutional finance without putting up collateral. Categorized into Shishu (loans up to ₹50,000), Kishore (loans ₹50,001 to ₹5 Lakh), and Tarun (loans ₹5 Lakh to ₹10 Lakh / ₹20 Lakh).',
      aboutHi: 'मुद्रा योजना देश के करोड़ों छोटे उद्यमियों को बिना किसी जमानत या गिरवी के बैंकों से आसान ऋण उपलब्ध कराती है। इसके तहत तीन श्रेणियां हैं: शिशु (₹50,000 तक), किशोर (₹50,001 से ₹5 लाख तक) और तरुण (₹5 लाख से ₹10 लाख/₹20 लाख तक)।',
      keyBenefits: [
        { en: 'Zero collateral or third-party guarantee required', hi: 'किसी संपत्ति को गिरवी रखने या गारंटर की आवश्यकता नहीं' },
        { en: 'Low processing fees and affordable interest rates tied to RBI repo rate', hi: 'कम प्रोसेसिंग शुल्क और किफायती ब्याज दरें' },
        { en: 'Mudra Debit Card provided for working capital withdrawals', hi: 'दैनिक व्यवसाय खर्चों हेतु मुद्रा रूपे डेबिट कार्ड की सुविधा' },
        { en: 'Credit Guarantee Scheme for Micro Units (CGFMU) covers lender risk', hi: 'सरकारी क्रेडिट गारंटी फंड द्वारा ऋण की सुरक्षा' }
      ],
      implementingAgency: 'MUDRA Ltd, Scheduled Commercial Banks, RRBs, Small Finance Banks, MFIs',
      launchYear: 2015
    },
    eligibilityRules: {
      minAge: 18,
      maxAge: 65,
      occupations: ['Business', 'Shopkeeper', 'Self-employed', 'Trader', 'Artisan', 'Manufacturer'],
      creditDefaultAllowed: false,
      summaryEn: 'Any Indian citizen who has a viable business plan for a non-farm income-generating activity like manufacturing, processing, trading or service sector.',
      summaryHi: 'कोई भी भारतीय नागरिक जिसके पास विनिर्माण, व्यापार या सेवा क्षेत्र में गैर-कृषि व्यवसाय की योजना हो और पिछला कोई बैंक डिफॉल्ट न हो।',
      exclusionsEn: [
        'Applicants who are defaulters with any bank or financial institution',
        'Direct agriculture production activities (allied activities like dairy, poultry, pisciculture ARE covered)'
      ],
      exclusionsHi: [
        'किसी भी बैंक या वित्तीय संस्थान में पिछला ऋण न चुकाने वाले डिफॉल्टर',
        'सीधी फसल खेती (डेयरी, मुर्गी पालन, मत्स्य पालन जैसी सहायक गतिविधियां पात्र हैं)'
      ]
    },
    documents: [
      { id: 'aadhaar_pan', nameEn: 'Identity Proof (Aadhaar & PAN Card)', nameHi: 'पहचान प्रमाण (आधार व पैन कार्ड)', required: true, descEn: 'Mandatory KYC documentation', descHi: 'केवाईसी सत्यापन हेतु अनिवार्य' },
      { id: 'business_proof', nameEn: 'Business Address / Registration Proof', nameHi: 'व्यवसाय का प्रमाण / दुकान स्थापना प्रमाण', required: true, descEn: 'Udyam registration, trade license, GST or rent agreement', descHi: 'उद्यम पंजीकरण, दुकान लाइसेंस या किरायानामा' },
      { id: 'bank_statement', nameEn: 'Last 6 Months Bank Statement', nameHi: 'पिछले 6 महीने का बैंक स्टेटमेंट', required: true, descEn: 'Shows financial turnover and account transactions', descHi: 'लेन-देन और टर्नओवर की पुष्टि हेतु' },
      { id: 'project_report', nameEn: 'Project Report / Quotation for Machinery', nameHi: 'प्रोजेक्ट रिपोर्ट / मशीनों का कोटेशन', required: false, descEn: 'Required for Kishore and Tarun loans detailing funds usage', descHi: 'किशोर और तरुण लोन हेतु मशीन व उपकरण की कोटेशन' }
    ],
    applicationProcess: {
      mode: 'Online on JanSamarth Portal (jansamarth.in) or at Any Bank Branch',
      modeHi: 'जनसमर्थ पोर्टल (jansamarth.in) पर ऑनलाइन या किसी भी बैंक शाखा में',
      steps: [
        { step: 1, titleEn: 'Apply on JanSamarth Portal', titleHi: 'जनसमर्थ पोर्टल पर आवेदन करें', descEn: 'Visit jansamarth.in, select "Business Activity Loan", check eligibility and choose MUDRA.', descHi: 'jansamarth.in पोर्टल पर जाएं, "बिजनेस लोन" चुनें और ऑनलाइन फॉर्म भरें।' },
        { step: 2, titleEn: 'Upload Documents & Choose Bank', titleHi: 'दस्तावेज अपलोड करें व बैंक चुनें', descEn: 'Upload Aadhaar, PAN, and business details. System shows banks offering digital sanction.', descHi: 'आधार, पैन और व्यापार की जानकारी दर्ज करें तथा अपनी पसंदीदा बैंक शाखा का चयन करें।' },
        { step: 3, titleEn: 'In-Principle Approval & Disbursement', titleHi: 'सैद्धांतिक स्वीकृति व ऋण वितरण', descEn: 'Get digital approval letter, bank verifies physical premises and disburses amount into account.', descHi: 'डिजिटल स्वीकृति पत्र लेकर बैंक जाएं और ऋण राशि खाते में प्राप्त करें।' }
      ],
      officialPortalUrl: 'https://www.mudra.org.in',
      helpline: '1800-180-1111 / 1800-11-0001 (National Mudra Toll-Free)'
    }
  },
  {
    id: 'post-matric-scholarship',
    code: 'PMS-SC-ST',
    nameEn: 'Post Matric Scholarship for SC/ST/OBC Students',
    nameHi: 'अनुसूचित जाति/जनजाति/ओबीसी उत्तर मैट्रिक छात्रवृत्ति',
    category: 'education',
    ministryEn: 'Ministry of Social Justice & Empowerment / Tribal Affairs',
    ministryHi: 'सामाजिक न्याय एवं अधिकारिता मंत्रालय, भारत सरकार',
    level: 'Central & State Government',
    state: 'All India',
    targetBeneficiaries: ['SC / ST / OBC Students', 'Post-Matric (Class 11 to Post Graduation)'],
    targetBeneficiariesHi: ['अनुसूचित जाति/जनजाति/ओबीसी विद्यार्थी', '11वीं, 12वीं, कॉलेज एवं उच्च शिक्षा छात्र'],
    shortDescEn: 'Provides complete non-refundable course fee reimbursement and monthly maintenance allowance to enable underprivileged students to pursue higher education.',
    shortDescHi: 'कक्षा 11वीं, 12वीं, आईटीआई, डिप्लोमा, ग्रेजुएशन और पीजी के वंचित वर्ग के छात्रों को कॉलेज की पूरी फीस प्रतिपूर्ति और मासिक रखरखाव भत्ता।',
    benefitSummaryEn: '100% tuition fee reimbursement + up to ₹13,500 / year maintenance allowance',
    benefitSummaryHi: 'कॉलेज की 100% फीस प्रतिपूर्ति + ₹13,500 तक वार्षिक रखरखाव भत्ता',
    popularityStars: 4,
    verifiedDate: 'AY 2024-25 Portal Active',
    badgeColor: 'border-blue-600 text-blue-700 bg-blue-50',
    bannerImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
    overview: {
      aboutEn: 'The Post Matric Scholarship Scheme provides financial assistance to students belonging to Scheduled Castes, Scheduled Tribes, and Other Backward Classes studying at post-matriculation or post-secondary stages to enable them to complete their education.',
      aboutHi: 'उत्तर मैट्रिक छात्रवृत्ति योजना वंचित वर्ग के मेधावी छात्र-छात्राओं को उच्च शिक्षा पूरी करने हेतु आर्थिक संबल प्रदान करती है। केंद्र और राज्य सरकार मिलकर कॉलेज की ट्यूशन फीस सीधे कॉलेज/छात्र के खाते में भेजती है।',
      keyBenefits: [
        { en: 'Full reimbursement of compulsory non-refundable fees charged by recognized institution', hi: 'मान्यता प्राप्त संस्थान द्वारा ली जाने वाली अनिवार्य फीस की शत-प्रतिशत प्रतिपूर्ति' },
        { en: 'Monthly maintenance allowance up to ₹13,500 per annum based on degree course', hi: 'कोर्स के आधार पर प्रतिवर्ष ₹13,500 तक का मासिक रखरखाव भत्ता' },
        { en: 'Special allowances for students with disabilities and book grants for professional courses', hi: 'दिव्यांग छात्रों को विशेष भत्ता एवं इंजीनियरिंग/मेडिकल छात्रों को पुस्तक अनुदान' },
        { en: 'Direct benefit transfer directly to student’s Aadhaar-seeded bank account', hi: 'बिना किसी देरी के छात्र के आधार-सीडेड बैंक खाते में सीधा भुगतान' }
      ],
      implementingAgency: 'National Scholarship Portal (NSP) & State Welfare Departments',
      launchYear: 2011
    },
    eligibilityRules: {
      minAge: 15,
      maxAge: 35,
      categories: ['SC', 'ST', 'OBC'],
      studentStatusRequired: true,
      incomeLimit: 250000,
      summaryEn: 'Student must belong to SC, ST or OBC category, passed Class 10, enrolled in recognized post-matric course, with annual parental income not exceeding ₹2.5 Lakh.',
      summaryHi: 'छात्र एससी, एसटी या ओबीसी वर्ग का हो, 10वीं पास कर मान्यता प्राप्त कॉलेज में अध्ययनरत हो, और माता-पिता की वार्षिक आय ₹2.5 लाख से कम हो।',
      exclusionsEn: [
        'Family income exceeding ₹2.50 Lakh per annum',
        'Student receiving scholarship under any other Central or State government scheme simultaneously'
      ],
      exclusionsHi: [
        'परिवार की वार्षिक आय ₹2.5 लाख से अधिक होना',
        'एक ही समय में किसी अन्य सरकारी छात्रवृत्ति का लाभ ले रहे छात्र'
      ]
    },
    documents: [
      { id: 'caste_cert', nameEn: 'Valid Caste Certificate', nameHi: 'डिजिटल जाति प्रमाण पत्र', required: true, descEn: 'Issued by competent revenue authority (SDM/Tehsildar)', descHi: 'सक्षम अधिकारी (तहसीलदार) द्वारा जारी डिजिटल जाति प्रमाण पत्र' },
      { id: 'income_cert', nameEn: 'Current Family Income Certificate', nameHi: 'पारिवारिक आय प्रमाण पत्र', required: true, descEn: 'Must be current financial year certificate showing annual income below ₹2.5 Lakh', descHi: 'चालू वित्तीय वर्ष का सक्षम अधिकारी द्वारा जारी आय प्रमाण पत्र' },
      { id: 'marksheet', nameEn: 'Previous Class Marksheet', nameHi: 'पिछली कक्षा की अंकतालिका', required: true, descEn: 'Class 10th marksheet or previous semester marksheet', descHi: '10वीं या पिछले वर्ष/सेमेस्टर की अंकतालिका' },
      { id: 'fee_receipt', nameEn: 'Current Year College Fee Receipt', nameHi: 'कॉलेज फीस रसीद व बोनाफाइड प्रमाण पत्र', required: true, descEn: 'Signed by College Principal/Institute Nodal Officer', descHi: 'वर्तमान कक्षा में दाखिले और फीस जमा होने की रसीद' }
    ],
    applicationProcess: {
      mode: 'Online on National Scholarship Portal (scholarships.gov.in) or State Scholarship Portal',
      modeHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल (scholarships.gov.in) पर ऑनलाइन',
      steps: [
        { step: 1, titleEn: 'One Time Registration (OTR)', titleHi: 'वन टाइम रजिस्ट्रेशन (OTR)', descEn: 'Register on scholarships.gov.in using Aadhaar/Aadhaar Enrollment ID and facial verification.', descHi: 'एनएसपी पोर्टल पर आधार से वन टाइम रजिस्ट्रेशन (OTR) पूरा करें।' },
        { step: 2, titleEn: 'Fill Scholarship Application', titleHi: 'छात्रवृत्ति फॉर्म भरें', descEn: 'Select Post-Matric scheme, enter college roll number, course details, upload caste and income certificates.', descHi: 'उत्तर मैट्रिक योजना चुनें, कॉलेज विवरण भरें और जाति-आय प्रमाण पत्र अपलोड करें।' },
        { step: 3, titleEn: 'Institute & District Verification', titleHi: 'संस्थान व जिला सत्यापन', descEn: 'College Nodal Officer verifies enrollment online, followed by District Welfare Officer approval.', descHi: 'कॉलेज नोडल अधिकारी और जिला कल्याण अधिकारी द्वारा सत्यापन के बाद राशि बैंक खाते में आती है।' }
      ],
      officialPortalUrl: 'https://scholarships.gov.in',
      helpline: '0120-6619540 (NSP Helpdesk)'
    }
  },
  {
    id: 'pm-svanidhi',
    code: 'PM-SVANIDHI',
    nameEn: 'PM Street Vendor\'s AtmaNirbhar Nidhi',
    nameHi: 'पीएम स्वनिधि योजना (स्ट्रीट वेंडर)',
    category: 'business',
    ministryEn: 'Ministry of Housing and Urban Affairs',
    ministryHi: 'आवासन और शहरी कार्य मंत्रालय, भारत सरकार',
    level: 'Central Government',
    state: 'All India',
    targetBeneficiaries: ['Street Vendors', 'Hawkers', 'Thela / Rehri Owners', 'Cobblers', 'Fruit & Veg Sellers'],
    targetBeneficiariesHi: ['रेहड़ी-पटरी विक्रेता', 'फेरीवाले', 'ठेला चालक', 'सब्जी-फल विक्रेता', 'मोची'],
    shortDescEn: 'Micro-credit scheme providing working capital loans up to ₹10,000 (1st tranche), ₹20,000 (2nd tranche), and ₹50,000 (3rd tranche) with 7% interest subsidy and cashback on digital transactions.',
    shortDescHi: 'रेहड़ी-पटरी वालों के लिए पहली बार में ₹10,000, दूसरी बार ₹20,000 और तीसरी बार ₹50,000 तक का सस्ता वर्किंग कैपिटल लोन, 7% ब्याज सब्सिडी व डिजिटल कैशबैक।',
    benefitSummaryEn: 'Up to ₹50,000 collateral-free working capital loan + 7% interest subsidy',
    benefitSummaryHi: '₹50,000 तक बिना गारंटी वर्किंग कैपिटल लोन + 7% ब्याज सब्सिडी + डिजिटल कैशबैक',
    popularityStars: 5,
    verifiedDate: 'November 2024',
    badgeColor: 'border-amber-600 text-amber-700 bg-amber-50',
    bannerImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
    overview: {
      aboutEn: 'PM SVANidhi is a special micro-credit facility for street vendors to resume their livelihood. It incentivizes digital transactions with monthly cashback up to ₹100 and rewards timely repayments with higher loan tranches.',
      aboutHi: 'पीएम स्वनिधि योजना स्ट्रीट वेंडर्स को अपना कारोबार चलाने के लिए आसान पूंजी देती है। समय पर कर्ज चुकाने पर 7% ब्याज छूट मिलती है और यूपीआई से लेन-देन करने पर हर महीने ₹100 तक का कैशबैक मिलता है।',
      keyBenefits: [
        { en: 'Initial working capital loan up to ₹10,000 with 1 year tenure', hi: '1 वर्ष की अवधि हेतु ₹10,000 का प्रारंभिक कार्यशील पूंजी ऋण' },
        { en: 'Enhanced limits of ₹20,000 and ₹50,000 upon timely repayment', hi: 'समय पर भुगतान करने पर ₹20,000 और फिर ₹50,000 का बड़ा ऋण' },
        { en: '7% interest subsidy credited directly to bank quarterly', hi: 'त्रैमासिक आधार पर 7% ब्याज अनुदान सीधे बैंक खाते में' },
        { en: 'Monthly digital cash-back incentive up to ₹100 for digital payments', hi: 'क्यूआर कोड से डिजिटल भुगतान स्वीकार करने पर हर माह ₹100 कैशबैक' }
      ],
      implementingAgency: 'Small Industries Development Bank of India (SIDBI) & Urban Local Bodies',
      launchYear: 2020
    },
    eligibilityRules: {
      minAge: 18,
      maxAge: 75,
      occupations: ['Street Vendor', 'Hawker', 'Daily wage', 'Shopkeeper'],
      urbanLocalBodyVendingCertificate: true,
      summaryEn: 'Street vendors vending in urban areas possessing Certificate of Vending / ID card issued by Urban Local Bodies or recommendation letter from ULB/Town Vending Committee.',
      summaryHi: 'शहरी क्षेत्र में रेहड़ी-पटरी लगाने वाले विक्रेता जिनके पास नगर पालिका/नगर निगम का वेंडिंग प्रमाण पत्र या अनुशंसा पत्र (LOR) हो।',
      exclusionsEn: [
        'Non-vending individuals or those with commercial shops in designated malls',
        'Prior active non-performing asset (NPA) bank defaults'
      ],
      exclusionsHi: [
        'पक्की दुकानों या मॉल में काम करने वाले व्यवसायी',
        'बैंक के पुराने डिफॉल्टर'
      ]
    },
    documents: [
      { id: 'aadhaar', nameEn: 'Aadhaar Card', nameHi: 'आधार कार्ड', required: true, descEn: 'Mandatory identity and biometric proof', descHi: 'पहचान और बायोमेट्रिक हेतु अनिवार्य' },
      { id: 'vending_cert', nameEn: 'Vending ID Card / Letter of Recommendation (LoR)', nameHi: 'वेंडिंग पहचान पत्र / अनुशंसा पत्र (LoR)', required: true, descEn: 'Issued by Nagar Nigam / Nagar Palika TVC', descHi: 'नगर निगम या टाउन वेंडिंग कमेटी द्वारा जारी पहचान पत्र' },
      { id: 'bank_account', nameEn: 'Bank Account Passbook', nameHi: 'बैंक खाता विवरण', required: true, descEn: 'Aadhaar-linked active savings account', descHi: 'लोन वितरण हेतु आधार लिंक बैंक खाता' }
    ],
    applicationProcess: {
      mode: 'Online at pmsvanidhi.mohua.gov.in or through Urban Local Body / CSC',
      modeHi: 'पोर्टल pmsvanidhi.mohua.gov.in पर ऑनलाइन या नगर निगम / सीएससी से',
      steps: [
        { step: 1, titleEn: 'Check Vendor Survey Status', titleHi: 'वेंडर सर्वे सूची में नाम देखें', descEn: 'Search your mobile or name in the ULB street vendor survey list.', descHi: 'नगर निगम के वेंडर सर्वे में अपना नाम या मोबाइल नंबर चेक करें।' },
        { step: 2, titleEn: 'Apply Online via CSC or Portal', titleHi: 'ऑनलाइन आवेदन करें', descEn: 'Enter Aadhaar, select preferred lending institution (Bank or Microfinance), and submit application.', descHi: 'आधार नंबर से लॉगिन कर पसंदीदा बैंक चुनें और आवेदन जमा करें।' },
        { step: 3, titleEn: 'Bank Verification & Disbursal', titleHi: 'बैंक स्वीकृति व लोन ट्रांसफर', descEn: 'Lending bank approves the loan digitally and disburses ₹10,000 into vendor bank account.', descHi: 'बैंक द्वारा डिजिटल सत्यापन के उपरांत लोन राशि सीधे खाते में भेज दी जाती है।' }
      ],
      officialPortalUrl: 'https://pmsvanidhi.mohua.gov.in',
      helpline: '1800-11-1979 (PM SVANidhi Toll-Free)'
    }
  },
  {
    id: 'pm-surya-ghar',
    code: 'SURYA-GHAR',
    nameEn: 'PM Surya Ghar: Muft Bijli Yojana',
    nameHi: 'पीएम सूर्य घर: मुफ्त बिजली योजना',
    category: 'housing',
    ministryEn: 'Ministry of New and Renewable Energy',
    ministryHi: 'नवीन एवं नवीकरणीय ऊर्जा मंत्रालय, भारत सरकार',
    level: 'Central Government',
    state: 'All India',
    targetBeneficiaries: ['Residential Households', 'Individual Homeowners'],
    targetBeneficiariesHi: ['घरेलू उपभोक्ता', 'व्यक्तिगत छत वाले मकान मालिक'],
    shortDescEn: 'Provides direct subsidy up to ₹78,000 for installing rooftop solar systems, enabling households to get up to 300 units of free electricity every month and earn from surplus power export.',
    shortDescHi: 'छत पर सोलर पैनल लगाने हेतु सरकार द्वारा ₹78,000 तक की सीधी बैंक सब्सिडी। हर महीने 300 यूनिट तक मुफ्त बिजली और अतिरिक्त बिजली ग्रिड को बेचकर कमाई।',
    benefitSummaryEn: 'Up to ₹78,000 direct subsidy + up to 300 units free electricity monthly',
    benefitSummaryHi: '₹78,000 तक सीधी बैंक सब्सिडी + 300 यूनिट तक मुफ्त बिजली प्रतिमाह',
    popularityStars: 5,
    verifiedDate: 'November 2024',
    badgeColor: 'border-yellow-500 text-yellow-700 bg-yellow-50',
    bannerImage: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
    overview: {
      aboutEn: 'PM Surya Ghar: Muft Bijli Yojana is a flagship initiative launched by the Government of India aiming to provide free electricity to 1 crore households across India through rooftop solar installations.',
      aboutHi: 'पीएम सूर्य घर योजना के तहत देश के 1 करोड़ घरों की छतों पर सोलर सिस्टम लगाए जा रहे हैं। 1 किलोवाट सिस्टम पर ₹30,000, 2 किलोवाट पर ₹60,000 और 3 किलोवाट या अधिक पर ₹78,000 की सीधी केंद्रीय वित्तीय सहायता (सब्सिडी) दी जाती है।',
      keyBenefits: [
        { en: 'Direct subsidy: ₹30,000 for 1kW, ₹60,000 for 2kW, ₹78,000 for 3kW and above', hi: 'सीधी सब्सिडी: 1kW पर ₹30,000, 2kW पर ₹60,000 तथा 3kW या अधिक पर ₹78,000' },
        { en: 'Saves ₹15,000 to ₹30,000 annually on electricity bills for an average family', hi: 'सालाना ₹15,000 से ₹30,000 तक बिजली बिल की बचत' },
        { en: 'Collateral-free low interest bank loans at ~7% for balance system cost', hi: 'शेष लागत हेतु बैंकों से लगभग 7% ब्याज पर बिना गारंटी आसान लोन' },
        { en: 'Net metering enables selling excess electricity back to DISCOM', hi: 'नेट मीटरिंग के जरिए अतिरिक्त उत्पादित बिजली पावर ग्रिड को बेचकर आय' }
      ],
      implementingAgency: 'Ministry of New & Renewable Energy & State DISCOMs',
      launchYear: 2024
    },
    eligibilityRules: {
      minAge: 18,
      maxAge: 100,
      occupations: ['Any'],
      residentialElectricityConnection: true,
      summaryEn: 'Any Indian citizen who owns a house with a suitable roof and holds an active residential electricity connection with their local power DISCOM.',
      summaryHi: 'कोई भी भारतीय नागरिक जिसके पास अपना पक्का मकान/छत हो और उसके नाम पर सक्रिय घरेलू बिजली कनेक्शन हो।',
      exclusionsEn: [
        'Commercial or industrial electricity connections (applicable only to residential meters)',
        'Rented premises without explicit written NOC from property owner'
      ],
      exclusionsHi: [
        'व्यावसायिक या औद्योगिक बिजली मीटर',
        'किराए के मकान जहां मकान मालिक की एनओसी न हो'
      ]
    },
    documents: [
      { id: 'electricity_bill', nameEn: 'Latest Electricity Bill (Last 6 months)', nameHi: 'नवीनतम बिजली बिल (उपभोक्ता संख्या सहित)', required: true, descEn: 'Must show active consumer account number and connected load', descHi: 'जिसमें मीटर नंबर व कनेक्शन लोड दर्ज हो' },
      { id: 'aadhaar', nameEn: 'Aadhaar Card of Electricity Consumer', nameHi: 'बिजली उपभोक्ता का आधार कार्ड', required: true, descEn: 'Name should match with the electricity bill connection', descHi: 'बिजली बिल में दर्ज नाम के अनुरूप आधार' },
      { id: 'roof_photo', nameEn: 'Rooftop Photo & Space Declaration', nameHi: 'छत का फोटो', required: true, descEn: 'Showing shadow-free roof area suitable for solar panels', descHi: 'छाया-मुक्त छत का फोटो' },
      { id: 'bank_passbook', nameEn: 'Bank Passbook / Cancelled Cheque', nameHi: 'बैंक पासबुक / रद्द चेक', required: true, descEn: 'Account where central subsidy will be deposited directly', descHi: 'सब्सिडी राशि सीधे प्राप्त करने हेतु बैंक खाता' }
    ],
    applicationProcess: {
      mode: 'Online on National Portal pmsuryaghar.gov.in',
      modeHi: 'राष्ट्रीय पोर्टल pmsuryaghar.gov.in पर ऑनलाइन',
      steps: [
        { step: 1, titleEn: 'Register on National Portal', titleHi: 'पोर्टल पर रजिस्ट्रेशन करें', descEn: 'Visit pmsuryaghar.gov.in, select State and Electricity DISCOM, enter Consumer Number.', descHi: 'पोर्टल पर राज्य, बिजली कंपनी और कंज्यूमर नंबर दर्ज करके रजिस्टर करें।' },
        { step: 2, titleEn: 'Apply for Rooftop Solar & Choose Vendor', titleHi: 'वेंडर चुनें व सिस्टम लगाएं', descEn: 'Submit application. Once feasibility is approved by DISCOM, install plant through registered vendor.', descHi: 'डिस्कॉम से फिजिबिलिटी अप्रूवल के बाद अधिकृत वेंडर से सोलर सिस्टम लगवाएं।' },
        { step: 3, titleEn: 'Net Meter Inspection & Subsidy Release', titleHi: 'नेट मीटर व सब्सिडी भुगतान', descEn: 'DISCOM inspects plant, installs net meter, and central subsidy is credited directly to your bank within 30 days.', descHi: 'डिस्कॉम अधिकारी निरीक्षण कर नेट मीटर लगाते हैं और 30 दिन में सब्सिडी खाते में आ जाती है।' }
      ],
      officialPortalUrl: 'https://pmsuryaghar.gov.in',
      helpline: '15555 (National Renewable Energy Toll-Free)'
    }
  },
  {
    id: 'ladli-behna',
    code: 'LADLI-BEHNA-MP',
    nameEn: 'Mukhyamantri Ladli Behna Yojana (MP)',
    nameHi: 'मुख्यमंत्री लाड़ली बहना योजना (मध्य प्रदेश)',
    category: 'women-child',
    ministryEn: 'Department of Women & Child Development, Govt of Madhya Pradesh',
    ministryHi: 'महिला एवं बाल विकास विभाग, मध्य प्रदेश शासन',
    level: 'State Government',
    state: 'Madhya Pradesh',
    targetBeneficiaries: ['Married Women', 'Widows', 'Divorced & Abandoned Women aged 21-60'],
    targetBeneficiariesHi: ['विवाहित महिलाएं', 'विधवा', 'तलाकशुदा एवं परित्यक्ता महिलाएं (21-60 वर्ष)'],
    shortDescEn: 'State government initiative providing monthly financial assistance of ₹1,250 directly into the bank accounts of women to ensure self-reliance and health/nutrition security.',
    shortDescHi: 'मध्य प्रदेश की बहनों के आर्थिक स्वावलंबन और पोषण सुधार हेतु प्रति माह ₹1,250 की सीधी आर्थिक सहायता हर महीने की 10 तारीख को बैंक खाते में।',
    benefitSummaryEn: '₹1,250 / month (₹15,000 / year) direct benefit transfer',
    benefitSummaryHi: '₹1,250 प्रति माह (₹15,000 प्रति वर्ष) सीधा बैंक खाता हस्तांतरण',
    popularityStars: 5,
    verifiedDate: 'November 2024 (Monthly disbursement active)',
    badgeColor: 'border-rose-600 text-rose-700 bg-rose-50',
    bannerImage: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    overview: {
      aboutEn: 'Mukhyamantri Ladli Behna Yojana was launched by the Madhya Pradesh government to make women economically independent and enable them to take decisions for their health, nutrition and child care.',
      aboutHi: 'मुख्यमंत्री लाड़ली बहना योजना मध्य प्रदेश की महिलाओं के आर्थिक सशक्तिकरण की ऐतिहासिक पहल है। इसके तहत पात्र बहनों को प्रति माह ₹1,250 की राशि डीबीटी के माध्यम से सीधे उनके आधार लिंक बैंक खाते में भेजी जाती है।',
      keyBenefits: [
        { en: 'Direct deposit of ₹1,250 every month on the 10th directly into bank', hi: 'हर महीने की 10 तारीख को ₹1,250 की राशि सीधे बैंक खाते में ट्रांसफर' },
        { en: 'Total ₹15,000 per year guaranteed state financial support', hi: 'प्रतिवर्ष कुल ₹15,000 की निश्चित सरकारी सहायता' },
        { en: 'Free gas cylinder refilling at ₹450 under Ladli Behna gas subsidy convergence', hi: 'लाड़ली बहनों को ₹450 में गैस सिलेंडर रिफिल की अतिरिक्त सब्सिडी सुविधा' },
        { en: 'No application fee or complex documentation needed', hi: 'शून्य आवेदन शुल्क व अत्यंत सरल ई-केवाईसी प्रक्रिया' }
      ],
      implementingAgency: 'Women and Child Development Department, MP Govt',
      launchYear: 2023
    },
    eligibilityRules: {
      minAge: 21,
      maxAge: 60,
      gender: 'Female',
      state: 'Madhya Pradesh',
      maritalStatus: ['Married', 'Widow', 'Divorced', 'Abandoned'],
      incomeLimit: 250000,
      summaryEn: 'Permanent resident of Madhya Pradesh, married/widowed/divorced female aged between 21 and 60 years, with total family annual income below ₹2.5 Lakh.',
      summaryHi: 'मध्य प्रदेश की मूल निवासी, विवाहित/विधवा/तलाकशुदा महिला (21 से 60 वर्ष), परिवार की कुल वार्षिक आय ₹2.5 लाख से कम हो।',
      exclusionsEn: [
        'Family members paying income tax',
        'Family members holding regular government job or receiving monthly pension above ₹1,250',
        'Family holding more than 5 acres of agricultural land or four-wheeler (car/tractor)'
      ],
      exclusionsHi: [
        'परिवार का कोई सदस्य आयकर दाता हो',
        'परिवार का कोई सदस्य सरकारी सेवा में हो या ₹1,250 से अधिक मासिक पेंशन पा रहा हो',
        'परिवार के पास 5 एकड़ से अधिक कृषि भूमि या चौपहिया वाहन (कार/ट्रैक्टर) हो'
      ]
    },
    documents: [
      { id: 'samagra_id', nameEn: 'Samagra Family ID & Member ID', nameHi: 'समग्र परिवार आईडी एवं सदस्य आईडी', required: true, descEn: 'Must have active Samagra eKYC linked with Aadhaar', descHi: 'समग्र पोर्टल पर आधार ई-केवाईसी पूर्ण होना अनिवार्य' },
      { id: 'aadhaar', nameEn: 'Aadhaar Card', nameHi: 'आधार कार्ड', required: true, descEn: 'Must be linked with mobile number and bank account', descHi: 'मोबाइल व बैंक से लिंक आधार कार्ड' },
      { id: 'bank_dbt', nameEn: 'Aadhaar-seeded DBT-enabled Bank Account', nameHi: 'डीबीटी सक्रिय व्यक्तिगत बैंक खाता', required: true, descEn: 'Joint accounts NOT allowed, must be single account', descHi: 'महिला के स्वयं के नाम का आधार लिंक बैंक खाता' }
    ],
    applicationProcess: {
      mode: 'Through Special Gram Panchayat / Ward Camps in MP',
      modeHi: 'ग्राम पंचायत एवं शहरी वार्ड स्तर पर आयोजित विशेष शिविरों में',
      steps: [
        { step: 1, titleEn: 'Complete Samagra eKYC', titleHi: 'समग्र ई-केवाईसी कराएं', descEn: 'Ensure Samagra ID is mapped to Aadhaar via biometric or OTP at nearest MPOnline / CSC kiosk.', descHi: 'नजदीकी कियोस्क या सीएससी पर समग्र और आधार का मिलान (e-KYC) कराएं।' },
        { step: 2, titleEn: 'Camp Application Submission', titleHi: 'कैंप में फॉर्म जमा करें', descEn: 'Visit your Gram Panchayat or Ward camp with Samagra ID and Aadhaar. Camp staff submits application and takes live photo.', descHi: 'वार्ड या ग्राम पंचायत शिविर में समग्र आईडी लेकर जाएं, कर्मचारी मौके पर लाइव फोटो लेकर फॉर्म भरते हैं।' },
        { step: 3, titleEn: 'Receive Acknowledgement Slip', titleHi: 'पावती रसीद प्राप्त करें', descEn: 'Get printed acknowledgement slip with application number; verify monthly DBT on 10th of every month.', descHi: 'आवेदन की पावती रसीद प्राप्त करें और हर माह की 10 तारीख को खाते में ₹1,250 प्राप्त करें।' }
      ],
      officialPortalUrl: 'https://cmladlibahna.mp.gov.in',
      helpline: '0755-2700800 (CM Ladli Behna Helpline MP)'
    }
  }
];
