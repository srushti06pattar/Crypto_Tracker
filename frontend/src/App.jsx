import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Hero from './Pages/Hero';
import Login from './Pages/Login';
import Register from './Pages/Register';
import { ToastContainer } from 'react-toastify';
import Dashboard from './Pages/Dashboard';
import Portfolio from './Pages/Portfolio';




const App = () => {
  const location = useLocation();

  // Only show Navbar on home page ("/")
  const showNavbar = location.pathname === '/';

  return (
    <div className="bg-gray-950 min-h-screen">
      {showNavbar && <Navbar />}
      <ToastContainer/>
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/login" element={<Login />} />
        <Route path='/navbar' element={<Navbar/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/portfolio' element={<Portfolio/>}/>
      
      </Routes>
    </div>
  );
};

export default App;
