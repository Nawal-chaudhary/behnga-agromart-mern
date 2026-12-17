import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  variantId: { type: mongoose.Schema.Types.ObjectId, required: true },
  nameEn: String,
  unitLabel: String,
  quantity: { type: Number, required: true },
  unitPriceNpr: { type: Number, required: true },
  subtotalNpr: { type: Number, required: true },
  
  sellerType: { type: String, enum: ['behnga_direct', 'farmer_vendor'] },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  behngaCommissionNpr: { type: Number, default: 0 },
  farmerNetEarningNpr: { type: Number, default: 0 },
  payoutStatus: { type: String, enum: ['not_applicable', 'pending', 'paid'], default: 'not_applicable' },
  payoutDate: { type: Date }
});

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, unique: true, required: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [orderItemSchema],
  
  shippingAddress: {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    province: { type: String, required: true },
    district: { type: String, required: true },
    municipalityWard: { type: String, required: true },
    landmark: { type: String }
  },
  
  itemsTotalNpr: { type: Number, required: true },
  shippingFeeNpr: { type: Number, required: true },
  grandTotalNpr: { type: Number, required: true },
  
  paymentMethod: { type: String, enum: ['esewa', 'khalti', 'cod'], required: true },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
  transactionRefId: { type: String },
  
  orderStatus: {
    type: String,
    enum: ['placed', 'confirmed', 'packed', 'out_for_delivery', 'delivered', 'cancelled'],
    default: 'placed'
  },
  deliveryPartner: { type: String, default: 'Behnga Rider' },
  trackingCode: { type: String }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);