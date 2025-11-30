import { Bill, User } from '../models/init.js';

export const createBill = async (userId, title, description, amount, imagePath) => {
  const bill = new Bill({ userId, title, description, amount, imagePath });
  const saved = await bill.save();
  return { ...saved.toObject(), id: saved._id };
};

export const getBillById = async (id) => {
  const bill = await Bill.findById(id).populate('userId', 'name');
  return bill ? { ...bill.toObject(), id: bill._id } : null;
};

export const getAllBills = async () => {
  const bills = await Bill.find().populate('userId', 'name').sort({ createdAt: -1 });
  return bills.map(bill => ({
    ...bill.toObject(),
    id: bill._id,
    userId: bill.userId
  }));
};

export const getUserBills = async (userId) => {
  const bills = await Bill.find({ userId }).sort({ createdAt: -1 });
  return bills.map(bill => ({
    ...bill.toObject(),
    id: bill._id
  }));
};

export const updateBillStatus = async (billId, status) => {
  const bill = await Bill.findByIdAndUpdate(billId, { status }, { new: true });
  return bill ? { ...bill.toObject(), id: bill._id } : null;
};

export const deleteBill = async (billId) => {
  return await Bill.findByIdAndDelete(billId);
};

export const updateBill = async (billId, title, description, amount) => {
  const bill = await Bill.findByIdAndUpdate(
    billId,
    { title, description, amount },
    { new: true }
  );
  return bill ? { ...bill.toObject(), id: bill._id } : null;
};
