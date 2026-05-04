import React, { useState, useEffect } from 'react';
import axios from 'axios';

const History = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [history, setHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/issued?library_id=${user.library_id}`);
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredHistory = history
    .filter(record => {
      const matchesSearch = 
        record.studentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.Title?.toLowerCase().includes(searchTerm.toLowerCase());

      if (statusFilter === 'all') return matchesSearch;
      if (statusFilter === 'issued') return matchesSearch && !record.returned;
      if (statusFilter === 'returned') return matchesSearch && record.returned;
      return matchesSearch;
    })
    .sort((a, b) => new Date(b.issueDate || Date.now()) - new Date(a.issueDate || Date.now()));

  return (
    <div className="ml-72 p-10 bg-[#0f172a] min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Transaction History - {user.libraryName}</h1>
        
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search student or book..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-[#1e2937] border border-gray-700 rounded-2xl px-6 py-3 w-80 focus:outline-none focus:border-blue-500"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#1e2937] border border-gray-700 rounded-2xl px-6 py-3"
          >
            <option value="all">All Transactions</option>
            <option value="issued">Issued Only</option>
            <option value="returned">Returned Only</option>
          </select>
        </div>
      </div>

      <div className="bg-[#1e2937] rounded-3xl overflow-hidden border border-gray-700">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700 bg-[#334155]">
              <th className="px-8 py-6 text-left">Date</th>
              <th className="px-8 py-6 text-left">Student Name</th>
              <th className="px-8 py-6 text-left">Class</th>
              <th className="px-8 py-6 text-left">Book Title</th>
              <th className="px-8 py-6 text-left">Author</th>
              <th className="px-8 py-6 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredHistory.map((record) => (
              <tr key={record.id} className="border-b border-gray-800 hover:bg-[#334155]/50">
                <td className="px-8 py-6 text-gray-400">
                  {new Date(record.issueDate || Date.now()).toLocaleString()}
                </td>
                <td className="px-8 py-6 font-medium">{record.studentName}</td>
                <td className="px-8 py-6">{record.studentClass}</td>
                <td className="px-8 py-6">{record.Title}</td>
                <td className="px-8 py-6 text-gray-400">{record.Author}</td>
                <td className="px-8 py-6 text-center">
                  <span className={`inline-block px-6 py-2 rounded-2xl text-sm font-medium ${
                    record.returned 
                      ? 'bg-emerald-500/20 text-emerald-400' 
                      : 'bg-amber-500/20 text-amber-400'
                  }`}>
                    {record.returned ? '✅ Returned' : '📖 Issued'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredHistory.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No transaction history found for this library.
          </div>
        )}
      </div>
    </div>
  );
};

export default History;