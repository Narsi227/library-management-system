import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    contact: '',
    userName: '',
    password: '',
    confirmPassword: '',
    library_id: user.library_id || 1
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    try {
      await axios.post('http://localhost:5000/api/register', formData);
      setSuccess("New admin registered successfully!");

      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ml-72 p-10 bg-[#0f172a] min-h-screen">
      <div className="max-w-lg mx-auto">
        <div className="bg-[#1e2937] rounded-3xl p-10 border border-gray-700">
          <h1 className="text-4xl font-bold text-white mb-2">Register New Admin</h1>
          <p className="text-gray-400 mb-8">Create account for {user.libraryName}</p>

          {success && <div className="bg-green-600/20 border border-green-500 text-green-400 p-4 rounded-2xl mb-6">{success}</div>}
          {error && <div className="bg-red-600/20 border border-red-500 text-red-400 p-4 rounded-2xl mb-6">{error}</div>}

          <form onSubmit={handleRegister} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-400 mb-2">First Name</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full bg-[#334155] border border-gray-600 rounded-2xl px-6 py-4" required />
              </div>
              <div>
                <label className="block text-gray-400 mb-2">Last Name</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full bg-[#334155] border border-gray-600 rounded-2xl px-6 py-4" required />
              </div>
            </div>

            <div>
              <label className="block text-gray-400 mb-2">Contact Number</label>
              <input type="text" name="contact" value={formData.contact} onChange={handleChange} className="w-full bg-[#334155] border border-gray-600 rounded-2xl px-6 py-4" />
            </div>

            <div>
              <label className="block text-gray-400 mb-2">Username</label>
              <input type="text" name="userName" value={formData.userName} onChange={handleChange} className="w-full bg-[#334155] border border-gray-600 rounded-2xl px-6 py-4" required />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-400 mb-2">Password</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full bg-[#334155] border border-gray-600 rounded-2xl px-6 py-4" required />
              </div>
              <div>
                <label className="block text-gray-400 mb-2">Confirm Password</label>
                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="w-full bg-[#334155] border border-gray-600 rounded-2xl px-6 py-4" required />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 py-4 rounded-2xl text-lg font-semibold disabled:opacity-70"
            >
              {loading ? "Registering..." : "Register New Admin"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;