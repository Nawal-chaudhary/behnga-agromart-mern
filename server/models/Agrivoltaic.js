import mongoose from 'mongoose';

const agrivoltaicSchema = new mongoose.Schema({
  type: { type: String, enum: ['project', 'article', 'inquiry'], required: true },
  titleEn: String,
  titleNe: String,
  summaryEn: String,
  summaryNe: String,
  location: String,
  capacityKw: Number,
  images: [String],
  inquirerName: String,
  inquirerPhone: String,
  inquirerEmail: String,
  landAreaKathha: Number,
  preferredVisitDate: Date,
  message: String,
  status: { type: String, enum: ['new', 'contacted', 'scheduled'], default: 'new' }
}, { timestamps: true });

export default mongoose.model('Agrivoltaic', agrivoltaicSchema);