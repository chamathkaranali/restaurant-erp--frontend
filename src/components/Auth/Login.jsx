import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import axios from 'axios';
import './Login.css'; // External CSS file එක

const Login = () => {
  const navigate = useNavigate();

  // Inputs සඳහා States
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // Errors පෙන්වන්න States
  const [errors, setErrors] = useState({});
  const [backendError, setBackendError] = useState('');
  const [loading, setLoading] = useState(false);

  // Frontend Validation Function
  const validateForm = () => {
    let localErrors = {};
    
    if (!username.trim()) {
      localErrors.username = 'Username or Email is required!';
    }
    
    if (!password) {
      localErrors.password = 'Password is required!';
    } else if (password.length < 4) {
      localErrors.password = 'Password must be at least 4 characters long!';
    }

    setErrors(localErrors);
    return Object.keys(localErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setBackendError(''); 

    if (!validateForm()) return; 

    setLoading(true);

    try {
      // 💡 සටහන: Backend URL එක (http://localhost:8080) කෙලින්ම දැමීම වෙනුවට 
      // පහත පරිදි භාවිතය වඩාත් සුදුසුයි (පසුව පහදා ඇත)
      const response = await axios.post('/api/auth/login', {
        username: username,
        password: password
      });

      // 💡 සාමාන්‍යයෙන් 200 හෝ 201 status code එකක් සාර්ථක login එකකට ලැබෙනවා
      if (response.status === 200 || response.status === 201) {
        
        // 💡 1. Backend එකෙන් එවන Token එක LocalStorage එකේ Save කිරීම
        if (response.data && response.data.token) {
          localStorage.setItem('authToken', response.data.token);
          // අවශ්‍ය නම් user details ද save කළ හැක: localStorage.setItem('user', JSON.stringify(response.data.user));
        }

        // Dashboard එකට navigate කිරීම
        navigate('/dashboard');
      }
    } catch (error) {
      console.error("Login Error:", error);
      
      if (error.response) {
        const serverError = error.response.data;
        
        if (typeof serverError === 'object' && serverError !== null) {
          setBackendError(serverError.error || serverError.message || 'Invalid username or password!');
        } else {
          setBackendError(serverError || 'Invalid username or password!');
        }
        
      } else if (error.request) {
        setBackendError('Server is not responding. Please try again later.');
      } else {
        setBackendError('An unexpected error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f1f5f9] login-bg-container">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-slate-200">
        <h2 className="text-3xl font-extrabold text-center text-slate-800 tracking-tight mb-2">
          User Login
        </h2>
        <p className="text-sm text-center text-slate-500 mb-6">Sign in to your account</p>
        
        {/* BACKEND ERROR DISPLAY */}
        {backendError && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-xl mb-4 text-center font-medium">
            ⚠️ {backendError}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* USERNAME INPUT */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-slate-700">
              Username / Email
            </label>
            <input
              type="text"
              placeholder="Username@erp.com"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (errors.username) setErrors({...errors, username: ''});
              }}
              className={`w-full px-4 py-3 rounded-xl border text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 transition-all duration-200 ${
                errors.username ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-slate-800'
              }`}
            />
            {errors.username && <p className="text-red-500 text-xs mt-1 font-medium">{errors.username}</p>}
          </div>

          {/* PASSWORD INPUT */}
          <div>
            <label className="block mb-2 text-sm font-semibold text-slate-700">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({...errors, password: ''});
              }}
              className={`w-full px-4 py-3 rounded-xl border text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 transition-all duration-200 ${
                errors.password ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:ring-slate-800'
              }`}
            />
            {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password}</p>}
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 font-bold text-white bg-slate-900 hover:bg-black rounded-xl shadow-lg transition-all duration-200 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Checking...' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;