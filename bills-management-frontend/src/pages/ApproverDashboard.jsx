import { useState, useEffect } from 'react';
import { billAPI } from '../api/api';

const ApproverDashboard = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const billsResponse = await billAPI.getAllBills();
      setBills(billsResponse.data.bills);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveBill = async (billId) => {
    try {
      await billAPI.updateBillStatus(billId, 'approved');
      setBills(
        bills.map((bill) =>
          bill._id === billId ? { ...bill, status: 'approved' } : bill
        )
      );
      alert('Bill approved successfully');
    } catch (error) {
      alert('Error approving bill: ' + error.message);
    }
  };

  const handleRejectBill = async (billId) => {
    try {
      await billAPI.updateBillStatus(billId, 'rejected');
      setBills(
        bills.map((bill) =>
          bill._id === billId ? { ...bill, status: 'rejected' } : bill
        )
      );
      alert('Bill rejected successfully');
    } catch (error) {
      alert('Error rejecting bill: ' + error.message);
    }
  };

  const filteredBills = bills.filter((bill) => bill.status === filter);

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Approver Dashboard</h1>

      <div className="flex gap-4 mb-8">
        {['pending', 'approved', 'rejected'].map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-6 py-2 rounded-lg font-bold transition capitalize ${
              filter === status
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            }`}
          >
            {status} ({bills.filter((b) => b.status === status).length})
          </button>
        ))}
      </div>

      {filteredBills.length === 0 ? (
        <p className="text-gray-600 text-center py-8">No {filter} bills.</p>
      ) : (
        <div className="grid gap-4">
          {filteredBills.map((bill) => (
            <div
              key={bill._id}
              className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {bill.title}
                  </h3>
                  <p className="text-gray-600 mb-1">
                    <span className="font-bold">Description:</span> {bill.description}
                  </p>
                  <p className="text-gray-600 mb-1">
                    <span className="font-bold">Amount:</span> ${bill.amount}
                  </p>
                  <p className="text-gray-600 mb-2">
                    <span className="font-bold">Posted by:</span>{' '}
                    {bill.userId?.name || 'Unknown'}
                  </p>
                  <p className="text-gray-600 mb-2">
                    <span className="font-bold">Status:</span>
                    <span
                      className={`ml-2 px-3 py-1 rounded-full text-white text-sm font-bold ${
                        bill.status === 'approved'
                          ? 'bg-green-500'
                          : bill.status === 'rejected'
                          ? 'bg-red-500'
                          : 'bg-yellow-500'
                      }`}
                    >
                      {bill.status}
                    </span>
                  </p>
                </div>

                <div>
                  {bill.imagePath && (
                    <div className="mb-4">
                      <img
                        src={`http://localhost:5000/uploads/${bill.imagePath}`}
                        alt="Bill"
                        className="h-48 w-full object-cover rounded-lg border-2 border-gray-300"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/300x200?text=Image+Not+Found';
                        }}
                      />
                    </div>
                  )}

                  {bill.status === 'pending' && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => handleApproveBill(bill._id)}
                        className="flex-1 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition font-bold"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleRejectBill(bill._id)}
                        className="flex-1 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition font-bold"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApproverDashboard;
