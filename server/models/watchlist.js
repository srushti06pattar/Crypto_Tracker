// models/watchlist.js
import mongoose from "mongoose";

const coinSchema = new mongoose.Schema({
  coinId: { type: String, required: true },
  name: { type: String, required: true },
});

const watchlistSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  coins: [coinSchema],
});

export default mongoose.model("Watchlist", watchlistSchema);
