import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Books = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [newBook, setNewBook] = useState({
    Author: '', Title: '', Ammount: 1, trade: '', Level: ''
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/books?library_id=${user.library_id}`);
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setNewBook({ ...newBook, [e.target.name]: e.target.value });
  };

  const addBook = async (e) => {
    e.preventDefault();
    if (!newBook.Author || !newBook.Title) {
      alert("Author and Title are required!");
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/books', {
        ...newBook,
        library_id: user.library_id
      });
      alert("Book added/updated successfully!");
      setNewBook({ Author: '', Title: '', Ammount: 1, trade: '', Level: '' });
      fetchBooks();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add book");
    }
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/books/${id}`);
      fetchBooks();
    } catch (err) {
      alert("Failed to delete book");
    }
  };

  const filteredBooks = books.filter(book =>
    book.Title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.Author?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="ml-72 p-10 text-center text-xl">Loading books...</div>;

  return (
    <div className="ml-72 p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Books Inventory - {user.libraryName}</h1>
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-[#1e2937] border border-gray-700 rounded-2xl px-6 py-3 w-96 focus:outline-none focus:border-blue-500"
        />
      </div>

      <div className="bg-[#1e2937] rounded-3xl p-8 mb-10 border border-gray-700">
        <h2 className="text-2xl font-semibold mb-6">Add New Book or Increase Quantity</h2>
        <form onSubmit={addBook} className="flex flex-wrap gap-4">
          <input type="text" name="Author" placeholder="Author Name" value={newBook.Author} onChange={handleChange} className="flex-1 bg-[#334155] border border-gray-600 rounded-2xl px-5 py-4" required />
          <input type="text" name="Title" placeholder="Book Title" value={newBook.Title} onChange={handleChange} className="flex-1 bg-[#334155] border border-gray-600 rounded-2xl px-5 py-4" required />
          <input type="number" name="Ammount" placeholder="Qty" value={newBook.Ammount} onChange={handleChange} min="1" className="w-28 bg-[#334155] border border-gray-600 rounded-2xl px-5 py-4" required />
          <input type="text" name="trade" placeholder="Trade / Subject" value={newBook.trade} onChange={handleChange} className="flex-1 bg-[#334155] border border-gray-600 rounded-2xl px-5 py-4" />
          <input type="text" name="Level" placeholder="Level (S1, S2...)" value={newBook.Level} onChange={handleChange} className="flex-1 bg-[#334155] border border-gray-600 rounded-2xl px-5 py-4" />
          <button type="submit" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-10 py-4 rounded-2xl font-semibold">
            Add / Update
          </button>
        </form>
      </div>

      <div className="bg-[#1e2937] rounded-3xl overflow-hidden border border-gray-700">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700 bg-[#334155]">
              <th className="px-8 py-5 text-left">Author</th>
              <th className="px-8 py-5 text-left">Title</th>
              <th className="px-8 py-5 text-center">Available Qty</th>
              <th className="px-8 py-5 text-left">Trade</th>
              <th className="px-8 py-5 text-left">Level</th>
              <th className="px-8 py-5 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map(book => (
              <tr key={book.id} className="border-b border-gray-800 hover:bg-[#334155]/50">
                <td className="px-8 py-6">{book.Author}</td>
                <td className="px-8 py-6 font-medium">{book.Title}</td>
                <td className="px-8 py-6 text-center text-3xl font-bold text-emerald-400">{book.Ammount}</td>
                <td className="px-8 py-6 text-gray-400">{book.trade}</td>
                <td className="px-8 py-6 text-gray-400">{book.Level}</td>
                <td className="px-8 py-6 text-center">
                  <button onClick={() => deleteBook(book.id)} className="text-red-500 hover:text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Books;