import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authRouter from './routes/authroutes.js';
import portfolioRoutes from './routes/portfolioRoutes.js';
import axios from "axios";
import { getCoinData } from "./utils/getCoinPrice.js";
import watchlistRouter from "./routes/watchlistroute.js";
import TransactionRouter from "./routes/transactionRoute.js";

const app = express();
const port = process.env.PORT || 4000;
const coinCache={};
const CACHE_DURATION=5*60*1000;
// Connect to DB
connectDB();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// Routers
app.use('/api/auth', authRouter);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/watchlist',watchlistRouter);
app.use('/api/transactions',TransactionRouter);

// Test Route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Frontend connected to Backend successfully!' });
});

// Root Route
app.get('/', (req, res) => res.send("API working"));


// ✅ Route: Get coin by symbol
app.get('/api/coin/:id', async (req, res) => {
  const id = req.params.id.toLowerCase();
  const now = Date.now();
  if (coinCache[id] && now - coinCache[id].timestamp < CACHE_DURATION) {
    return res.json(coinCache[id].data);
  }
  try {
    const { currentPrice, sparkline } = await getCoinData(id);

    if (!currentPrice) {
      return res.status(404).json({ error: 'No price data for this coin' });
    }

    const { data: coinInfo } = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}`);
    const result = {
      id: coinInfo.id,
      name: coinInfo.name,
      symbol: coinInfo.symbol,
      image: coinInfo.image?.large || coinInfo.image?.thumb || "",
      currentPrice,
      sparkline,
      priceChangePercentage24h: coinInfo.market_data?.price_change_percentage_24h ?? 0,
    };
    coinCache[id] = { data: result, timestamp: now };
    res.json(result);
    console.log(`✅ Coin data sent for ${id}`);
  } catch (error) {
    console.error("❌ Error fetching coin data:", error.message);
    res.status(404).json({ error: "Coin not found" });
  }
});


// ✅ Global Market Stats with Caching
let globalCache = { data: null, lastFetched: null };
const globalCacheDuration = 60 * 1000; // 60 seconds

app.get("/api/global", async (req, res) => {
  const now = Date.now();
  if (globalCache.data && now - globalCache.lastFetched < globalCacheDuration) {
    console.log("🔁 Returning cached global stats");
    return res.json(globalCache.data);
  }

  try {
    const response = await axios.get("https://api.coingecko.com/api/v3/global");
    globalCache = {
      data: response.data,
      lastFetched: now,
    };
    console.log("✅ Fetched fresh global stats");
    res.json(response.data);
  } catch (error) {
    console.error("❌ Error fetching global stats:", error.message);
    res.status(500).json({ error: "Failed to fetch global stats" });
  }
});


// ✅ Market Data with Currency-aware Caching
let marketCache = {}; // { usd: { data, lastFetched }, inr: {...}, etc. }
const marketCacheDuration = 60 * 1000; // 60 seconds

app.get("/api/market", async (req, res) => {
  const now = Date.now();
  const currency = req.query.vs_currency || "usd";

  // Return cached response if available and fresh
  if (
    marketCache[currency] &&
    now - marketCache[currency].lastFetched < marketCacheDuration
  ) {
    console.log(`🔁 Returning cached market data for ${currency.toUpperCase()}`);
    return res.json(marketCache[currency].data);
  }

  try {
    const response = await axios.get("https://api.coingecko.com/api/v3/coins/markets", {
      params: {
        vs_currency: currency,
        order: "market_cap_desc",
        per_page: 10,
        page: 1,
        sparkline: true,
        price_change_percentage: "1h,24h,7d",
      },
    });

    // Store response in cache
    marketCache[currency] = {
      data: response.data,
      lastFetched: now,
    };

    console.log(`✅ Fetched fresh market data for ${currency.toUpperCase()}`);
    res.json(response.data);
  } catch (error) {
    if (error.response?.status === 422) {
      return res.status(422).json({ error: "Invalid currency symbol" });
    }
    if (error.code === 'ETIMEDOUT') {
      return res.status(504).json({ error: "Request timed out. Try again later." });
    }
    console.error(`❌ Error fetching market data (${currency}):`, error.message);
    res.status(500).json({ error: "Failed to fetch market data" });
  }
});


// Start Server
app.listen(port, () => console.log(`🚀 Server started on PORT: ${port}`));
