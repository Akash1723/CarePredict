import React from 'react';
import { Link,useNavigate } from 'react-router-dom'; 
import { useAuth } from '../context/authContext';

const Header = () => {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login'); 
  };

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Make the logo a link to the homepage */}
        <Link to="/" className="text-2xl font-bold text-gray-600">
          CarePredict
        </Link>

       <div className="flex items-center space-x-4">
        {/* conditional rendering */}
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white font-semibold py-2 px-4 rounded hover:bg-red-600 transition duration-300"
            >
              Logout
            </button>
          ) : (
              <Link to="/login" className="inline-block w-full text-white bg-gray-600 hover:bg-blue-500 font-medium py-2 px-4 rounded-md text-center transition duration-300">
                Sign In
              </Link>
          )}

        </div>
      </div>
    </header>
  );
};

export default Header;