import mongoose from 'mongoose';

const unitVariantSchema = new mongoose.Schema({
  labelEn: { type: String, required: true },
  labelNe: { type: String, required: true },
  weightInKg: { type: Number, required: true },
  priceNpr: { type: Number, required: true },
  stockQty: { type: Number, default: 0 }
}, { _id: true });

const productSchema = new mongoose.Schema({
  nameEn: { type: String, required: true },
  nameNe: { type: String, required: true },
  descriptionEn: { type: String },
  descriptionNe: { type: String },
  category: {
    type: String,
    enum: ['seeds', 'fresh_produce', 'grains', 'tools_equipment', 'fertilizers_inputs'],
    required: true
  },
  images: [{ type: String }],
  
  sellerType: { type: String, enum: ['behnga_direct', 'farmer_vendor'], default: 'behnga_direct' },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  commissionRate: { type: Number, default: 15 },
  
  variants: [unitVariantSchema],
  isDailyMarketPrice: { type: Boolean, default: false },
  lastPriceUpdatedAt: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Product', productSchema);