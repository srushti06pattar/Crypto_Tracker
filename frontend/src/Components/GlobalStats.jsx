import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaCoins, FaChartPie, FaBitcoin, FaEthereum, FaExchangeAlt } from "react-icons/fa";

const GlobalStats = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/global")
      .then((res) => setStats(res.data.data))
      .catch((err) => console.error(err));
  }, []);

  if (!stats) return <p className="text-white">Loading...</p>;

  return (
    <div className="bg-gray-800 text-white p-4 rounded-lg mb-6">
      <h2 className="text-2xl font-bold mb-4">🌐 Global Crypto Stats</h2>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="flex items-center gap-2">
          <FaCoins className="text-yellow-400" />
          Total Coins: {stats.active_cryptocurrencies}
        </div>
        <div className="flex items-center gap-2">
          <FaChartPie className="text-pink-400" />
          Total Market Cap: ${stats.total_market_cap.usd.toLocaleString()}
        </div>
        <div className="flex items-center gap-2">
          <FaExchangeAlt className="text-green-400" />
          24h Volume: ${stats.total_volume.usd.toLocaleString()}
        </div>
        <div className="flex items-center gap-2">
          <FaBitcoin className="text-orange-400" />
          BTC Dominance: {stats.market_cap_percentage.btc.toFixed(2)}%
        </div>
        <div className="flex items-center gap-2">
          <FaEthereum className="text-blue-400" />
          ETH Dominance: {stats.market_cap_percentage.eth.toFixed(2)}%
        </div>
      </div>
    </div>
  );
};

export default GlobalStats;
