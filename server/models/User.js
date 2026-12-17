import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, unique: true, sparse: true, lowercase: true },
  phone: { type: String, unique: true, sparse: true },
  password: { type: String },
  googleId: { type: String },
  role: { type: String, enum: ['customer', 'farmer', 'admin'], default: 'customer' },
  
  farmerProfile: {
    farmName: { type: String },
    district: { type: String },
    municipality: { type: String },
    citizenshipNumber: { type: String },
    citizenshipDocUrl: { type: String },
    farmRegistrationUrl: { type: String },
    isVerified: { type: Boolean, default: false },
    verifiedAt: { type: Date },
    payoutMethod: { type: String, enum: ['bank', 'esewa', 'khalti'], default: 'esewa' },
    payoutAccountName: { type: String },
    payoutAccountNumber: { type: String },
    bankName: { type: String }
  }
}, { timestamps: true });

export default mongoose.model('User', userSchema);