import axios from 'axios';
import https from 'https';

const httpsAgent = new https.Agent({
  family: 4, // Force IPv4
  timeout: 10000,
});

// Cache object
let cache = {};
let lastFetch = {};

// Fetch current price and sparkline (last 7 days) for a given coin
export const getCoinData = async (coinId) => {
  const now = Date.now();
  const cacheDuration = 60 * 1000; // 1 minute cache

  // ✅ Check if we have cached data and it's fresh
  if (cache[coinId] && now - lastFetch[coinId] < cacheDuration) {
    return cache[coinId];
  }

  try {
    const [priceRes, chartRes] = await Promise.all([
      axios.get(`https://api.coingecko.com/api/v3/simple/price`, {
        params: { ids: coinId, vs_currencies: 'usd' },
        httpsAgent,
      }),
      axios.get(`https://api.coingecko.com/api/v3/coins/${coinId}/market_chart`, {
        params: { vs_currency: 'usd', days: 7 },
        httpsAgent,
      }),
    ]);

    const coinPriceData = priceRes.data?.[coinId];
    const currentPrice = coinPriceData?.usd ?? null;
    const sparkline = chartRes.data?.prices?.map(([timestamp, price]) => price) ?? [];

    // Save in cache
    cache[coinId] = { currentPrice, sparkline };
    lastFetch[coinId] = now;

    return cache[coinId];
  } catch (err) {
    console.error(`❌ Error fetching coin data for ${coinId}:`, err.response?.data || err.message);
    return { currentPrice: null, sparkline: [] };
  }
};
