import React, { useEffect, useState } from "react";
import axios from "axios";

const GlobalStats = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axios
     .get("http://localhost:4000/api/global")
      .then((res) => setStats(res.data.data))
        .catch(err => console.error(err));
  }, []);

  if (!stats) return <p className="text-white">Loading...</p>;

  return (
    <div className="bg-gray-800 text-white p-4 rounded-lg mb-6">
      <h2 className="text-2xl font-bold mb-4">🌐 Global Crypto Stats</h2>
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div>Total Coins: {stats.active_cryptocurrencies}</div>
        <div>Total Market Cap: ${stats.total_market_cap.usd.toLocaleString()}</div>
        <div>24h Volume: ${stats.total_volume.usd.toLocaleString()}</div>
        <div>BTC Dominance: {stats.market_cap_percentage.btc.toFixed(2)}%</div>
        <div>ETH Dominance: {stats.market_cap_percentage.eth.toFixed(2)}%</div>
      </div>
    </div>
  );
};

export default GlobalStats;
