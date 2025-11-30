import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import PostBill from './pages/PostBill';
import ApproverDashboard from './pages/ApproverDashboard';
import './index.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute requiredRole="user">
                  <UserDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/post-bill"
              element={
                <ProtectedRoute requiredRole="user">
                  <PostBill />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/approver-dashboard"
              element={
                <ProtectedRoute requiredRole="approver">
                  <ApproverDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </Router>
    </Provider>
  );
}

export default App;
