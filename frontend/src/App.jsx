import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Hero from './Pages/Hero';
import Login from './Pages/Login';
import Register from './Pages/Register';
import { ToastContainer } from 'react-toastify';
import Dashboard from './Pages/Dashboard';
import Portfolio from './Pages/Portfolio';
import Watchlist from './Pages/Watchlist';
import TransactionHistory from './Pages/Transaction';
import Profile from './Pages/Profile';

const App = () => {
  const location = useLocation();

  // Hide navbar only on login & register pages
  const hideNavbarPaths = ['/login', '/register'];
  const showNavbar = !hideNavbarPaths.includes(location.pathname);

  return (
    <div className="bg-gradient-to-br from-[#1B1A2c] via-[#1B1A2c] to-[#1B1A2C] min-h-screen">
      {showNavbar && <Navbar />}
      <ToastContainer />
      
        <div className={showNavbar ? 'pt-20':""}>
          <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/transactions" element={<TransactionHistory />} />
        <Route path="/profile" element={<Profile/>}/>
      </Routes>
        </div>
      
    </div>
  );
};

export default App;
