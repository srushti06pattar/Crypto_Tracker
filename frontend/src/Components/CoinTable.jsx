import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import { AuthContext } from "./AuthContext";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip);

const CoinTable = () => {
  const [coins, setCoins] = useState([]);
  const [currency, setCurrency] = useState("usd");
  const [searchTerm, setSearchTerm] = useState("");
  const { currentUser } = useContext(AuthContext);

  const fetchCoins = async () => {
    try {
      const res = await axios.get(
        `http://localhost:4000/api/market?vs_currency=${currency}`,
        { withCredentials: true }
      );
      setCoins(res.data);
    } catch (err) {
      console.error("❌ Error fetching coins:", err.message);
    }
  };

  useEffect(() => {
    fetchCoins();
  }, [currency]);

  const handleAddToWatchlist = async (coin) => {
    try {
      await axios.post(
        "http://localhost:4000/api/watchlist/add",
        {
          coinId: coin.id,
          name: coin.name,
        },
        {
          withCredentials: true,
          headers: { Authorization: `Bearer ${currentUser?.token}` },
        }
      );
      alert("✅ Coin added to watchlist");
    } catch (err) {
      console.error("❌ Error adding to watchlist:", err.message);
      alert("Failed to add to watchlist");
    }
  };

  const filteredCoins = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currencySymbols = { usd: "$", inr: "₹", eur: "€" };

  return (
    <div className="p-6 overflow-x-auto">
      <h2 className="text-2xl font-semibold mb-4 text-center text-gray-800">
        📊 Top Coins
      </h2>

      {/* Search + Currency Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
        <input
          type="text"
          placeholder="🔍 Search by coin or symbol..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 border rounded-lg w-full md:w-1/3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="p-2 border rounded-lg w-full md:w-1/4 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="usd">USD ($)</option>
          <option value="inr">INR (₹)</option>
          <option value="eur">EUR (€)</option>
        </select>
      </div>

      <table className="min-w-full bg-white rounded-lg shadow-lg overflow-hidden">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            {["#", "Coin", "Price", "1h %", "24h %", "7d %", "Volume", "Market Cap", "Chart", "Actions"].map((head) => (
              <th key={head} className="px-4 py-3 text-left font-semibold">
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredCoins.map((coin, index) => (
            <tr
              key={coin.id}
              className="border-t hover:bg-gray-50 transition-colors"
            >
              <td className="px-4 py-3">{index + 1}</td>
              <td className="px-4 py-3 flex items-center gap-2">
                <img src={coin.image} alt={coin.name} className="w-6 h-6" />
                <div>
                  <p className="font-medium">{coin.name}</p>
                  <p className="text-xs text-gray-500">
                    {coin.symbol.toUpperCase()}
                  </p>
                </div>
              </td>
              <td className="px-4 py-3">
                {currencySymbols[currency]}
                {coin.current_price.toLocaleString()}
              </td>
              {[
                coin.price_change_percentage_1h_in_currency,
                coin.price_change_percentage_24h_in_currency,
                coin.price_change_percentage_7d_in_currency,
              ].map((change, idx) => (
                <td
                  key={idx}
                  className={`px-4 py-3 ${
                    change > 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {change?.toFixed(2)}%
                </td>
              ))}
              <td className="px-4 py-3">
                {currencySymbols[currency]}
                {coin.total_volume.toLocaleString()}
              </td>
              <td className="px-4 py-3">
                {currencySymbols[currency]}
                {coin.market_cap.toLocaleString()}
              </td>
              <td className="px-4 py-3 w-32">
  {coin.sparkline_in_7d?.price ? (() => {
    const prices = coin.sparkline_in_7d.price;
    const firstValue = prices[0];
    const lastValue = prices[prices.length - 1];
    const isUp = lastValue > firstValue;
    const lineColor = isUp ? "#16A34A" : "#DC2626"; // green or red

    return (
      <Line
        data={{
          labels: prices.map((_, i) => i),
          datasets: [
            {
              data: prices,
              borderColor: lineColor,
              borderWidth: 1.5,
              pointRadius: 0,
              tension: 0.2,
            },
          ],
        }}
        options={{
          elements: { point: { radius: 0 } },
          scales: { x: { display: false }, y: { display: false } },
          plugins: {
            legend: { display: false },
            tooltip: {
              callbacks: {
                label: (context) => {
                  const value = context.parsed.y;
                  const profitLossPercent =
                    ((value - firstValue) / firstValue) * 100;
                  return [
                    `Price: ${currencySymbols[currency]}${value.toFixed(2)}`,
                    `Change: ${profitLossPercent.toFixed(2)}%`,
                  ];
                },
              },
            },
          },
        }}
      />
    );
  })() : (
    <p className="text-sm text-gray-400">No data</p>
  )}
</td>

              <td className="px-4 py-3">
                <button
                  onClick={() => handleAddToWatchlist(coin)}
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90 text-white px-3 py-1 rounded-lg text-sm transition"
                >
                  ➕ Watchlist
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CoinTable;
