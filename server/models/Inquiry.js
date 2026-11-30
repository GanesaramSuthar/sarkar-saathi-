import mongoose from 'mongoose';

const InquirySchema = new mongoose.Schema({
  citizenName: { type: String, default: 'Anonymous' },
  language: { type: String, enum: ['hi', 'en'], default: 'hi' },
  queryText: { type: String, required: true },
  mode: { type: String, enum: ['voice', 'text'], default: 'voice' },
  aiResponse: { type: String, required: true },
  matchedSchemes: [{ type: String }], // Array of scheme IDs
  state: String,
  occupation: String
}, { timestamps: true });

export default mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema);
