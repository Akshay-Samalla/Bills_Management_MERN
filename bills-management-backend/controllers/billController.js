import * as billService from '../services/billService.js';

export const createBill = async (req, res) => {
  try {
    const { user_id, title, description, amount } = req.body;

    if (!user_id || !title || !amount) {
      return res.status(400).json({ message: 'User ID, title, and amount are required' });
    }

    const imagePath = req.file ? req.file.filename : null;

    await billService.createBill(user_id, title, description || '', amount, imagePath);
    res.status(201).json({ message: 'Bill created successfully' });
  } catch (error) {
    console.error('Create bill error:', error);
    res.status(500).json({ message: 'Error creating bill', error: error.message });
  }
};

export const getBillById = async (req, res) => {
  try {
    const { id } = req.params;
    const bill = await billService.getBillById(id);

    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' });
    }

    res.json({ bill });
  } catch (error) {
    console.error('Get bill error:', error);
    res.status(500).json({ message: 'Error fetching bill', error: error.message });
  }
};

export const getAllBills = async (req, res) => {
  try {
    const bills = await billService.getAllBills();
    res.json({ bills });
  } catch (error) {
    console.error('Get bills error:', error);
    res.status(500).json({ message: 'Error fetching bills', error: error.message });
  }
};

export const getUserBills = async (req, res) => {
  try {
    const { user_id } = req.params;
    const bills = await billService.getUserBills(user_id);
    res.json({ bills });
  } catch (error) {
    console.error('Get user bills error:', error);
    res.status(500).json({ message: 'Error fetching bills', error: error.message });
  }
};

export const updateBill = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, amount } = req.body;

    if (!title || !amount) {
      return res.status(400).json({ message: 'Title and amount are required' });
    }

    await billService.updateBill(id, title, description || '', amount);
    res.json({ message: 'Bill updated successfully' });
  } catch (error) {
    console.error('Update bill error:', error);
    res.status(500).json({ message: 'Error updating bill', error: error.message });
  }
};

export const deleteBill = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Get bill to check status
    const bill = await billService.getBillById(id);
    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' });
    }
    
    // Only allow deletion of pending bills
    if (bill.status !== 'pending') {
      return res.status(403).json({ 
        message: 'Cannot delete bills that are already approved or rejected. Only pending bills can be deleted.' 
      });
    }
    
    await billService.deleteBill(id);
    res.json({ message: 'Bill deleted successfully' });
  } catch (error) {
    console.error('Delete bill error:', error);
    res.status(500).json({ message: 'Error deleting bill', error: error.message });
  }
};

export const updateBillStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Valid status is required' });
    }

    await billService.updateBillStatus(id, status);
    res.json({ message: 'Bill status updated successfully' });
  } catch (error) {
    console.error('Update bill status error:', error);
    res.status(500).json({ message: 'Error updating bill status', error: error.message });
  }
};
