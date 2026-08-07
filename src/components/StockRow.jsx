import Sparkline from "./Sparkline";

const RATING_CLASS = {
  Buy: "pill pill-buy",
  Hold: "pill pill-hold",
  Sell: "pill pill-sell",
};

export default function StockRow({ stock, watched, onToggleWatch, onSelect, compact = false }) {
  const positive = stock.changePercent >= 0;

  return (
    <div className={compact ? "stock-row compact" : "stock-row"} onClick={() => onSelect?.(stock.symbol)}>
      <button
        className={watched ? "star-btn active" : "star-btn"}
        onClick={(e) => {
          e.stopPropagation();
          onToggleWatch(stock.symbol);
        }}
        aria-label={watched ? "Remove from watchlist" : "Add to watchlist"}
        title={watched ? "Remove from watchlist" : "Add to watchlist"}
      >
        {watched ? "★" : "☆"}
      </button>

      <div className="stock-id">
        <span className="stock-symbol">{stock.symbol}</span>
        <span className="stock-name">{stock.name}</span>
      </div>

      {!compact && <span className="stock-sector">{stock.sector}</span>}

      <Sparkline data={stock.history} positive={positive} width={compact ? 60 : 100} height={compact ? 24 : 32} />

      <div className="stock-price">
        <span>${stock.price.toFixed(2)}</span>
        <span className={positive ? "delta delta-up" : "delta delta-down"}>
          {positive ? "▲" : "▼"} {Math.abs(stock.changePercent).toFixed(2)}%
        </span>
      </div>

      <span className={RATING_CLASS[stock.recommendation]}>{stock.recommendation}</span>
    </div>
  );
}
