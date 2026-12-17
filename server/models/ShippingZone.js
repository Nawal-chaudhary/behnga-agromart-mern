import mongoose from 'mongoose';

const shippingZoneSchema = new mongoose.Schema({
  district: { type: String, required: true, unique: true },
  province: { type: String, required: true },
  baseFeeNpr: { type: Number, required: true, default: 150 },
  perKgExtraNpr: { type: Number, default: 20 },
  estimatedDays: { type: String, default: '2-4 days' },
  codAvailable: { type: Boolean, default: true }
});

export default mongoose.model('ShippingZone', shippingZoneSchema);