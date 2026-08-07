// ---- Deterministic pseudo-random helpers (dummy data only, no live feeds) ----
function hashSeed(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return h;
}

function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateHistory(symbol, price, changePercent, points = 20) {
  const rand = mulberry32(hashSeed(symbol));
  const startPrice = price / (1 + changePercent / 100);
  const history = [startPrice];
  for (let i = 1; i < points - 1; i++) {
    const progress = i / (points - 1);
    const drift = startPrice + (price - startPrice) * progress;
    const noise = (rand() - 0.5) * price * 0.025;
    history.push(Math.max(drift + noise, 0.01));
  }
  history.push(price);
  return history;
}

// ---- Stock universe (dummy data) ----
const rawStocks = [
  { symbol: "AAPL", name: "Apple Inc.", sector: "Technology", price: 224.32, changePercent: 1.24, volume: "58.2M", marketCap: "3.42T", recommendation: "Buy", analystScore: 88, targetPrice: 245 },
  { symbol: "MSFT", name: "Microsoft Corp.", sector: "Technology", price: 421.87, changePercent: 0.65, volume: "21.4M", marketCap: "3.13T", recommendation: "Buy", analystScore: 91, targetPrice: 460 },
  { symbol: "GOOGL", name: "Alphabet Inc.", sector: "Communication", price: 178.45, changePercent: -0.42, volume: "24.7M", marketCap: "2.19T", recommendation: "Buy", analystScore: 82, targetPrice: 195 },
  { symbol: "AMZN", name: "Amazon.com Inc.", sector: "Consumer Cyclical", price: 198.76, changePercent: 2.15, volume: "39.8M", marketCap: "2.08T", recommendation: "Buy", analystScore: 85, targetPrice: 220 },
  { symbol: "NVDA", name: "NVIDIA Corp.", sector: "Technology", price: 132.58, changePercent: 3.87, volume: "212.5M", marketCap: "3.26T", recommendation: "Buy", analystScore: 93, targetPrice: 160 },
  { symbol: "META", name: "Meta Platforms", sector: "Communication", price: 512.34, changePercent: -1.18, volume: "14.1M", marketCap: "1.30T", recommendation: "Hold", analystScore: 74, targetPrice: 530 },
  { symbol: "TSLA", name: "Tesla Inc.", sector: "Automotive", price: 248.91, changePercent: -2.63, volume: "88.9M", marketCap: "793B", recommendation: "Hold", analystScore: 61, targetPrice: 260 },
  { symbol: "NFLX", name: "Netflix Inc.", sector: "Communication", price: 687.45, changePercent: 1.05, volume: "3.9M", marketCap: "296B", recommendation: "Buy", analystScore: 79, targetPrice: 720 },
  { symbol: "JPM", name: "JPMorgan Chase", sector: "Financial Services", price: 214.67, changePercent: 0.38, volume: "8.6M", marketCap: "615B", recommendation: "Hold", analystScore: 68, targetPrice: 220 },
  { symbol: "V", name: "Visa Inc.", sector: "Financial Services", price: 289.12, changePercent: 0.72, volume: "5.7M", marketCap: "588B", recommendation: "Buy", analystScore: 84, targetPrice: 310 },
  { symbol: "JNJ", name: "Johnson & Johnson", sector: "Healthcare", price: 156.23, changePercent: -0.15, volume: "6.2M", marketCap: "376B", recommendation: "Hold", analystScore: 65, targetPrice: 162 },
  { symbol: "UNH", name: "UnitedHealth Group", sector: "Healthcare", price: 512.88, changePercent: -3.24, volume: "4.8M", marketCap: "471B", recommendation: "Sell", analystScore: 42, targetPrice: 480 },
  { symbol: "XOM", name: "Exxon Mobil", sector: "Energy", price: 118.45, changePercent: 1.89, volume: "13.3M", marketCap: "471B", recommendation: "Hold", analystScore: 58, targetPrice: 125 },
  { symbol: "DIS", name: "Walt Disney Co.", sector: "Communication", price: 98.76, changePercent: -0.87, volume: "9.1M", marketCap: "179B", recommendation: "Hold", analystScore: 55, targetPrice: 105 },
  { symbol: "AMD", name: "Advanced Micro Devices", sector: "Technology", price: 156.32, changePercent: 4.56, volume: "64.3M", marketCap: "253B", recommendation: "Buy", analystScore: 87, targetPrice: 185 },
  { symbol: "COST", name: "Costco Wholesale", sector: "Consumer Defensive", price: 892.14, changePercent: 0.45, volume: "1.8M", marketCap: "395B", recommendation: "Buy", analystScore: 80, targetPrice: 950 },
];

export const stocks = rawStocks.map((s) => ({
  ...s,
  change: Number(((s.price * s.changePercent) / (100 + s.changePercent)).toFixed(2)),
  history: generateHistory(s.symbol, s.price, s.changePercent),
}));

export const stockMap = Object.fromEntries(stocks.map((s) => [s.symbol, s]));

export const defaultWatchlist = ["AAPL", "NVDA", "TSLA", "AMZN", "MSFT"];

export const defaultHoldings = [
  { symbol: "AAPL", shares: 25, avgCost: 187.5 },
  { symbol: "NVDA", shares: 40, avgCost: 98.2 },
  { symbol: "MSFT", shares: 12, avgCost: 350.0 },
  { symbol: "AMD", shares: 60, avgCost: 110.75 },
  { symbol: "JPM", shares: 30, avgCost: 195.3 },
];

export const marketIndices = [
  { name: "S&P 500", value: "5,586.24", changePercent: 0.42 },
  { name: "Nasdaq Composite", value: "18,342.12", changePercent: 0.68 },
  { name: "Dow Jones", value: "41,258.90", changePercent: -0.12 },
];

export const sectorPerformance = [
  { sector: "Technology", changePercent: 2.1 },
  { sector: "Consumer Cyclical", changePercent: 1.8 },
  { sector: "Energy", changePercent: 1.2 },
  { sector: "Consumer Defensive", changePercent: 0.5 },
  { sector: "Financial Services", changePercent: 0.6 },
  { sector: "Communication", changePercent: -0.3 },
  { sector: "Healthcare", changePercent: -1.4 },
  { sector: "Automotive", changePercent: -2.6 },
];
