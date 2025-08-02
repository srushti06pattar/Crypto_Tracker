import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);

const CoinTable = () => {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState("");
  const [currency, setCurrency] = useState("usd");
  const [page, setPage] = useState(1);

  const currentsymbol = {
    usd: "$",
    eur: "€",
    inr: "₹",
  };

  useEffect(() => {
    axios
      .get(`http://localhost:4000/api/market`, {
        params: {
          vs_currency: currency,
          order: "market_cap_desc",
          per_page: 10,
          page,
          sparkline: true,
          price_change_percentage: "1h,24h,7d",
        },
        withCredentials: true,
      })
      .then((res) => setCoins(res.data))
      .catch((err) => console.error("❌ Error:", err.message));
  }, [page, currency,search]);

  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Market Overview</h2>
        <div className="flex gap-4 items-center">
          <select
            className="border border-gray-300 px-3 py-2 rounded-md text-sm"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option value="usd">USD ($)</option>
            <option value="eur">EUR (€)</option>
            <option value="inr">INR (₹)</option>
          </select>
          <input
            type="text"
            placeholder="Search by name or symbol"
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 w-72"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg shadow">
        <table className="min-w-full bg-white divide-y divide-gray-200 text-sm text-gray-700">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Coin</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-left">1h %</th>
              <th className="px-4 py-3 text-left">24h %</th>
              <th className="px-4 py-3 text-left">7d %</th>
              <th className="px-4 py-3 text-left">Volume</th>
              <th className="px-4 py-3 text-left">Market Cap</th>
              <th className="px-4 py-3 text-left">Chart</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredCoins.map((coin, index) => (
              <tr key={coin.id} className="hover:bg-gray-50 transition">
                <td className="px-4 py-3">{index + 1 + (page - 1) * 10}</td>
                <td className="px-4 py-3 flex items-center gap-2">
                  <img src={coin.image} alt={coin.name} className="w-5 h-5" />
                  {coin.name} ({coin.symbol.toUpperCase()})
                </td>
                <td className="px-4 py-3">
                  {currentsymbol[currency]}{coin.current_price.toLocaleString()}
                </td>
                <td className={`px-4 py-3 ${coin.price_change_percentage_1h_in_currency > 0 ? "text-green-600" : "text-red-600"}`}>
                  {coin.price_change_percentage_1h_in_currency?.toFixed(2)}%
                </td>
                <td className={`px-4 py-3 ${coin.price_change_percentage_24h_in_currency > 0 ? "text-green-600" : "text-red-600"}`}>
                  {coin.price_change_percentage_24h_in_currency?.toFixed(2)}%
                </td>
                <td className={`px-4 py-3 ${coin.price_change_percentage_7d_in_currency > 0 ? "text-green-600" : "text-red-600"}`}>
                  {coin.price_change_percentage_7d_in_currency?.toFixed(2)}%
                </td>
                <td className="px-4 py-3">
                  {currentsymbol[currency]}{coin.total_volume.toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  {currentsymbol[currency]}{coin.market_cap.toLocaleString()}
                </td>
                <td className="px-4 py-3 w-40">
                  <Line
                    data={{
                      labels: coin.sparkline_in_7d.price.map((_, i) => i),
                      datasets: [
                        {
                          data: coin.sparkline_in_7d.price,
                          borderColor: "rgba(75, 192, 192, 1)",
                          borderWidth: 1,
                          fill: false,
                          pointRadius: 0,
                        },
                      ],
                    }}
                    options={{
                      plugins: {
                        legend: { display: false },
                      },
                      scales: {
                        x: { display: false },
                        y: { display: false },
                      },
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {/* <div className="flex justify-center mt-6">
        <button
          className="px-4 py-2 bg-indigo-500 text-white rounded-l hover:bg-indigo-600 disabled:opacity-50"
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        >
          Prev
        </button>
        <span className="px-4 py-2 bg-gray-100 border border-l-0 border-r-0">
          Page {page}
        </span>
        <button
          className="px-4 py-2 bg-indigo-500 text-white rounded-r hover:bg-indigo-600"
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div> */}
    </div>
  );
};

export default CoinTable;
