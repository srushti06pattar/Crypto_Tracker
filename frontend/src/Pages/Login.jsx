import React, { useState, useContext, useEffect } from 'react';
import { FaGoogle } from 'react-icons/fa';
import './orbit.css';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../Components/AuthContext'; // ✅ Corrected import

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login, currentUser } = useContext(AuthContext);

  useEffect(() => {
    if (currentUser?.token) {
      navigate('/dashboard');
    }
  }, [currentUser, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success('Login successful! 🎉');
      navigate('/dashboard');
    } catch (error) {
      const message =
      error.response?.data?.message || "Something went wrong, please try again.";
    toast.error(message);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden flex items-center justify-center bg-gradient-to-r from-[#03313E] to-[#001F2B] text-white font-sans">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 p-4 md:p-10 rounded-lg shadow-lg">

        {/* Left Side */}
        <div className="relative flex flex-col justify-center items-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center z-10">
            Track your coins,<br />Grow your wealth. 🚀
          </h2>

          {/* Orbiting Coin Animation */}
          <div className="relative w-80 h-80">
            <img
              src="/bitcoin.png"
              alt="center"
              className="absolute top-1/2 left-1/2 w-20 h-20 object-contain transform -translate-x-1/2 -translate-y-1/2 z-20"
            />
            <div className="orbit-track orbit-track1"></div>
            <div className="orbit-track orbit-track2"></div>
            <div className="orbit-track orbit-track3"></div>
            <div className="orbit orbit1">
              <img src="/ethereum.png" alt="coin1" className="w-7 h-7 object-contain" />
            </div>
            <div className="orbit orbit2">
              <img src="/litecoin.png" alt="coin2" className="w-14 h-14 object-contain" />
            </div>
            <div className="orbit orbit3">
              <img src="/dogecoin.png" alt="coin3" className="w-12 h-12 object-contain" />
            </div>
            <div className="orbit orbit3">
              <img src="/bit.png" alt="coin4" className="w-10 h-10 object-contain" />
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-[#03313E] border-white-600 shadow-[0_0_30px_rgba(0,0,0,0.3)] rounded-[50px] p-8 max-w-[390px] min-h-[500px] mx-auto transition-all duration-300">
          <h3 className="text-2xl font-semibold mb-6 text-center text-green-400">Welcome Back</h3>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 bg-[#374D4D] border border-gray-700 rounded-[15px] focus:outline-none focus:ring-2 focus:ring-grey-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 bg-[#374D4D] border border-gray-700 rounded-[15px] focus:outline-none focus:ring-2 focus:ring-grey-400"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="submit"
              className="flex w-[300px] h-[40px] justify-center gap-2 items-center mx-auto shadow-xl text-lg bg-green-300 backdrop-blur-md lg:font-semibold isolation-auto border-gray-50 before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-emerald-500 hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-4 py-2 overflow-hidden border-2 rounded-full group"
            >
              Login
              <svg
                className="w-8 h-8 justify-end group-hover:rotate-90 group-hover:bg-gray-50 text-gray-50 ease-linear duration-300 rounded-full border border-gray-700 group-hover:border-none p-2 rotate-45"
                viewBox="0 0 16 19"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
                  className="fill-gray-800 group-hover:fill-gray-800"
                ></path>
              </svg>
            </button>
          </form>

          <div className="my-4 text-center">or</div>
          <button className="w-full flex items-center justify-center gap-2 bg-white text-black py-2 rounded-[10px] hover:scale-105 hover:shadow-md transition-all duration-300">
            <FaGoogle /> Login with Google
          </button>
          <p className="mt-4 text-center text-sm text-gray-400">
            Don't Have an Account? <a href="/register" className="text-blue-400 hover:underline">Register</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
