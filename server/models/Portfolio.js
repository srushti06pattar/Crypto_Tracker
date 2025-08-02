import mongoose from 'mongoose';

const coinSchema = new mongoose.Schema({
  coinId: String,
  symbol: String,
  name: String,
  quantity: Number,
  avgBuyPrice: Number,
});

const portfolioSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  coins: [coinSchema],
});

export default mongoose.model('Portfolio', portfolioSchema);
