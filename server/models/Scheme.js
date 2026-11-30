import mongoose from 'mongoose';

const SchemeSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  code: { type: String, required: true },
  nameEn: { type: String, required: true },
  nameHi: { type: String, required: true },
  category: { type: String, required: true },
  ministryEn: { type: String, required: true },
  ministryHi: { type: String, required: true },
  level: { type: String, enum: ['Central Government', 'State Government'], default: 'Central Government' },
  state: { type: String, default: 'All India' },
  targetBeneficiaries: [String],
  targetBeneficiariesHi: [String],
  shortDescEn: String,
  shortDescHi: String,
  benefitSummaryEn: String,
  benefitSummaryHi: String,
  popularityStars: { type: Number, default: 5 },
  verifiedDate: String,
  badgeColor: String,
  bannerImage: String,
  overview: {
    aboutEn: String,
    aboutHi: String,
    keyBenefits: [{ en: String, hi: String }],
    implementingAgency: String,
    launchYear: Number
  },
  eligibilityRules: {
    minAge: Number,
    maxAge: Number,
    gender: String,
    state: String,
    occupations: [String],
    incomeTaxPayerAllowed: Boolean,
    landholdingRequired: Boolean,
    puccaHouseAllowed: Boolean,
    summaryEn: String,
    summaryHi: String,
    exclusionsEn: [String],
    exclusionsHi: [String]
  },
  documents: [{
    id: String,
    nameEn: String,
    nameHi: String,
    required: Boolean,
    descEn: String,
    descHi: String
  }],
  applicationProcess: {
    mode: String,
    modeHi: String,
    steps: [{
      step: Number,
      titleEn: String,
      titleHi: String,
      descEn: String,
      descHi: String
    }],
    officialPortalUrl: String,
    helpline: String
  }
}, { timestamps: true });

export default mongoose.models.Scheme || mongoose.model('Scheme', SchemeSchema);
