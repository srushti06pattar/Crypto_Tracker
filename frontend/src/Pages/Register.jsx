import React, { useState, useContext } from 'react';
import { FaGoogle } from 'react-icons/fa';
import './orbit.css';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../Components/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { register } = useContext(AuthContext);

  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      await register({ name, email, password });
      toast.success('Registration successful!');
      navigate('/login');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed!');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#03313E] to-[#001F2B] text-white">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 p-4 md:p-10 rounded-lg shadow-lg">
        {/* Left */}
        <div className="relative flex flex-col justify-center items-center">
          <h2 className="text-4xl font-bold mb-12 text-center z-10">Track your coins,<br />Grow your wealth 🚀</h2>
          <div className="relative w-80 h-80">
            <img src="/bitcoin.png" className="absolute w-20 h-20 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20" />
            <div className="orbit-track orbit-track1"></div>
            <div className="orbit-track orbit-track2"></div>
            <div className="orbit-track orbit-track3"></div>
            <div className="orbit orbit1"><img src="/ethereum.png" className="w-7 h-7" /></div>
            <div className="orbit orbit2"><img src="/litecoin.png" className="w-14 h-14" /></div>
            <div className="orbit orbit3"><img src="/dogecoin.png" className="w-12 h-12" /></div>
            <div className="orbit orbit3"><img src="/bit.png" className="w-10 h-10" /></div>
          </div>
        </div>

        {/* Right */}
        <div className="bg-[#03313E] rounded-[50px] p-8 max-w-[390px] mx-auto">
          <h3 className="text-2xl font-semibold mb-6 text-center text-green-400">Create an Account</h3>
          <form onSubmit={handleSignUp} className="space-y-4">
            <input type="text" placeholder="Name" className="w-full px-4 py-2 bg-[#374D4D] border border-gray-700 rounded-[15px]" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="email" placeholder="Email" className="w-full px-4 py-2 bg-[#374D4D] border border-gray-700 rounded-[15px]" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" className="w-full px-4 py-2 bg-[#374D4D] border border-gray-700 rounded-[15px]" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="submit" className="w-full bg-green-300 text-black rounded-full py-2 mt-4 hover:bg-emerald-500 transition-all">Register</button>
          </form>

          <div className="my-4 text-center">or</div>
          <button className="w-full flex items-center justify-center gap-2 bg-white text-black py-2 rounded-[10px] hover:scale-105 transition-all">
            <FaGoogle /> Register with Google
          </button>

          <p className="mt-4 text-center text-sm text-gray-400">
            Already have an account? <a href="/login" className="text-blue-400 hover:underline">Login</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
