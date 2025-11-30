import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


export const userAPI = {
  register: (name, email, password, role = 'user') =>
    api.post('/users/register', { name, email, password, role }),
  login: (email, password) =>
    api.post('/users/login', { email, password }),
  getProfile: (id) =>
    api.get(`/users/profile/${id}`),
  getAllUsers: () =>
    api.get('/users'),
  updateProfile: (id, name, email) =>
    api.put(`/users/${id}`, { name, email }),
};


export const billAPI = {
  createBill: (userId, title, description, amount, image) => {
    const formData = new FormData();
    formData.append('user_id', userId);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('amount', amount);
    if (image) formData.append('image', image);

    return api.post('/bills', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getAllBills: () =>
    api.get('/bills'),
  getBillById: (id) =>
    api.get(`/bills/${id}`),
  getUserBills: (userId) =>
    api.get(`/bills/user/${userId}`),
  updateBill: (id, title, description, amount) =>
    api.put(`/bills/${id}`, { title, description, amount }),
  updateBillStatus: (id, status) =>
    api.patch(`/bills/${id}/status`, { status }),
  deleteBill: (id) =>
    api.delete(`/bills/${id}`),
};

export default api;
