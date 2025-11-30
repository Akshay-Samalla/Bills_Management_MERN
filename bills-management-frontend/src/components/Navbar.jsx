import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/userSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold hover:text-blue-200">
          Bills Manager
        </Link>

        <div className="flex gap-4 items-center">
          {isAuthenticated ? (
            <>
              <span className="text-sm">Welcome, {user?.name}</span>
              {user?.role === 'approver' && (
                <Link
                  to="/approver-dashboard"
                  className="hover:bg-blue-700 px-3 py-2 rounded transition"
                >
                  Approver Dashboard
                </Link>
              )}
              {user?.role === 'user' && (
                <>
                  <Link
                    to="/dashboard"
                    className="hover:bg-blue-700 px-3 py-2 rounded transition"
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/post-bill"
                    className="hover:bg-blue-700 px-3 py-2 rounded transition"
                  >
                    Post Bill
                  </Link>
                </>
              )}
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:bg-blue-700 px-3 py-2 rounded transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="hover:bg-blue-700 px-3 py-2 rounded transition"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
