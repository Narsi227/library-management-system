import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [stats, setStats] = useState({
    totalBooks: 0,
    issuedBooks: 0,
    availableBooks: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const booksRes = await axios.get(`http://localhost:5000/api/books?library_id=${user.library_id}`);
        const issuedRes = await axios.get(`http://localhost:5000/api/issued?library_id=${user.library_id}`);

        setStats({
          totalBooks: booksRes.data.length,
          issuedBooks: issuedRes.data.filter(b => !b.returned).length,
          availableBooks: booksRes.data.reduce((sum, b) => sum + (b.Ammount || 0), 0)
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, [user.library_id]);

  return (
    <div className="ml-72 p-10">
      <div className="mb-10">
        <h1 className="text-5xl font-bold">Welcome back, {user.firstName}!</h1>
        <p className="text-gray-400 text-xl mt-2">{user.libraryName}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass p-8 rounded-3xl">
          <p className="text-gray-400">Total Books</p>
          <p className="text-6xl font-bold mt-4 text-blue-400">{stats.totalBooks}</p>
        </div>
        <div className="glass p-8 rounded-3xl">
          <p className="text-gray-400">Issued Books</p>
          <p className="text-6xl font-bold mt-4 text-orange-400">{stats.issuedBooks}</p>
        </div>
        <div className="glass p-8 rounded-3xl">
          <p className="text-gray-400">Available Copies</p>
          <p className="text-6xl font-bold mt-4 text-emerald-400">{stats.availableBooks}</p>
        </div>
        <div className="glass p-8 rounded-3xl">
          <p className="text-gray-400">Library</p>
          <p className="text-4xl font-bold mt-4">{user.libraryName}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;