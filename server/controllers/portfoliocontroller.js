import Portfolio from '../models/Portfolio.js';
import { getCoinData } from '../utils/getCoinPrice.js';

// ✅ GET /api/portfolio - Get user's portfolio with live prices and profit/loss
export const getPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user.id });
    if (!portfolio) return res.json({ coins: [] });

    const coinsWithDetails = await Promise.all(
      portfolio.coins.map(async (coin) => {
        const { currentPrice, sparkline } = await getCoinData(coin.coinId);

        const profitOrLoss =
          currentPrice !== null
            ? Number(((currentPrice - coin.avgBuyPrice) * coin.quantity).toFixed(2))
            : null;

        return {
          ...coin._doc,
          currentPrice,
          profitOrLoss,
          sparkline,
        };
      })
    );

    res.json({
      userId: portfolio.userId,
      coins: coinsWithDetails,
    });
  } catch (err) {
    console.error('Error in getPortfolio:', err.message);
    res.status(500).json({ error: 'Failed to fetch portfolio' });
  }
};

// ✅ POST /api/portfolio - Add or update a coin in the portfolio
export const addCoin = async (req, res) => {
  const { coinId, symbol, name, quantity, avgBuyPrice } = req.body;

  try {
    let portfolio = await Portfolio.findOne({ userId: req.user.id });

    if (!portfolio) {
      portfolio = new Portfolio({ userId: req.user.id, coins: [] });
    }

    const existing = portfolio.coins.find((c) => c.coinId === coinId);

    if (existing) {
      const totalQty = existing.quantity + quantity;
      existing.avgBuyPrice =
        ((existing.avgBuyPrice * existing.quantity) + (avgBuyPrice * quantity)) / totalQty;
      existing.quantity = totalQty;
    } else {
      portfolio.coins.push({ coinId, symbol, name, quantity, avgBuyPrice });
    }

    await portfolio.save();
    res.json({ message: 'Coin added/updated', portfolio });
  } catch (err) {
    console.error('Error in addCoin:', err.message);
    res.status(500).json({ error: 'Failed to add coin' });
  }
};

// ✅ DELETE /api/portfolio/:coinId - Remove a coin from portfolio
export const deleteCoin = async (req, res) => {
  const { coinId } = req.params;

  try {
    const portfolio = await Portfolio.findOne({ userId: req.user.id });
    if (!portfolio) return res.status(404).json({ error: 'Portfolio not found' });

    portfolio.coins = portfolio.coins.filter((c) => c.coinId !== coinId);
    await portfolio.save();

    res.json({ message: 'Coin removed' });
  } catch (err) {
    console.error('Error in deleteCoin:', err.message);
    res.status(500).json({ error: 'Failed to remove coin' });
  }
};
