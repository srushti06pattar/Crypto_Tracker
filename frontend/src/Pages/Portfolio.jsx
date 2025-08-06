import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../Components/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Sparklines, SparklinesLine } from "react-sparklines";

const Portfolio = () => {
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [coins, setCoins] = useState([]);
  const [formData, setFormData] = useState({
    symbol: "",
    quantity: "",
    price: "",
    type: "buy",
  });

  const fetchPortfolio = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/portfolio", {
        headers: { Authorization: `Bearer ${currentUser?.token}` },
      });
      setCoins(res.data.coins);
    } catch (err) {
      console.error("Error fetching portfolio:", err);
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  const handleTrade = async (e) => {
    e.preventDefault();
    const { symbol, quantity, price, type } = formData;
    if (!symbol || !quantity || !price) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      const coinRes = await axios.get(
        `http://localhost:4000/api/coin/${symbol}`
      );
      const { id, name, symbol: coinSymbol } = coinRes.data;

      const tradeRes = await axios.post(
        "http://localhost:4000/api/portfolio/trade",
        {
          coinId: id,
          name,
          symbol: coinSymbol,
          quantity: Number(quantity),
          price: Number(price),
          type,
        },
        { headers: { Authorization: `Bearer ${currentUser?.token}` } }
      );

      toast.success(`${type === "buy" ? "Bought" : "Sold"} successfully`);
      setCoins(tradeRes.data.portfolio.coins);
      setFormData({ symbol: "", quantity: "", price: "", type: "buy" });
    } catch (err) {
      toast.error(err.response?.data?.error || "Trade failed");
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 text-white">
      <h2 className="text-3xl font-bold mb-8 text-center">📊 My Portfolio</h2>

      {/* Trade Form */}
      <form
        onSubmit={handleTrade}
        className="space-y-4 mb-10 bg-gray-900/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-gray-800"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Enter Coin ID or Symbol (e.g., bitcoin)"
            value={formData.symbol}
            onChange={(e) =>
              setFormData({ ...formData, symbol: e.target.value.toLowerCase() })
            }
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-emerald-400 outline-none placeholder-gray-500"
          />
          <input
            type="number"
            placeholder="Quantity (e.g., 1.5)"
            value={formData.quantity}
            onChange={(e) =>
              setFormData({ ...formData, quantity: e.target.value })
            }
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-emerald-400 outline-none placeholder-gray-500"
          />
          <input
            type="number"
            placeholder="Price per Coin in USD"
            value={formData.price}
            onChange={(e) =>
              setFormData({ ...formData, price: e.target.value })
            }
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-emerald-400 outline-none placeholder-gray-500"
          />
          <select
            value={formData.type}
            onChange={(e) =>
              setFormData({ ...formData, type: e.target.value })
            }
            className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-emerald-400 outline-none text-gray-300"
          >
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
          </select>
        </div>
        <button className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 py-3 rounded-lg font-semibold shadow-md transition-all duration-300">
          {formData.type === "buy" ? "Buy Coin" : "Sell Coin"}
        </button>
      </form>

      {/* Portfolio Table */}
      {coins.length === 0 ? (
        <p className="text-gray-400 text-center">No coins in portfolio yet</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-800 shadow-lg">
          <table className="w-full text-left bg-gray-900/70 backdrop-blur-md">
            <thead>
              <tr className="text-gray-400 border-b border-gray-800">
                <th className="p-4">Coin</th>
                <th className="p-4">Quantity</th>
                <th className="p-4">Avg Buy Price</th>
                <th className="p-4">Current Price</th>
                <th className="p-4">Profit / Loss</th>
                <th className="p-4">Trend (7d)</th>
              </tr>
            </thead>
            <tbody>
              {coins.map((coin) => {
                const profitLossColor =
                  coin.profitOrLoss > 0
                    ? "text-green-400"
                    : coin.profitOrLoss < 0
                    ? "text-red-400"
                    : "text-gray-300";
                return (
                  <tr
                    key={coin._id}
                    className="border-t border-gray-800 hover:bg-gray-800/40 transition-all"
                  >
                    <td className="p-4 font-medium">
                      {coin.name} ({coin.symbol.toUpperCase()})
                    </td>
                    <td className="p-4">{coin.quantity}</td>
                    <td className="p-4">${coin.avgBuyPrice}</td>
                    <td className="p-4">
                      {coin.currentPrice ? `$${coin.currentPrice}` : "—"}
                    </td>
                    <td className={`p-4 font-semibold ${profitLossColor}`}>
                      {coin.profitOrLoss !== null &&
                      coin.profitOrLoss !== undefined
                        ? `$${coin.profitOrLoss.toFixed(2)}`
                        : "—"}
                    </td>
                    <td className="p-4">
                      {coin.sparkline && coin.sparkline.length > 0 ? (
                        <Sparklines
                          data={coin.sparkline}
                          svgWidth={100}
                          svgHeight={30}
                          margin={2}
                        >
                          <SparklinesLine
                            color={coin.profitOrLoss >= 0 ? "#10B981" : "#EF4444"}
                            style={{ fill: "none", strokeWidth: 2 }}
                          />
                        </Sparklines>
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Navigate to Transactions */}
      <div className="text-center mt-8">
        <button
          onClick={() => navigate("/transactions")}
          className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 py-2 px-6 rounded-lg shadow-md transition-all duration-300"
        >
          View Transaction History
        </button>
      </div>
    </div>
  );
};

export default Portfolio;
