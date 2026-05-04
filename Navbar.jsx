import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-[#1e2937] border-b border-gray-700 px-8 py-5 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-semibold text-white">National Smart Library System</h2>
        {user.libraryName && (
          <span className="text-sm bg-blue-600/20 text-blue-400 px-4 py-1 rounded-full">
            {user.libraryName}
          </span>
        )}
      </div>

      <div className="flex items-center gap-6">
        <div className="text-right">
          <p className="text-sm text-gray-400">Welcome,</p>
          <p className="font-medium text-white">{user.firstName} {user.lastName}</p>
        </div>

        <button
          onClick={handleLogout}
          className="px-6 py-2.5 bg-red-600 hover:bg-red-700 rounded-2xl text-sm font-medium transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;