// controllers/watchlistController.js
import Watchlist from "../models/watchlist.js";

// GET /api/watchlist
export const getWatchlist = async (req, res) => {
  try {
    const watchlist = await Watchlist.findOne({ user: req.userId });
    res.json(watchlist?.coins || []);
  } catch (err) {
    console.error("❌ Error getting watchlist:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};

// POST /api/watchlist/add
// controllers/watchlistController.js
export const addCoinToWatchlist = async (req, res) => {
  console.log("BODY:", req.body);
  const { coinId, name } = req.body;

  try {
    let watchlist = await Watchlist.findOne({ user: req.userId });

     if (!coinId) {
    return res.status(400).json({ error: "coinId is required" });
  }
  if (!name) {
  return res.status(400).json({ error: "name is required" });
}

    if (!watchlist) {
      watchlist = new Watchlist({
        user: req.userId,
        coins: [{ coinId, name }],
      });
    } else {
      // Check if coin is already in watchlist
      const alreadyExists = watchlist.coins.some(c => c.coinId === coinId);
      if (!alreadyExists) {
        watchlist.coins.push({ coinId, name });
      }
    }

    await watchlist.save();
    res.json({ message: "✅ Coin added to watchlist", coins: watchlist.coins });
  } catch (err) {
    console.error("❌ Error adding coin:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};



// DELETE /api/watchlist/remove/:coinId
export const removeCoinFromWatchlist = async (req, res) => {
  const { coinId } = req.params;
  try {
    const watchlist = await Watchlist.findOne({ user: req.userId });
    if (!watchlist) {
      return res.status(404).json({ error: "Watchlist not found" });
    }

    watchlist.coins = watchlist.coins.filter(
      (coin) => coin.coinId !== coinId
    );

    await watchlist.save();
    res.json({ message: "🗑️ Coin removed from watchlist", coins: watchlist.coins });
  } catch (err) {
    console.error("❌ Error removing coin:", err.message);
    res.status(500).json({ error: "Server error" });
  }
};
