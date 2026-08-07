import { stockMap } from "../data";

const RATING_CLASS = {
  Buy: "pill pill-buy",
  Hold: "pill pill-hold",
  Sell: "pill pill-sell",
};

export default function StockDetail({ symbol, watched, onToggleWatch, onBack }) {
  const stock = stockMap[symbol];
  if (!stock) return null;

  const positive = stock.changePercent >= 0;

  return (
    <div className="panel">
      <button className="back-btn" onClick={onBack}>
        ← Back
      </button>

      <div className="panel-header">
        <div>
          <h2>
            {stock.symbol} <span className="muted">{stock.name}</span>
          </h2>
          <p className="muted">{stock.sector}</p>
        </div>
        <button
          className={watched ? "star-btn active" : "star-btn"}
          onClick={() => onToggleWatch(stock.symbol)}
        >
          {watched ? "★ Watching" : "☆ Add to watchlist"}
        </button>
      </div>

      <ul className="detail-list">
        <li>
          <span>Price</span>
          <span>${stock.price.toFixed(2)}</span>
        </li>
        <li>
          <span>Change</span>
          <span className={positive ? "delta-up" : "delta-down"}>
            {positive ? "▲" : "▼"} {Math.abs(stock.changePercent).toFixed(2)}%
          </span>
        </li>
        <li>
          <span>Recommendation</span>
          <span className={RATING_CLASS[stock.recommendation]}>{stock.recommendation}</span>
        </li>
        <li>
          <span>Analyst Target</span>
          <span>${stock.targetPrice.toFixed(2)}</span>
        </li>
        <li>
          <span>Analyst Score</span>
          <span>{stock.analystScore}/100</span>
        </li>
        <li>
          <span>Market Cap</span>
          <span>{stock.marketCap}</span>
        </li>
        <li>
          <span>Volume</span>
          <span>{stock.volume}</span>
        </li>
      </ul>
    </div>
  );
}
