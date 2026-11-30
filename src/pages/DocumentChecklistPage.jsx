import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  FileCheck, 
  Check, 
  X, 
  AlertCircle, 
  Printer, 
  ExternalLink, 
  Share2, 
  HelpCircle,
  Building2,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { SCHEMES } from '../data/schemesData';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSchemes } from '../context/SavedSchemesContext';

export default function DocumentChecklistPage() {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const schemeParam = searchParams.get('scheme');

  const { documentChecklistState, updateDocumentStatus } = useSavedSchemes();

  const [selectedSchemeId, setSelectedSchemeId] = useState(schemeParam || 'pm-kisan');

  useEffect(() => {
    if (schemeParam) {
      setSelectedSchemeId(schemeParam);
    }
  }, [schemeParam]);

  const scheme = SCHEMES.find(s => s.id === selectedSchemeId) || SCHEMES[0];
  const schemeDocs = scheme.documents || [];

  const currentStatusMap = documentChecklistState[scheme.id] || {};

  // Calculate readiness
  const totalDocs = schemeDocs.length;
  const readyDocs = schemeDocs.filter(d => currentStatusMap[d.id] === 'available').length;
  const missingDocs = schemeDocs.filter(d => currentStatusMap[d.id] === 'missing').length;
  const progressPercent = totalDocs > 0 ? Math.round((readyDocs / totalDocs) * 100) : 0;

  const handleStatusChange = (docId, newStatus) => {
    updateDocumentStatus(scheme.id, docId, newStatus);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] pb-24 md:pb-12">
      {/* Top Header Bar */}
      <div className="bg-[#F5B91B] border-b-2 border-yellow-500 text-[#172554] px-4 py-3 sm:py-4 sticky top-0 z-30 shadow-sm no-print">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-[#172554] transition-colors"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-black tracking-tight font-['Poppins']">
                {lang === 'hi' ? 'दस्तावेज़ चेकलिस्ट (Document Checklist)' : 'Document Checklist'}
              </h1>
              <p className="text-xs font-semibold text-blue-950">
                {lang === 'hi' ? 'कागजात तैयार करें और आवेदन में रुकावट से बचें' : 'Verify paperwork readiness before applying'}
              </p>
            </div>
          </div>

          <button
            onClick={handlePrint}
            title={lang === 'hi' ? 'प्रिंट करें / Print' : 'Print Checklist'}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-[#172554] text-white text-xs font-bold shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">{lang === 'hi' ? 'प्रिंट' : 'Print'}</span>
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-6 space-y-6">
        {/* Scheme Selector Dropdown */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 p-4 shadow-sm no-print">
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
            {lang === 'hi' ? 'योजना चुनें जिसकी चेकलिस्ट देखनी है:' : 'Select Scheme for Document Checklist:'}
          </label>
          <select
            value={selectedSchemeId}
            onChange={(e) => {
              setSelectedSchemeId(e.target.value);
              setSearchParams({ scheme: e.target.value });
            }}
            className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-3 text-sm font-bold text-gray-900 focus:outline-none focus:border-[#F5B91B]"
          >
            {SCHEMES.map(s => (
              <option key={s.id} value={s.id}>
                {s.code} - {lang === 'hi' ? s.nameHi : s.nameEn}
              </option>
            ))}
          </select>
        </div>

        {/* Scheme Header Card & Progress Indicator */}
        <div className="bg-white rounded-3xl border-2 border-yellow-300 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="bg-yellow-100 text-[#172554] text-xs font-black px-2.5 py-0.5 rounded-full uppercase">
                {scheme.code}
              </span>
              <h2 className="text-lg sm:text-xl font-black text-gray-900 mt-1 font-['Poppins']">
                {lang === 'hi' ? scheme.nameHi : scheme.nameEn}
              </h2>
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                {lang === 'hi' ? scheme.ministryHi : scheme.ministryEn}
              </p>
            </div>

            <Link
              to={`/scheme/${scheme.id}`}
              className="text-xs font-bold text-[#172554] bg-yellow-100 hover:bg-yellow-200 px-3 py-1.5 rounded-xl border border-yellow-300 no-print"
            >
              {lang === 'hi' ? 'योजना देखें' : 'View Scheme'}
            </Link>
          </div>

          {/* Progress Indicator */}
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-gray-700">
              <span className="flex items-center space-x-1.5">
                <FileCheck className="w-4 h-4 text-green-600" />
                <span>
                  {lang === 'hi' 
                    ? `तैयारी प्रगति: ${readyDocs} / ${totalDocs} दस्तावेज़ तैयार हैं` 
                    : `Readiness: ${readyDocs} of ${totalDocs} documents ready`}
                </span>
              </span>
              <span className="text-sm font-black text-[#172554]">
                {progressPercent}%
              </span>
            </div>

            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 rounded-full ${
                  progressPercent === 100 ? 'bg-green-600' : progressPercent >= 50 ? 'bg-[#F5B91B]' : 'bg-amber-500'
                }`}
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-semibold text-gray-500 pt-1">
              <span className="text-green-700">✓ {readyDocs} {lang === 'hi' ? 'उपलब्ध हैं' : 'Available'}</span>
              <span className="text-red-700">✗ {missingDocs} {lang === 'hi' ? 'बनवाने हैं' : 'Missing'}</span>
              <span>{totalDocs - readyDocs - missingDocs} {lang === 'hi' ? 'जांच बाकी' : 'Unchecked'}</span>
            </div>
          </div>
        </div>

        {/* Documents Checklist List */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider px-1">
            {lang === 'hi' ? 'दस्तावेज़ सूची (अपनी स्थिति चुनें):' : 'Checklist (Mark your status):'}
          </h3>

          {schemeDocs.map((doc) => {
            const status = currentStatusMap[doc.id] || 'unmarked';

            return (
              <div
                key={doc.id}
                className={`bg-white rounded-2xl border-2 p-4 transition-all shadow-sm ${
                  status === 'available'
                    ? 'border-green-400 bg-green-50/20'
                    : status === 'missing'
                    ? 'border-red-400 bg-red-50/20'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm sm:text-base font-bold text-gray-900">
                        {lang === 'hi' ? doc.nameHi : doc.nameEn}
                      </h4>
                      {doc.required ? (
                        <span className="text-[10px] font-bold px-2 py-0.2 rounded-full bg-red-100 text-red-700">
                          {lang === 'hi' ? 'अनिवार्य' : 'Mandatory'}
                        </span>
                      ) : (
                        <span className="text-[10px] font-medium px-2 py-0.2 rounded-full bg-gray-100 text-gray-600">
                          {lang === 'hi' ? 'वैकल्पिक' : 'Optional'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      {lang === 'hi' ? doc.descHi : doc.descEn}
                    </p>
                  </div>

                  {/* Toggle Checkboxes: Available vs Missing */}
                  <div className="flex items-center space-x-2 no-print">
                    <button
                      type="button"
                      onClick={() => handleStatusChange(doc.id, status === 'available' ? 'unmarked' : 'available')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 border-2 transition-all ${
                        status === 'available'
                          ? 'bg-green-600 text-white border-green-600 shadow-sm'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{lang === 'hi' ? 'मेरे पास है' : 'Available'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleStatusChange(doc.id, status === 'missing' ? 'unmarked' : 'missing')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 border-2 transition-all ${
                        status === 'missing'
                          ? 'bg-red-600 text-white border-red-600 shadow-sm'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>{lang === 'hi' ? 'नहीं है' : 'Missing'}</span>
                    </button>
                  </div>
                </div>

                {/* Guidance on where to obtain if marked missing */}
                {status === 'missing' && (
                  <div className="mt-3 pt-3 border-t border-red-150 flex items-start space-x-2 text-xs text-red-900 bg-red-50 p-2.5 rounded-xl">
                    <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">{lang === 'hi' ? 'कागजात कैसे बनवाएं? ' : 'How to obtain? '}</span>
                      <span>
                        {lang === 'hi' 
                          ? 'इसे निकटतम सीएससी (CSC), ई-डिस्ट्रिक्ट पोर्टल या तहसील से बनवाया जा सकता है।' 
                          : 'Can be issued through nearest CSC, State e-District portal or local revenue office.'}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Digital Locker / Government Help Box */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-3 no-print">
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-blue-950">
              {lang === 'hi' ? 'डिजिलॉकर (DigiLocker) से डिजिटल कागजात डाउनलोड करें' : 'Fetch verified certificates via DigiLocker'}
            </h4>
            <p className="text-xs text-gray-600 mt-0.5">
              {lang === 'hi' ? 'आधार, राशन कार्ड और अंकतालिका डिजिटल रूप से 100% मान्य हैं।' : 'Aadhaar, marksheet and caste certificates on DigiLocker are legally valid.'}
            </p>
          </div>
          <a
            href="https://www.digilocker.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl text-xs font-bold inline-flex items-center space-x-1.5 flex-shrink-0"
          >
            <span>DigiLocker</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
