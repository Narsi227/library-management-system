import React, { useState } from 'react';
import axios from 'axios';

const IssueBook = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [form, setForm] = useState({
    studentName: '',
    studentClass: '',
    Author: '',
    Title: '',
    booksTaken: 1,
    returnDate: ''
  });

  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const issueBook = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    try {
      // Check if book exists in this library
      const booksRes = await axios.get(`http://localhost:5000/api/books?library_id=${user.library_id}`);
      const bookExists = booksRes.data.some(book =>
        book.Title.toLowerCase() === form.Title.toLowerCase() &&
        book.Author.toLowerCase() === form.Author.toLowerCase()
      );

      if (!bookExists) {
        setMessage({
          type: 'error',
          text: '❌ This book is not available in your library. Please add it first.'
        });
        return;
      }

      await axios.post('http://localhost:5000/api/issue', {
        ...form,
        library_id: user.library_id
      });

      setMessage({ type: 'success', text: '✅ Book issued successfully!' });

      // Reset form
      setForm({
        studentName: '',
        studentClass: '',
        Author: '',
        Title: '',
        booksTaken: 1,
        returnDate: ''
      });

    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to issue book'
      });
    }
  };

  return (
    <div className="ml-72 p-10 bg-[#0f172a] min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Issue Book - {user.libraryName}</h1>

      <div className="bg-[#1e2937] rounded-3xl p-10 max-w-3xl border border-gray-700">
        {message.text && (
          <div className={`mb-8 p-5 rounded-2xl text-center text-lg font-medium ${
            message.type === 'success' 
              ? 'bg-green-600/20 border border-green-500 text-green-400' 
              : 'bg-red-600/20 border border-red-500 text-red-400'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={issueBook} className="space-y-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-400 mb-2">Student Full Name</label>
              <input type="text" name="studentName" value={form.studentName} onChange={handleChange} className="w-full bg-[#334155] border border-gray-600 rounded-2xl px-6 py-4" required />
            </div>
            <div>
              <label className="block text-gray-400 mb-2">Class / Grade</label>
              <input type="text" name="studentClass" value={form.studentClass} onChange={handleChange} className="w-full bg-[#334155] border border-gray-600 rounded-2xl px-6 py-4" required />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-400 mb-2">Author</label>
              <input type="text" name="Author" value={form.Author} onChange={handleChange} className="w-full bg-[#334155] border border-gray-600 rounded-2xl px-6 py-4" required />
            </div>
            <div>
              <label className="block text-gray-400 mb-2">Book Title</label>
              <input type="text" name="Title" value={form.Title} onChange={handleChange} className="w-full bg-[#334155] border border-gray-600 rounded-2xl px-6 py-4" required />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-400 mb-2">Number of Copies</label>
              <input type="number" name="booksTaken" value={form.booksTaken} onChange={handleChange} min="1" className="w-full bg-[#334155] border border-gray-600 rounded-2xl px-6 py-4" required />
            </div>
            <div>
              <label className="block text-gray-400 mb-2">Return Date</label>
              <input type="date" name="returnDate" value={form.returnDate} onChange={handleChange} className="w-full bg-[#334155] border border-gray-600 rounded-2xl px-6 py-4" required />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 py-5 rounded-2xl text-xl font-semibold transition"
          >
            Issue Book
          </button>
        </form>
      </div>
    </div>
  );
};

export default IssueBook;