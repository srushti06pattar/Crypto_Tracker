import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authRouter from './routes/authroutes.js';
import portfolioRoutes from './routes/portfolioRoutes.js';
import axios from "axios"; // Make sure axios is imported
import https from 'https'; // ✅ Correct module

const httpsAgent = new https.Agent({
  family: 4, // Force IPv4
  timeout:5000,
});

const app = express();
const port = process.env.PORT || 4000;

connectDB();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

// API Endpoints
app.get('/', (req, res) => res.send("API working"));
app.use('/api/auth', authRouter);
app.use('/api/portfolio', portfolioRoutes);

app.get('/api/test', (req, res) => {
  res.json({ message: 'Frontend connected to Backend successfully!' });
});
// Proxy to fetch coin data from CoinGecko (e.g. /api/coin/:id)
// 🔄 Updated: Proxy to fetch coin data by symbol from CoinGecko (e.g. /api/coin/btc)
app.get('/api/coin/:symbol', async (req, res) => {
  const symbol = req.params.symbol.toLowerCase();

  try {
    // Fetch full coin list
    const { data: coinList } = await axios.get('https://api.coingecko.com/api/v3/coins/list'
      ,{httpsAgent}
    )
     

    // Find coin by symbol
    const coin = coinList.find(c => c.symbol.toLowerCase() === symbol);

    if (!coin) {
      return res.status(404).json({ error: 'Coin not found' });
    }

    console.log(`✅ Found coin: ${coin.id}`);
    res.json(coin); // { id, symbol, name }

  } catch (error) {
    console.error("❌ Error fetching coin data:", error.message);
    res.status(500).json({ error: "Failed to fetch coin data" });
  }
});



// ✅ Global Market Stats
app.get("/api/global", async (req, res) => {
  try {
    const response = await axios.get("https://api.coingecko.com/api/v3/global",
      {httpsAgent}
    );
     
    console.log("✅ Global stats fetched");
    res.json(response.data);
  } catch (error) {
    console.error("❌ Error fetching global stats:", error.message);
    res.status(500).json({ error: "Failed to fetch global stats" });
  }
});



// ✅ Route to fetch top coins from CoinGecko with caching
// Currency-aware cache
let marketCache = {}; // key: currency, value: { data, lastFetched }
const marketCacheDuration = 60 * 1000; // 60 seconds

app.get("/api/market", async (req, res) => {
  const now = Date.now();
  const currency = req.query.vs_currency || "usd";

  // If cache exists for this currency and is fresh
  if (
    marketCache[currency] &&
    now - marketCache[currency].lastFetched < marketCacheDuration
  ) {
    console.log(`🔁 Returning cached market data for ${currency.toUpperCase()}`);
    return res.json(marketCache[currency].data);
  }

  try {
    const response = await axios.get("https://api.coingecko.com/api/v3/coins/markets",
      httpsAgent
       ,{
      params: {
        vs_currency: currency,
        order: "market_cap_desc",
        per_page: 10,
        page: 1,
        sparkline: true,
        price_change_percentage: "1h,24h,7d",
      },
       httpsAgent
    });

    // Store in cache by currency
    marketCache[currency] = {
      data: response.data,
      lastFetched: now,
    };

    console.log(`✅ Fetched fresh market data for ${currency.toUpperCase()}`);
    res.json(response.data);
  } catch (error) {
    console.error(`❌ Error fetching CoinGecko data (${currency}):`, error.message);
    res.status(500).json({ error: "Failed to fetch market data" });
  }
});


app.listen(port, () => console.log(`🚀 Server started on PORT: ${port}`));
