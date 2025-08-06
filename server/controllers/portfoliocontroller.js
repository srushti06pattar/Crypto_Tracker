import Portfolio from '../models/Portfolio.js';
import Transaction from '../models/Transactionmodel.js';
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

// ✅ POST /api/portfolio/trade - Buy or sell a coin
export const tradeCoin = async (req, res) => {
  const { coinId, symbol, name, quantity, price, type } = req.body;

  if (!coinId || !symbol || !name || !quantity || !price || !type) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    let portfolio = await Portfolio.findOne({ userId: req.user.id });
    if (!portfolio) {
      portfolio = new Portfolio({ userId: req.user.id, coins: [] });
    }

    // ✅ Include name & symbol in Transaction
    const transaction = new Transaction({
      userId: req.user.id,
      coinId,
      symbol,
      name,
      type,
      amount: quantity,
      price,
    });
    await transaction.save();

    const existing = portfolio.coins.find((c) => c.coinId === coinId);

    if (type === 'buy') {
      if (existing) {
        const totalQty = existing.quantity + quantity;
        existing.avgBuyPrice =
          ((existing.avgBuyPrice * existing.quantity) + (price * quantity)) / totalQty;
        existing.quantity = totalQty;
      } else {
        portfolio.coins.push({ coinId, symbol, name, quantity, avgBuyPrice: price });
      }
    } 
    else if (type === 'sell') {
      if (!existing) {
        return res.status(400).json({ error: 'Coin not in portfolio' });
      }
      if (existing.quantity < quantity) {
        return res.status(400).json({ error: 'Not enough quantity to sell' });
      }

      existing.quantity -= quantity;

      if (existing.quantity === 0) {
        portfolio.coins = portfolio.coins.filter((c) => c.coinId !== coinId);
      }
    }

    await portfolio.save();

    res.json({ 
      message: `${type} transaction completed`, 
      portfolio, 
      transaction  // ✅ Return transaction too
    });
  } catch (err) {
    console.error('Error in tradeCoin:', err.message);
    res.status(500).json({ error: 'Failed to process trade' });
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
