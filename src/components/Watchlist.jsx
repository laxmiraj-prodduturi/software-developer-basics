import { useState } from "react";
import { stocks } from "../data";
import StockRow from "./StockRow";

export default function Watchlist({ watchlist, onToggleWatch, onSelectStock }) {
  const [query, setQuery] = useState("");

  const watchedStocks = stocks.filter((s) => watchlist.includes(s.symbol));
  const addable = stocks.filter(
    (s) => !watchlist.includes(s.symbol) && (s.symbol + s.name).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h2>Watchlist</h2>
          <p className="muted">Stocks you're keeping an eye on, updated with our latest ratings.</p>
        </div>
      </div>

      {watchedStocks.length > 0 ? (
        <div className="stock-table">
          <div className="stock-row stock-row-head">
            <span></span>
            <span>Stock</span>
            <span>Sector</span>
            <span>Trend</span>
            <span>Price</span>
            <span>Rating</span>
          </div>
          {watchedStocks.map((s) => (
            <StockRow key={s.symbol} stock={s} watched onToggleWatch={onToggleWatch} onSelect={onSelectStock} />
          ))}
        </div>
      ) : (
        <div className="empty-state">Your watchlist is empty. Add stocks from the list below.</div>
      )}

      <div className="panel-header add-section">
        <div>
          <h3>Add to watchlist</h3>
          <p className="muted">Search the market and tap the star to track a stock.</p>
        </div>
        <input
          className="search-input"
          placeholder="Search symbol or company…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="stock-table">
        {addable.length > 0 ? (
          addable.map((s) => (
            <StockRow key={s.symbol} stock={s} watched={false} onToggleWatch={onToggleWatch} onSelect={onSelectStock} />
          ))
        ) : (
          <div className="empty-state">No matching stocks.</div>
        )}
      </div>
    </div>
  );
}
