import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { billAPI } from '../api/api';

const UserDashboard = () => {
  const { user } = useSelector((state) => state.user);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const billsResponse = await billAPI.getUserBills(user.id);
      setBills(billsResponse.data.bills);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBill = async (billId, status) => {
    if (status !== 'pending') {
      alert('Cannot delete bills that are already approved or rejected');
      return;
    }
    if (window.confirm('Are you sure you want to delete this bill?')) {
      try {
        await billAPI.deleteBill(billId);
        setBills(bills.filter((bill) => bill._id !== billId));
        alert('Bill deleted successfully');
      } catch (error) {
        alert('Error deleting bill: ' + error.message);
      }
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Welcome, {user?.name}!</h1>

      <div>
        <h2 className="text-2xl font-bold mb-4">Your Bills</h2>
        {bills.length === 0 ? (
          <p className="text-gray-600">No bills posted yet.</p>
        ) : (
          <div className="grid gap-4">
            {bills.map((bill) => (
              <div key={bill._id} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{bill.title}</h3>
                    <p className="text-gray-600">{bill.description}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-white font-bold text-sm ${
                      bill.status === 'approved'
                        ? 'bg-green-500'
                        : bill.status === 'rejected'
                        ? 'bg-red-500'
                        : 'bg-yellow-500'
                    }`}
                  >
                    {bill.status}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-lg font-bold text-blue-600">${bill.amount}</p>
                    {bill.imagePath && (
                      <a
                        href={`http://localhost:5000/uploads/${bill.imagePath}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        View Image
                      </a>
                    )}
                  </div>
                  <button
                    onClick={() => handleDeleteBill(bill._id, bill.status)}
                    disabled={bill.status !== 'pending'}
                    className={`text-white px-4 py-2 rounded transition ${
                      bill.status === 'pending'
                        ? 'bg-red-500 hover:bg-red-600 cursor-pointer'
                        : 'bg-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
