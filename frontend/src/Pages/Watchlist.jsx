import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Loader2, Trash } from "lucide-react";
import { AuthContext } from "../Components/AuthContext"; // adjust path if needed

const WatchlistPage = () => {
  const { currentUser } = useContext(AuthContext); // <-- useContext here
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWatchlist = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/watchlist", 
        { withCredentials: true,
          headers: {
            Authorization: `Bearer ${currentUser?.token}`,
          },
        });
      setWatchlist(Array.isArray(res.data) ? res.data : []);
      console.log("Watchlist response:", res.data);
    } catch (err) {
      toast.error("Failed to load watchlist.");
      setWatchlist([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (coinId) => {
    try {
      await axios.delete(`http://localhost:4000/api/watchlist/remove/${coinId}`, 
        { withCredentials: true,
          headers: {
            Authorization: `Bearer ${currentUser?.token}`,
          },
        });
      setWatchlist((prev) => prev.filter((coin) => coin.coinId !== coinId));
      toast.success("Coin removed from watchlist");
    } catch (err) {
      toast.error("Failed to remove coin.");
    }
  };

  useEffect(() => {
    fetchWatchlist();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto ">
      <h1 className="text-3xl text-white font-bold mb-6">📌 Your Watchlist</h1>

      {loading ? (
        <div className="flex justify-center items-center">
          <Loader2 className="animate-spin h-6 w-6" />
        </div>
      ) : watchlist.length === 0 ? (
        <p className="text-gray-500">Your watchlist is empty. Add some coins to track!</p>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {watchlist.map((coin) => (
            <CoinCard key={coin.coinId} coinId={coin.coinId} onRemove={handleRemove} />
          ))}
        </div>
      )}
    </div>
  );
};

const CoinCard = ({ coinId, onRemove }) => {
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:4000/api/coin/${coinId}`)
      .then((res) => setCoin(res.data))
      .catch(() => setCoin(null))
      .finally(() => setLoading(false));
  }, [coinId]);

  if (loading) {
    return (
      <div className="p-4 rounded-lg shadow border flex justify-center items-center h-32 bg-gradient-to-br from-gray-800 to-gray-900">
        <Loader2 className="animate-spin h-5 w-5 text-gray-400" />
      </div>
    );
  }

  if (!coin) {
    return (
      <div className="p-4 rounded-lg shadow border text-center text-red-500 bg-gradient-to-br from-red-900 to-red-800">
        Failed to load coin data.
      </div>
    );
  }

  const priceChange = coin.priceChangePercentage24h ?? 0; // fallback
  const priceChangeColor = priceChange >= 0 ? "text-green-400" : "text-red-400";

  return (
    <div className="p-5 rounded-2xl border border-transparent bg-gradient-to-br from-gray-800 via-gray-900 to-black shadow-md 
                    hover:shadow-xl hover:scale-[1.03] hover:border-white transition-all duration-300 ease-in-out ">
      {/* Top Row */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <img
            src={coin.image}
            alt={coin.symbol}
            className="h-12 w-12 rounded-full border border-gray-700 shadow-md"
          />
          <div>
            <h2 className="font-semibold text-white text-lg">{coin.name}</h2>
            <p className="text-gray-400 text-sm">{coin.symbol.toUpperCase()}</p>
          </div>
        </div>
        <button
          onClick={() => onRemove(coinId)}
          className="text-red-500 hover:text-red-400 transition-colors"
        >
          <Trash size={18} />
        </button>
      </div>

      {/* Price Section */}
      <div>
        <p className="text-xl font-bold text-white">
          ${coin.currentPrice?.toLocaleString() ?? "N/A"}
        </p>
        <p className={`text-sm font-medium ${priceChangeColor}`}>
          {priceChange >= 0 ? "▲" : "▼"} {priceChange.toFixed(2)}%
        </p>
      </div>
    </div>
  );
};


export default WatchlistPage;