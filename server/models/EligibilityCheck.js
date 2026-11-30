import mongoose from 'mongoose';

const EligibilityCheckSchema = new mongoose.Schema({
  profile: {
    state: String,
    district: String,
    age: Number,
    gender: String,
    category: String,
    occupation: String,
    annualIncome: Number,
    hasCultivableLand: Boolean,
    hasPuccaHouse: Boolean,
    paysIncomeTax: Boolean
  },
  results: {
    green: [{ schemeId: String, schemeName: String, reason: String }],
    yellow: [{ schemeId: String, schemeName: String, reason: String }],
    red: [{ schemeId: String, schemeName: String, reason: String }]
  }
}, { timestamps: true });

export default mongoose.models.EligibilityCheck || mongoose.model('EligibilityCheck', EligibilityCheckSchema);
