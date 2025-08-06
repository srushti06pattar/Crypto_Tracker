import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="w-60 h-full bg-gray-900 text-white fixed p-4">
      <h1 className="text-xl font-bold mb-6">Bitfolio</h1>
      <ul className="space-y-4">
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/portfolio">Portfolio</Link></li>
        <li><Link to="/watchlist">Watchlist</Link></li>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/transactions">Transaction</Link></li>
      </ul>
    </aside>
  );
};

export default Sidebar;
