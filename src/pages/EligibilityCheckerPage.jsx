import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle, 
  XCircle, 
  HelpCircle, 
  ArrowRight, 
  RotateCcw, 
  ShieldCheck, 
  Building2, 
  Sparkles,
  FileCheck,
  Check,
  ChevronRight
} from 'lucide-react';
import { SCHEMES } from '../data/schemesData';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSchemes } from '../context/SavedSchemesContext';

export default function EligibilityCheckerPage() {
  const { lang, t, speakText } = useLanguage();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedSchemeId = searchParams.get('scheme');

  const { citizenProfile, updateProfile, saveEligibilityRecord } = useSavedSchemes();

  const [step, setStep] = useState(1); // 1: Personal, 2: Occupation & Income, 3: Assets & Conditions, 4: Results

  // Form State
  const [formData, setFormData] = useState({
    state: citizenProfile.state || 'Uttar Pradesh',
    district: citizenProfile.district || 'Varanasi',
    age: citizenProfile.age || 45,
    gender: citizenProfile.gender || 'Male',
    category: citizenProfile.category || 'OBC', // General, OBC, SC, ST
    occupation: citizenProfile.occupation || 'Farmer', // Farmer, Laborer, Artisan, Shopkeeper, Student, Unemployed, Other
    annualIncome: citizenProfile.annualIncome || '120000', // in Rupees
    hasCultivableLand: citizenProfile.hasLand ?? true,
    hasPuccaHouse: citizenProfile.hasPuccaHouse ?? false,
    paysIncomeTax: false,
    hasGovtJobInFamily: false,
    hasMotorizedVehicle: false,
    targetSchemeId: preselectedSchemeId || 'all'
  });

  const [results, setResults] = useState(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculateEligibility = () => {
    const ageNum = parseInt(formData.age, 10) || 30;
    const incomeNum = parseInt(formData.annualIncome, 10) || 100000;

    const green = [];
    const yellow = [];
    const red = [];

    // Evaluate each scheme against structured rules
    SCHEMES.forEach(scheme => {
      const rules = scheme.eligibilityRules;
      let status = 'green';
      let reasonEn = '';
      let reasonHi = '';

      // 1. Check Age
      if (rules.minAge !== undefined && ageNum < rules.minAge) {
        status = 'red';
        reasonEn = `Minimum age required is ${rules.minAge} years (Your age: ${ageNum}).`;
        reasonHi = `न्यूनतम आवश्यक आयु ${rules.minAge} वर्ष है (आपकी आयु: ${ageNum} वर्ष)।`;
      } else if (rules.maxAge !== undefined && ageNum > rules.maxAge) {
        status = 'red';
        reasonEn = `Maximum age limit is ${rules.maxAge} years (Your age: ${ageNum}).`;
        reasonHi = `अधिकतम आयु सीमा ${rules.maxAge} वर्ष है (आपकी आयु: ${ageNum} वर्ष)।`;
      }

      // 2. Check Gender
      if (status !== 'red' && rules.gender && rules.gender !== formData.gender) {
        status = 'red';
        reasonEn = `This scheme is exclusively reserved for ${rules.gender} beneficiaries.`;
        reasonHi = `यह योजना केवल ${rules.gender === 'Female' ? 'महिला' : 'पुरुष'} लाभार्थियों हेतु है।`;
      }

      // 3. Check State
      if (status !== 'red' && rules.state && rules.state !== formData.state && formData.state !== 'All India') {
        status = 'red';
        reasonEn = `Available only for permanent residents of ${rules.state}.`;
        reasonHi = `यह योजना केवल ${rules.state} के मूल निवासियों के लिए है।`;
      }

      // 4. Check Income Tax Payer Exclusions
      if (status !== 'red' && rules.incomeTaxPayerAllowed === false && formData.paysIncomeTax) {
        status = 'red';
        reasonEn = 'Income tax payers are not eligible under statutory exclusion guidelines.';
        reasonHi = 'आयकर दाताओं को इस योजना के नियमों के अनुसार अपात्र घोषित किया गया है।';
      }

      // 5. Check Scheme Specific Rules
      if (status !== 'red') {
        // PM-KISAN
        if (scheme.id === 'pm-kisan') {
          if (!formData.hasCultivableLand) {
            status = 'red';
            reasonEn = 'Requires cultivable agricultural land registered in the applicant’s name.';
            reasonHi = 'आवेदक के नाम पर कृषि योग्य भूमि का खतौनी में दर्ज होना आवश्यक है।';
          } else if (formData.hasGovtJobInFamily) {
            status = 'red';
            reasonEn = 'Government employees (except multi-tasking staff) are excluded.';
            reasonHi = 'सरकारी कर्मचारी परिवार इस योजना में पात्र नहीं हैं।';
          } else {
            status = 'green';
            reasonEn = 'Meets landholding and age criteria. Ensure Aadhaar is linked to bank account.';
            reasonHi = 'भूमि स्वामित्व एवं आयु की शर्तें पूरी होती हैं। ई-केवाईसी अवश्य पूर्ण रखें।';
          }
        }
        // AYUSHMAN BHARAT
        else if (scheme.id === 'ayushman-bharat') {
          if (ageNum >= 70) {
            status = 'green';
            reasonEn = 'Eligible for Ayushman Vaya Vandana Card (Free ₹5 Lakh cover for all senior citizens 70+).';
            reasonHi = '70 वर्ष से ऊपर के सभी नागरिकों हेतु आयुष्मान वय वंदना कार्ड के तहत शत-प्रतिशत पात्र।';
          } else if (incomeNum > 250000 || formData.paysIncomeTax) {
            status = 'yellow';
            reasonEn = 'Requires verification in SECC 2011 deprivation list or active NFSA Ration Card.';
            reasonHi = 'राशन कार्ड (NFSA) या एसईसीसी सूची में नाम की पुष्टि आवश्यक है।';
          } else {
            status = 'green';
            reasonEn = 'Appears eligible based on income and family criteria.';
            reasonHi = 'पारिवारिक आय व सामाजिक स्थिति के आधार पर संभावित पात्र।';
          }
        }
        // ATAL PENSION YOJANA
        else if (scheme.id === 'atal-pension-yojana') {
          if (ageNum >= 18 && ageNum <= 40 && !formData.paysIncomeTax) {
            status = 'green';
            reasonEn = 'Eligible! Monthly pension between ₹1,000 to ₹5,000 will be guaranteed after age 60.';
            reasonHi = 'पात्र हैं! 60 वर्ष के बाद ₹1,000 से ₹5,000 मासिक पेंशन की सरकारी गारंटी।';
          } else if (formData.paysIncomeTax) {
            status = 'red';
            reasonEn = 'Income tax payers cannot enroll under APY rules since Oct 2022.';
            reasonHi = 'अक्टूबर 2022 से आयकर दाता एपीवाई में शामिल नहीं हो सकते।';
          }
        }
        // PM AWAS YOJANA GRAMIN
        else if (scheme.id === 'pm-awas-yojana-gramin') {
          if (formData.hasPuccaHouse) {
            status = 'red';
            reasonEn = 'Households already possessing a pucca house are not eligible for PMAY-G grant.';
            reasonHi = 'जिन परिवारों के पास पहले से पक्का मकान है, वे ग्रामीण आवास अनुदान के पात्र नहीं हैं।';
          } else if (formData.hasMotorizedVehicle) {
            status = 'yellow';
            reasonEn = 'Ownership of motorized vehicle needs verification against Gram Sabha exclusion list.';
            reasonHi = 'दोपहिया/चौपहिया वाहन होने पर ग्राम सभा की अपात्रता जांच आवश्यक है।';
          } else {
            status = 'green';
            reasonEn = 'Eligible for ₹1.20 Lakh to ₹1.30 Lakh financial assistance for pucca house.';
            reasonHi = 'पक्का मकान निर्माण हेतु ₹1.20 लाख से ₹1.30 लाख अनुदान के संभावित पात्र।';
          }
        }
        // PM VISHWAKARMA
        else if (scheme.id === 'pm-vishwakarma') {
          if (formData.occupation === 'Artisan' || formData.occupation === 'Laborer') {
            status = 'green';
            reasonEn = 'Eligible for Vishwakarma ID, ₹500/day training stipend, ₹15,000 toolkit & 5% loan.';
            reasonHi = 'कारीगर प्रमाण पत्र, ₹500/दिन प्रशिक्षण, ₹15,000 टूलकिट वाउचर और 5% लोन हेतु पात्र।';
          } else {
            status = 'yellow';
            reasonEn = 'Must practice one of the 18 recognized traditional artisanal trades (Carpenter, Blacksmith, etc.).';
            reasonHi = '18 पारंपरिक दस्तकारी व्यवसायों (बढ़ई, लोहार, दर्जी, कुम्हार आदि) में से एक में काम होना जरूरी है।';
          }
        }
        // PM MUDRA YOJANA
        else if (scheme.id === 'pm-mudra-yojana') {
          if (formData.occupation === 'Shopkeeper' || formData.occupation === 'Artisan' || formData.occupation === 'Farmer') {
            status = 'green';
            reasonEn = 'Eligible for collateral-free business loan up to ₹10 Lakhs (Shishu/Kishore/Tarun).';
            reasonHi = 'बिना किसी गारंटी के ₹10 लाख तक के मुद्रा लोन (शिशु, किशोर, तरुण) हेतु पात्र।';
          } else {
            status = 'yellow';
            reasonEn = 'Requires a viable business or non-farm trade proposal.';
            reasonHi = 'गैर-कृषि व्यवसाय या व्यापार की योजना प्रस्तुत करना आवश्यक है।';
          }
        }
        // POST MATRIC SCHOLARSHIP
        else if (scheme.id === 'post-matric-scholarship') {
          if (formData.occupation === 'Student' && (formData.category === 'SC' || formData.category === 'ST' || formData.category === 'OBC') && incomeNum <= 250000) {
            status = 'green';
            reasonEn = 'Eligible for 100% course tuition reimbursement and monthly maintenance allowance.';
            reasonHi = 'कॉलेज की 100% फीस प्रतिपूर्ति और रखरखाव भत्ते हेतु पूर्णतः पात्र।';
          } else if (formData.occupation !== 'Student') {
            status = 'red';
            reasonEn = 'Only enrolled students pursuing post-matric courses are eligible.';
            reasonHi = 'केवल 10वीं के बाद उच्च शिक्षा में नामांकित विद्यार्थी ही पात्र हैं।';
          } else {
            status = 'yellow';
            reasonEn = 'Requires valid parental income certificate below ₹2.5 Lakh.';
            reasonHi = '₹2.5 लाख से कम आय का डिजिटल प्रमाण पत्र आवश्यक है।';
          }
        }
        // Default classification
        else {
          if (status === 'green' && !reasonEn) {
            reasonEn = 'Basic criteria met. Official verification of supporting documents required.';
            reasonHi = 'बुनियादी शर्तें पूरी होती हैं। आधिकारिक सत्यापन आवश्यक है।';
          }
        }
      }

      const item = {
        scheme,
        status,
        reasonEn,
        reasonHi
      };

      if (status === 'green') green.push(item);
      else if (status === 'yellow') yellow.push(item);
      else red.push(item);
    });

    const evaluatedResults = { green, yellow, red };
    setResults(evaluatedResults);
    setStep(4);

    // Save record to persistent context
    saveEligibilityRecord({
      profile: formData,
      summary: {
        greenCount: green.length,
        yellowCount: yellow.length,
        redCount: red.length
      }
    });

    // Update profile
    updateProfile({
      state: formData.state,
      district: formData.district,
      age: formData.age,
      gender: formData.gender,
      category: formData.category,
      occupation: formData.occupation,
      annualIncome: formData.annualIncome,
      hasLand: formData.hasCultivableLand
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-24 md:pb-12">
      {/* Top Header Bar */}
      <div className="bg-[#F5B91B] border-b-2 border-yellow-500 text-[#172554] px-4 py-3 sm:py-4 sticky top-0 z-30 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => {
                if (step > 1 && step < 4) setStep(step - 1);
                else navigate(-1);
              }}
              className="p-2 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-[#172554] transition-colors"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-black tracking-tight font-['Poppins']">
                {lang === 'hi' ? 'पात्रता कैलकुलेटर (Eligibility Checker)' : 'Eligibility Checker'}
              </h1>
              <p className="text-xs font-semibold text-blue-950">
                {lang === 'hi' ? '3 सरल चरणों में अपनी सरकारी पात्रता जानें' : 'Check your scheme eligibility in 3 easy steps'}
              </p>
            </div>
          </div>

          {step === 4 && (
            <button
              onClick={() => setStep(1)}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-[#172554] text-white text-xs font-bold shadow-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'पुनः जांचें' : 'Restart'}</span>
            </button>
          )}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-6 space-y-6">
        {/* Step Progress Bar (when in wizard steps 1-3) */}
        {step < 4 && (
          <div className="bg-white rounded-2xl border-2 border-gray-200 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2 text-xs font-bold text-gray-500">
              <span className={step >= 1 ? 'text-[#172554]' : ''}>
                1. {lang === 'hi' ? 'व्यक्तिगत विवरण' : 'Personal Details'}
              </span>
              <span className={step >= 2 ? 'text-[#172554]' : ''}>
                2. {lang === 'hi' ? 'व्यवसाय व आय' : 'Occupation & Income'}
              </span>
              <span className={step >= 3 ? 'text-[#172554]' : ''}>
                3. {lang === 'hi' ? 'शर्तें व संपत्ति' : 'Conditions & Assets'}
              </span>
            </div>
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#172554] transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* STEP 1: Personal Details */}
        {step === 1 && (
          <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 sm:p-7 shadow-sm space-y-5">
            <div>
              <h2 className="text-base sm:text-xl font-extrabold text-[#172554] font-['Poppins']">
                {lang === 'hi' ? 'चरण 1: अपने बारे में बताएं' : 'Step 1: Tell us about yourself'}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                {lang === 'hi' ? 'सटीक परिणाम हेतु सही जानकारी भरें' : 'Answer a few simple questions to filter schemes'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* State */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">
                  {lang === 'hi' ? 'राज्य (State) *' : 'State *'}
                </label>
                <select
                  value={formData.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-3 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#F5B91B]"
                >
                  <option value="Uttar Pradesh">Uttar Pradesh (उत्तर प्रदेश)</option>
                  <option value="Madhya Pradesh">Madhya Pradesh (मध्य प्रदेश)</option>
                  <option value="Bihar">Bihar (बिहार)</option>
                  <option value="Rajasthan">Rajasthan (राजस्थान)</option>
                  <option value="Maharashtra">Maharashtra (महाराष्ट्र)</option>
                  <option value="All India">Other State (अन्य राज्य)</option>
                </select>
              </div>

              {/* District */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">
                  {lang === 'hi' ? 'जिला (District)' : 'District'}
                </label>
                <input
                  type="text"
                  value={formData.district}
                  onChange={(e) => handleInputChange('district', e.target.value)}
                  placeholder={lang === 'hi' ? 'उदा. वाराणसी, इंदौर, पटना' : 'e.g. Varanasi, Indore'}
                  className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-3 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#F5B91B]"
                />
              </div>

              {/* Age */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">
                  {lang === 'hi' ? 'आयु (Age in years) *' : 'Age in years *'}
                </label>
                <input
                  type="number"
                  min="1"
                  max="120"
                  value={formData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                  className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-3 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#F5B91B]"
                />
              </div>

              {/* Gender */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">
                  {lang === 'hi' ? 'लिंग (Gender) *' : 'Gender *'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Male', 'Female'].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleInputChange('gender', g)}
                      className={`p-3 rounded-xl text-xs font-bold border-2 transition-all ${
                        formData.gender === g
                          ? 'bg-[#172554] text-white border-[#172554]'
                          : 'bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {g === 'Male' ? (lang === 'hi' ? 'पुरुष (Male)' : 'Male') : (lang === 'hi' ? 'महिला (Female)' : 'Female')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Social Category */}
              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-gray-700 block mb-1.5">
                  {lang === 'hi' ? 'सामाजिक वर्ग (Social Category) *' : 'Social Category *'}
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['General', 'OBC', 'SC', 'ST'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleInputChange('category', cat)}
                      className={`p-2.5 rounded-xl text-xs font-bold border-2 transition-all ${
                        formData.category === cat
                          ? 'bg-[#172554] text-white border-[#172554]'
                          : 'bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="w-full sm:w-auto px-6 py-3 bg-[#172554] hover:bg-blue-900 text-white rounded-2xl text-sm font-bold flex items-center justify-center space-x-2 shadow-sm"
              >
                <span>{lang === 'hi' ? 'आगे बढ़ें (Next)' : 'Next Step'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Occupation & Income */}
        {step === 2 && (
          <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 sm:p-7 shadow-sm space-y-5">
            <div>
              <h2 className="text-base sm:text-xl font-extrabold text-[#172554] font-['Poppins']">
                {lang === 'hi' ? 'चरण 2: आजीविका और आय' : 'Step 2: Occupation & Annual Income'}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                {lang === 'hi' ? 'आपका मुख्य कार्य क्या है?' : 'What is your primary livelihood source?'}
              </p>
            </div>

            {/* Occupation Selector Radio Cards */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-2">
                {lang === 'hi' ? 'मुख्य व्यवसाय / कार्य चुनें *' : 'Select Primary Occupation *'}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'Farmer', labelEn: 'Farmer / Kisaan', labelHi: 'किसान / खेती' },
                  { id: 'Laborer', labelEn: 'Daily Wage Laborer', labelHi: 'मजदूर / श्रमिक' },
                  { id: 'Artisan', labelEn: 'Artisan / Vishwakarma', labelHi: 'कारीगर / दस्तकार' },
                  { id: 'Shopkeeper', labelEn: 'Shopkeeper / Vendor', labelHi: 'दुकानदार / रेहड़ी' },
                  { id: 'Student', labelEn: 'Student / College', labelHi: 'विद्यार्थी / छात्र' },
                  { id: 'Unemployed', labelEn: 'Unemployed / Other', labelHi: 'अन्य / बेरोजगार' }
                ].map((occ) => (
                  <button
                    key={occ.id}
                    type="button"
                    onClick={() => handleInputChange('occupation', occ.id)}
                    className={`p-3 rounded-2xl text-xs font-bold border-2 text-left transition-all ${
                      formData.occupation === occ.id
                        ? 'bg-yellow-100 text-[#172554] border-[#F5B91B] shadow-sm'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <span>{lang === 'hi' ? occ.labelHi : occ.labelEn}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Annual Household Income */}
            <div>
              <label className="text-xs font-bold text-gray-700 block mb-1.5">
                {lang === 'hi' ? 'परिवार की कुल वार्षिक आय (Annual Family Income in ₹) *' : 'Annual Family Income (in ₹) *'}
              </label>
              <select
                value={formData.annualIncome}
                onChange={(e) => handleInputChange('annualIncome', e.target.value)}
                className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-3 text-sm font-semibold text-gray-900 focus:outline-none focus:border-[#F5B91B]"
              >
                <option value="60000">₹60,000 से कम (BPL / अंत्योदय)</option>
                <option value="120000">₹60,000 से ₹1,50,000 तक</option>
                <option value="250000">₹1,50,000 से ₹2,50,000 तक</option>
                <option value="500000">₹2,50,000 से अधिक</option>
              </select>
            </div>

            <div className="pt-4 flex items-center justify-between gap-3">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-2xl text-sm font-bold"
              >
                {lang === 'hi' ? 'पीछे' : 'Back'}
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-6 py-3 bg-[#172554] hover:bg-blue-900 text-white rounded-2xl text-sm font-bold flex items-center space-x-2"
              >
                <span>{lang === 'hi' ? 'आगे बढ़ें (Next)' : 'Next Step'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Assets & Conditions */}
        {step === 3 && (
          <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 sm:p-7 shadow-sm space-y-5">
            <div>
              <h2 className="text-base sm:text-xl font-extrabold text-[#172554] font-['Poppins']">
                {lang === 'hi' ? 'चरण 3: शर्तें व संपत्ति विवरण' : 'Step 3: Assets & Statutory Checks'}
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                {lang === 'hi' ? 'इन प्रश्नों से सरकारी अपवादों की जांच होगी' : 'Answer these yes/no questions for accurate verification'}
              </p>
            </div>

            <div className="space-y-3">
              {/* Land Ownership */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900">
                    {lang === 'hi' ? 'क्या आपके या परिवार के नाम कृषि भूमि है?' : 'Do you own cultivable agricultural land?'}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {lang === 'hi' ? 'पीएम-किसान एवं कृषि योजनाओं हेतु आवश्यक' : 'Needed for PM-KISAN & farmer schemes'}
                  </p>
                </div>
                <div className="flex items-center space-x-1.5 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => handleInputChange('hasCultivableLand', true)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      formData.hasCultivableLand ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-700'
                    }`}
                  >
                    {lang === 'hi' ? 'हाँ' : 'Yes'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleInputChange('hasCultivableLand', false)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      !formData.hasCultivableLand ? 'bg-red-600 text-white border-red-600' : 'bg-white text-gray-700'
                    }`}
                  >
                    {lang === 'hi' ? 'नहीं' : 'No'}
                  </button>
                </div>
              </div>

              {/* Pucca House */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900">
                    {lang === 'hi' ? 'क्या आपके पास पहले से पक्का मकान है?' : 'Do you already own a pucca house?'}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {lang === 'hi' ? 'पीएम आवास योजना हेतु जांच' : 'Needed for PM Awas Yojana evaluation'}
                  </p>
                </div>
                <div className="flex items-center space-x-1.5 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => handleInputChange('hasPuccaHouse', true)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      formData.hasPuccaHouse ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-700'
                    }`}
                  >
                    {lang === 'hi' ? 'हाँ' : 'Yes'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleInputChange('hasPuccaHouse', false)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      !formData.hasPuccaHouse ? 'bg-red-600 text-white border-red-600' : 'bg-white text-gray-700'
                    }`}
                  >
                    {lang === 'hi' ? 'नहीं' : 'No'}
                  </button>
                </div>
              </div>

              {/* Income Tax Payer */}
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900">
                    {lang === 'hi' ? 'क्या आप या परिवार का कोई सदस्य आयकर (Income Tax) भरता है?' : 'Are you or anyone in household an Income Tax payer?'}
                  </h4>
                  <p className="text-xs text-gray-500">
                    {lang === 'hi' ? 'अनेक कल्याणकारी योजनाओं में आयकर दाता अपात्र होते हैं' : 'Statutory exclusion under most social schemes'}
                  </p>
                </div>
                <div className="flex items-center space-x-1.5 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => handleInputChange('paysIncomeTax', true)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      formData.paysIncomeTax ? 'bg-red-600 text-white border-red-600' : 'bg-white text-gray-700'
                    }`}
                  >
                    {lang === 'hi' ? 'हाँ' : 'Yes'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleInputChange('paysIncomeTax', false)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                      !formData.paysIncomeTax ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-700'
                    }`}
                  >
                    {lang === 'hi' ? 'नहीं' : 'No'}
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between gap-3">
              <button
                onClick={() => setStep(2)}
                className="px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-2xl text-sm font-bold"
              >
                {lang === 'hi' ? 'पीछे' : 'Back'}
              </button>
              <button
                onClick={calculateEligibility}
                className="px-6 py-3.5 bg-[#F5B91B] hover:bg-yellow-400 text-[#172554] rounded-2xl text-sm font-black flex items-center space-x-2 shadow-md"
              >
                <Sparkles className="w-5 h-5 stroke-[2.5]" />
                <span>{lang === 'hi' ? 'पात्रता परिणाम देखें' : 'Calculate My Eligibility'}</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Three-Category Results Screen (GREEN, YELLOW, RED) as explicitly demanded in Section 6 */}
        {step === 4 && results && (
          <div className="space-y-6">
            {/* Summary Scorecard */}
            <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 sm:p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                    {lang === 'hi' ? 'जांच परिणाम' : 'Assessment Summary'}
                  </span>
                  <h2 className="text-lg sm:text-2xl font-black text-[#172554] font-['Poppins']">
                    {lang === 'hi' ? 'आपकी योजना पात्रता रिपोर्ट' : 'Your Eligibility Report'}
                  </h2>
                </div>

                <button
                  onClick={() => {
                    const text = lang === 'hi'
                      ? `आप ${results.green.length} योजनाओं के लिए संभावित पात्र हैं। ${results.yellow.length} योजनाओं में अतिरिक्त जानकारी चाहिए।`
                      : `You are potentially eligible for ${results.green.length} schemes. ${results.yellow.length} schemes require more information.`;
                    speakText(text);
                  }}
                  className="p-2.5 rounded-2xl bg-yellow-100 text-[#172554] hover:bg-yellow-200"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-700" />
                </button>
              </div>

              {/* 3 Metric Pills */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-center">
                  <span className="text-xl sm:text-3xl font-black text-emerald-800 block">
                    {results.green.length}
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold text-emerald-900 leading-tight block mt-0.5">
                    🟢 {t('status.eligible')}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-center">
                  <span className="text-xl sm:text-3xl font-black text-amber-800 block">
                    {results.yellow.length}
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold text-amber-900 leading-tight block mt-0.5">
                    🟡 {t('status.moreInfo')}
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-rose-50 border-2 border-rose-300 text-center">
                  <span className="text-xl sm:text-3xl font-black text-rose-800 block">
                    {results.red.length}
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold text-rose-900 leading-tight block mt-0.5">
                    🔴 {t('status.ineligible')}
                  </span>
                </div>
              </div>

              {/* Official Disclaimer (Mandatory) */}
              <div className="mt-4 p-3 bg-yellow-50 rounded-xl border border-yellow-200 text-[11px] text-gray-700 font-medium">
                ⚠️ <strong>{lang === 'hi' ? 'महत्वपूर्ण सूचना:' : 'Notice:'}</strong> {lang === 'hi' 
                  ? 'यह केवल नियमों के आधार पर संभावित आकलन है। सरकारी स्वीकृति संबंधित विभाग के सत्यापन पर निर्भर करती है।' 
                  : 'This is an algorithmic preliminary assessment. Final approval is solely granted by respective government nodal authorities.'}
              </div>
            </div>

            {/* Category 1: 🟢 GREEN - Potentially Eligible */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-3.5 h-3.5 rounded-full bg-emerald-500"></div>
                <h3 className="text-base sm:text-lg font-extrabold text-emerald-900 font-['Poppins']">
                  {lang === 'hi' ? 'संभावित पात्र योजनाएं (Potentially Eligible)' : 'Potentially Eligible Schemes'} ({results.green.length})
                </h3>
              </div>

              {results.green.length > 0 ? (
                <div className="space-y-3">
                  {results.green.map(({ scheme, reasonEn, reasonHi }) => (
                    <div
                      key={scheme.id}
                      className="bg-white rounded-3xl border-2 border-emerald-400 p-5 shadow-sm space-y-3 hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="bg-emerald-100 text-emerald-800 text-[11px] font-black px-2 py-0.5 rounded-full">
                              {scheme.code}
                            </span>
                            <span className="text-xs text-gray-500 font-medium">
                              {scheme.level}
                            </span>
                          </div>
                          <h4 className="text-base font-bold text-gray-900">
                            {lang === 'hi' ? scheme.nameHi : scheme.nameEn}
                          </h4>
                          <p className="text-xs font-bold text-emerald-700 mt-0.5">
                            {lang === 'hi' ? scheme.benefitSummaryHi : scheme.benefitSummaryEn}
                          </p>
                        </div>

                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold flex-shrink-0">
                          🟢 {lang === 'hi' ? 'पात्र' : 'Eligible'}
                        </span>
                      </div>

                      <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-950 font-medium">
                        <strong>{lang === 'hi' ? 'स्वीकृति का कारण: ' : 'Rationale: '}</strong>
                        {lang === 'hi' ? reasonHi : reasonEn}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                        <Link
                          to={`/checklist?scheme=${scheme.id}`}
                          className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center space-x-1"
                        >
                          <FileCheck className="w-3.5 h-3.5" />
                          <span>{lang === 'hi' ? 'कागजात चेकलिस्ट देखें' : 'View Checklist'}</span>
                        </Link>

                        <Link
                          to={`/scheme/${scheme.id}`}
                          className="px-4 py-2 bg-[#172554] hover:bg-blue-900 text-white rounded-xl text-xs font-bold flex items-center space-x-1"
                        >
                          <span>{lang === 'hi' ? 'आवेदन गाइड' : 'How to Apply'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-500 italic p-3 bg-white rounded-2xl">
                  {lang === 'hi' ? 'वर्तमान विवरण के अनुसार कोई प्रत्यक्ष पात्र योजना नहीं मिली।' : 'No directly eligible schemes found for this profile.'}
                </p>
              )}
            </div>

            {/* Category 2: 🟡 YELLOW - More Information Required */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-3.5 h-3.5 rounded-full bg-amber-500"></div>
                <h3 className="text-base sm:text-lg font-extrabold text-amber-900 font-['Poppins']">
                  {lang === 'hi' ? 'अतिरिक्त जानकारी चाहिए (More Information Required)' : 'More Information Required'} ({results.yellow.length})
                </h3>
              </div>

              {results.yellow.map(({ scheme, reasonEn, reasonHi }) => (
                <div
                  key={scheme.id}
                  className="bg-white rounded-3xl border-2 border-amber-300 p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="bg-amber-100 text-amber-800 text-[11px] font-black px-2 py-0.5 rounded-full">
                        {scheme.code}
                      </span>
                      <h4 className="text-base font-bold text-gray-900 mt-1">
                        {lang === 'hi' ? scheme.nameHi : scheme.nameEn}
                      </h4>
                    </div>

                    <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold flex-shrink-0">
                      🟡 {lang === 'hi' ? 'जांच आवश्यक' : 'Review Needed'}
                    </span>
                  </div>

                  <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-950 font-medium">
                    <strong>{lang === 'hi' ? 'क्या चाहिए: ' : 'Requirement: '}</strong>
                    {lang === 'hi' ? reasonHi : reasonEn}
                  </div>

                  <div className="flex items-center justify-end pt-1">
                    <Link
                      to={`/scheme/${scheme.id}`}
                      className="px-3.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold flex items-center space-x-1"
                    >
                      <span>{lang === 'hi' ? 'शर्तें पढ़ें' : 'Read Criteria'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Category 3: 🔴 RED - Appears Ineligible */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-3.5 h-3.5 rounded-full bg-rose-500"></div>
                <h3 className="text-base sm:text-lg font-extrabold text-rose-900 font-['Poppins']">
                  {lang === 'hi' ? 'शर्तें पूरी नहीं होतीं (Appears Ineligible)' : 'Appears Ineligible Based on Rules'} ({results.red.length})
                </h3>
              </div>

              {results.red.map(({ scheme, reasonEn, reasonHi }) => (
                <div
                  key={scheme.id}
                  className="bg-white rounded-3xl border border-gray-200 p-4 opacity-80 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="text-sm font-bold text-gray-700">
                      {lang === 'hi' ? scheme.nameHi : scheme.nameEn}
                    </h4>
                    <span className="text-[10px] bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full font-bold flex-shrink-0">
                      🔴 {lang === 'hi' ? 'अपात्र' : 'Ineligible'}
                    </span>
                  </div>

                  <p className="text-xs text-rose-800 bg-rose-50/60 p-2.5 rounded-xl border border-rose-150">
                    {lang === 'hi' ? reasonHi : reasonEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
