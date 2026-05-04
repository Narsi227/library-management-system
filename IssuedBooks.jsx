import React, { useState, useEffect } from 'react';
import axios from 'axios';

const IssuedBooks = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchIssuedBooks();
  }, []);

  const fetchIssuedBooks = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/issued?library_id=${user.library_id}`);
      setIssuedBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const markAsReturned = async (id) => {
    if (!window.confirm("Mark this book as returned?")) return;
    try {
      await axios.put(`http://localhost:5000/api/return/${id}`);
      fetchIssuedBooks();
    } catch (err) {
      alert("Failed to update");
    }
  };

  const filteredBooks = issuedBooks.filter(book =>
    book.studentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.Title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="ml-72 p-10 bg-[#0f172a] min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Issued Books - {user.libraryName}</h1>
        <input
          type="text"
          placeholder="Search student or book..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-[#1e2937] border border-gray-700 rounded-2xl px-6 py-3 w-96"
        />
      </div>

      <div className="bg-[#1e2937] rounded-3xl overflow-hidden border border-gray-700">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700 bg-[#334155]">
              <th className="px-8 py-6 text-left">Student Name</th>
              <th className="px-8 py-6 text-left">Class</th>
              <th className="px-8 py-6 text-left">Book Title</th>
              <th className="px-8 py-6 text-left">Author</th>
              <th className="px-8 py-6 text-left">Return Date</th>
              <th className="px-8 py-6 text-center">Status</th>
              <th className="px-8 py-6 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map((book) => (
              <tr key={book.id} className="border-b border-gray-800 hover:bg-[#334155]/50">
                <td className="px-8 py-6 font-medium">{book.studentName}</td>
                <td className="px-8 py-6">{book.studentClass}</td>
                <td className="px-8 py-6">{book.Title}</td>
                <td className="px-8 py-6 text-gray-400">{book.Author}</td>
                <td className="px-8 py-6">{book.returnDate}</td>
                <td className="px-8 py-6 text-center">
                  <span className={`px-6 py-2 rounded-2xl text-sm font-medium ${
                    book.returned ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                  }`}>
                    {book.returned ? '✅ Returned' : '📖 Issued'}
                  </span>
                </td>
                <td className="px-8 py-6 text-center">
                  {!book.returned && (
                    <button
                      onClick={() => markAsReturned(book.id)}
                      className="bg-emerald-600 hover:bg-emerald-700 px-6 py-2 rounded-2xl text-sm font-medium"
                    >
                      Mark Returned
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IssuedBooks;