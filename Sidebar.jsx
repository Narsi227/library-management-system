import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const menuItems = [
  { name: 'Dashboard', path: '/', icon: '🏠' },
  { name: 'Books', path: '/books', icon: '📚' },
  { name: 'Issue Book', path: '/issue', icon: '📖' },
  { name: 'Issued Books', path: '/issued', icon: '🔄' },
  { name: 'History', path: '/history', icon: '📜' },
  { name: 'Register Admin', path: '/register', icon: '👤' },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="w-72 bg-[#1a2332] h-screen fixed left-0 top-0 p-6 border-r border-gray-800">
      <div className="flex items-center gap-3 mb-12 px-3">
        <div className="w-11 h-11 bg-blue-600 rounded-2xl flex items-center justify-center text-3xl">
          📖
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Smart Library</h1>
          <p className="text-xs text-gray-500">National System</p>
        </div>
      </div>

      <nav className="space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-4 px-6 py-4 rounded-2xl text-lg font-medium transition-all ${
              location.pathname === item.path
                ? 'bg-blue-600 text-white'
                : 'hover:bg-gray-800 text-gray-300'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;