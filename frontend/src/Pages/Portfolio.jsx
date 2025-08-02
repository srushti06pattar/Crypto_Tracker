import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../Components/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  LineElement,
  PointElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const Portfolio = () => {
  const { currentUser, logout } = useContext(AuthContext);
  const [coins, setCoins] = useState([]);
  const [formData, setFormData] = useState({
    symbol: '',
    quantity: '',
    avgBuyPrice: '',
  });
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      localStorage.removeItem('user');
      window.location.href = '/login';
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  if (!currentUser?.token) {
    return <p className="text-red-500 p-4">Please log in to view your portfolio.</p>;
  }

  const fetchPortfolio = async () => {
    try {
      const res = await axios.get('http://localhost:4000/api/portfolio', {
        headers: {
          Authorization: `Bearer ${currentUser?.token}`,
        },
      });
      setCoins(res.data.coins);
    } catch (err) {
      console.error('Error fetching portfolio:', err.response?.data || err.message);
    }
  };

  useEffect(() => {
    if (currentUser?.token) {
      fetchPortfolio();
    }
  }, [currentUser]);

  const handleAddCoin = async (e) => {
    e.preventDefault();
    const { symbol, quantity, avgBuyPrice } = formData;
    if (!symbol || !quantity || !avgBuyPrice) return;

    try {
      const res = await axios.get(`http://localhost:4000/api/coin/${symbol}`, {
        headers: {
          Authorization: `Bearer ${currentUser?.token}`,
        },
      });

      const { id, name, symbol: fetchedSymbol } = res.data;

      const payload = {
        coinId: id,
        name,
        symbol: fetchedSymbol,
        quantity: Number(quantity),
        avgBuyPrice: Number(avgBuyPrice),
      };

      await axios.post('http://localhost:4000/api/portfolio', payload, {
        headers: {
          Authorization: `Bearer ${currentUser?.token}`,
        },
      });

      setFormData({ symbol: '', quantity: '', avgBuyPrice: '' });
      fetchPortfolio();
    } catch (err) {
      console.error('Error adding coin:', err.response?.data || err.message);
      alert('Invalid symbol or failed to add coin.');
    }
  };

  const handleRemoveCoin = async (coinId) => {
    try {
      await axios.delete(`http://localhost:4000/api/portfolio/${coinId}`, {
        headers: {
          Authorization: `Bearer ${currentUser?.token}`,
        },
      });
      fetchPortfolio();
    } catch (err) {
      console.error('Error removing coin:', err.response?.data || err.message);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 text-white">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Your Portfolio</h2>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded"
        >
          Logout
        </button>
      </div>

      <form onSubmit={handleAddCoin} className="space-y-4 mb-8">
        <input
          type="text"
          placeholder="Coin ID (e.g., bitcoin)"
          value={formData.symbol}
          onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
          className="w-full px-4 py-2 rounded bg-gray-800"
        />
        <input
          type="number"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
          className="w-full px-4 py-2 rounded bg-gray-800"
        />
        <input
          type="number"
          placeholder="Average Buy Price (USD)"
          value={formData.avgBuyPrice}
          onChange={(e) => setFormData({ ...formData, avgBuyPrice: e.target.value })}
          className="w-full px-4 py-2 rounded bg-gray-800"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded"
        >
          Add Coin
        </button>
      </form>

      {coins.length === 0 ? (
        <p className="text-gray-400">No coins in your portfolio yet.</p>
      ) : (
        <ul className="space-y-4">
          {coins.map((coin) => (
           <div className="w-full sm:w-40 border border-cyan-400 bg-gray-800 p-1 rounded">
             <li
              key={coin._id}
              className="bg-gray-900 p-4 rounded flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center"
            >
              <div className="flex-1">
                <p className="font-semibold">
                  {coin.name} ({coin.symbol.toUpperCase()})
                </p>
                <p className="text-sm text-gray-400">
                  Quantity: {coin.quantity} | Avg Buy: ${coin.avgBuyPrice}
                </p>
                <p className="text-sm text-gray-400">
                  Current Price: ${coin.currentPrice ?? 'N/A'} | P/L:{' '}
                  {coin.currentPrice ? (
                    <span
                      className={
                        coin.currentPrice * coin.quantity - coin.avgBuyPrice * coin.quantity >= 0
                          ? 'text-green-400'
                          : 'text-red-400'
                      }
                    >
                      $
                      {(
                        coin.currentPrice * coin.quantity -
                        coin.avgBuyPrice * coin.quantity
                      ).toFixed(2)}
                    </span>
                  ) : (
                    'N/A'
                  )}
                </p>
              </div>

              <div className="w-full sm:w-40">
                {coin.sparkline && coin.sparkline.length > 0 && (
                  <Line
                    data={{
                      labels: coin.sparkline.map((_, i) => i),
                      datasets: [
                        {
                          data: coin.sparkline,
                          borderColor: 'rgba(0, 255, 204, 1)',
                          borderWidth: 1,
                          fill: false,
                          pointRadius: 0,
                        },
                      ],
                    }}
                    options={{
                      responsive: true,
                      plugins: {
                        legend: { display: false },
                        tooltip: { enabled: false },
                      },
                      scales: {
                        x: { display: false },
                        y: { display: false },
                      },
                    }}
                  />
                )}
              </div>

              <button
                onClick={() => handleRemoveCoin(coin.coinId)}
                className="text-red-500 hover:text-red-600 self-start sm:self-auto"
              >
                Remove
              </button>
            </li>
           </div>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Portfolio;
