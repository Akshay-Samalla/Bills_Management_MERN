import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'approver'], default: 'user' },
  createdAt: { type: Date, default: Date.now }
});

const billSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String },
  amount: { type: Number, required: true },
  imagePath: { type: String },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

export const User = mongoose.model('User', userSchema);
export const Bill = mongoose.model('Bill', billSchema);

export const initializeModels = async () => {
  try {
    console.log('✓ MongoDB schemas initialized');
  } catch (error) {
    console.error('Model initialization error:', error);
    throw error;
  }
};
