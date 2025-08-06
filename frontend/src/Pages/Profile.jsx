import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../Components/AuthContext";

const Profile = () => {
  const { currentUser } = useContext(AuthContext);

  const [portfolio, setPortfolio] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser?.token) return;

    const fetchAllData = async () => {
      try {
        const [portfolioRes, watchlistRes, transactionRes] = await Promise.all([
          axios.get("http://localhost:4000/api/portfolio", {
            headers: { Authorization: `Bearer ${currentUser.token}` },
          }),
          axios.get("http://localhost:4000/api/watchlist", {
            headers: { Authorization: `Bearer ${currentUser.token}` },
          }),
          axios.get("http://localhost:4000/api/transactions", {
            headers: { Authorization: `Bearer ${currentUser.token}` },
          }),
        ]);

        setPortfolio(portfolioRes.data.coins || []);
        setWatchlist(watchlistRes.data || []);
        setTransactions(transactionRes.data || []);
      } catch (err) {
        console.error("Error loading profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [currentUser]);

  if (loading) {
    return <p className="text-center text-gray-300 mt-10">Loading profile...</p>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-800 via-indigo-900 to-purple-900 p-6 flex flex-col lg:flex-row gap-6">
      
      {/* Left Profile Card */}
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full lg:w-1/3 flex flex-col items-center text-center">
        <img
          src={
            currentUser?.avatar ||
            `https://ui-avatars.com/api/?name=${currentUser?.name || "User"}&background=6b46c1&color=fff`
          }
          alt="User Avatar"
          className="w-28 h-28 rounded-full border-4 border-purple-400 shadow-md"
        />
        <h2 className="mt-4 text-xl font-bold text-gray-800">{currentUser?.name || "N/A"}</h2>
        <p className="text-gray-500">{currentUser?.email || "N/A"}</p>
        <p className="text-gray-400 text-sm">
          Joined: {currentUser?.createdAt ? new Date(currentUser.createdAt).toLocaleDateString() : "N/A"}
        </p>

        {/* Social Icons */}
        <div className="flex space-x-4 mt-4">
          <a href="#" className="text-purple-500 hover:text-purple-700 transition"><i className="fab fa-twitter text-xl"></i></a>
          <a href="#" className="text-purple-500 hover:text-purple-700 transition"><i className="fab fa-linkedin text-xl"></i></a>
          <a href="#" className="text-purple-500 hover:text-purple-700 transition"><i className="fab fa-github text-xl"></i></a>
        </div>

        <button className="mt-6 px-6 py-2 bg-purple-500 text-white rounded-full hover:bg-purple-600 shadow-md transition">
          Edit Profile
        </button>
      </div>

      {/* Right Content */}
      <div className="flex-1 space-y-6">
        
        {/* Portfolio */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">💼 My Portfolio</h2>
          {portfolio.length === 0 ? (
            <p className="text-gray-500">No coins in portfolio.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-500 border-b">
                    <th className="p-3">Coin</th>
                    <th className="p-3">Quantity</th>
                    <th className="p-3">Avg Buy Price</th>
                    <th className="p-3">Current Price</th>
                    <th className="p-3">Profit/Loss</th>
                  </tr>
                </thead>
                <tbody>
                  {portfolio.map((coin) => (
                    <tr key={coin._id} className="border-t hover:bg-gray-50 transition">
                      <td className="p-3">{coin.name} ({coin.symbol.toUpperCase()})</td>
                      <td className="p-3">{coin.quantity}</td>
                      <td className="p-3">${coin.avgBuyPrice}</td>
                      <td className="p-3">{coin.currentPrice ? `$${coin.currentPrice}` : "—"}</td>
                      <td className={`p-3 font-semibold ${coin.profitOrLoss > 0 ? "text-green-500" : coin.profitOrLoss < 0 ? "text-red-500" : "text-gray-500"}`}>
                        {coin.profitOrLoss !== null ? `$${coin.profitOrLoss.toFixed(2)}` : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Watchlist */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">⭐ Watchlist</h2>
          {watchlist.length === 0 ? (
            <p className="text-gray-500">Your watchlist is empty.</p>
          ) : (
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {watchlist.map((coin) => (
                <li key={coin._id} className="bg-gray-100 p-3 rounded-lg text-center shadow hover:bg-gray-200 transition">
                  {coin.name} ({coin.symbol ? coin.symbol.toUpperCase() : "N/A"})
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Transactions */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📜 Recent Transactions</h2>
          {transactions.length === 0 ? (
            <p className="text-gray-500">No transactions found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-500 border-b">
                    <th className="p-3">Coin</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Quantity</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.slice(0, 5).map((tx) => (
                    <tr key={tx._id} className="border-t hover:bg-gray-50 transition">
                      <td className="p-3">{tx.name} ({tx.symbol ? tx.symbol.toUpperCase() : "N/A"})</td>
                      <td className={`p-3 font-semibold ${tx.type === "buy" ? "text-green-500" : "text-red-500"}`}>
                        {tx.type}
                      </td>
                      <td className="p-3">{tx.amount}</td>
                      <td className="p-3">${tx.price}</td>
                      <td className="p-3">{new Date(tx.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Profile;
