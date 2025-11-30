import { User } from '../models/init.js';
import bcryptjs from 'bcryptjs';

export const createUser = async (name, email, password, role = 'user') => {
  const hashedPassword = await bcryptjs.hash(password, 10);
  const user = new User({ name, email, password: hashedPassword, role });
  return await user.save();
};

export const getUserByEmail = async (email) => {
  return await User.findOne({ email });
};

export const getUserById = async (id) => {
  return await User.findById(id).select('-password');
};

export const getAllUsers = async () => {
  return await User.find().select('-password');
};

export const updateUser = async (id, name, email) => {
  return await User.findByIdAndUpdate(id, { name, email }, { new: true }).select('-password');
};

export const verifyPassword = async (plainPassword, hashedPassword) => {
  return await bcryptjs.compare(plainPassword, hashedPassword);
};
