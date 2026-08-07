import { stocks, marketIndices, sectorPerformance } from "../data";
import Sparkline from "./Sparkline";
import StockRow from "./StockRow";

export default function Trends({ watchlist, onToggleWatch, onSelectStock }) {
  const byChange = [...stocks].sort((a, b) => b.changePercent - a.changePercent);
  const gainers = byChange.slice(0, 5);
  const losers = byChange.slice(-5).reverse();
  const mostActive = [...stocks]
    .sort((a, b) => parseFloat(b.volume) - parseFloat(a.volume))
    .slice(0, 5);
  const topPicks = stocks
    .filter((s) => s.recommendation === "Buy")
    .sort((a, b) => b.analystScore - a.analystScore)
    .slice(0, 3);
  const maxSectorAbs = Math.max(...sectorPerformance.map((s) => Math.abs(s.changePercent)));

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h2>Current Trends</h2>
          <p className="muted">Market pulse and top-rated picks, refreshed for today's session.</p>
        </div>
      </div>

      <div className="index-grid">
        {marketIndices.map((idx) => {
          const positive = idx.changePercent >= 0;
          return (
            <div className="index-card" key={idx.name}>
              <span className="summary-label">{idx.name}</span>
              <span className="summary-value">{idx.value}</span>
              <span className={positive ? "delta delta-up" : "delta delta-down"}>
                {positive ? "▲" : "▼"} {Math.abs(idx.changePercent).toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>

      <div className="panel-header add-section">
        <div>
          <h3>Top Picks for You</h3>
          <p className="muted">Highest-rated Buy calls from our dummy analyst model.</p>
        </div>
      </div>

      <div className="pick-grid">
        {topPicks.map((s) => {
          const upside = ((s.targetPrice - s.price) / s.price) * 100;
          return (
            <div className="pick-card" key={s.symbol} onClick={() => onSelectStock(s.symbol)}>
              <div className="pick-top">
                <div className="stock-id">
                  <span className="stock-symbol">{s.symbol}</span>
                  <span className="stock-name">{s.name}</span>
                </div>
                <span className="pill pill-buy">Buy</span>
              </div>
              <Sparkline data={s.history} positive width={220} height={48} />
              <div className="pick-stats">
                <div>
                  <span className="summary-label">Price</span>
                  <span>${s.price.toFixed(2)}</span>
                </div>
                <div>
                  <span className="summary-label">Target</span>
                  <span>${s.targetPrice.toFixed(2)}</span>
                </div>
                <div>
                  <span className="summary-label">Upside</span>
                  <span className="delta-up">+{upside.toFixed(1)}%</span>
                </div>
                <div>
                  <span className="summary-label">Score</span>
                  <span>{s.analystScore}/100</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="two-col">
        <div>
          <div className="panel-header add-section">
            <div>
              <h3>Top Gainers</h3>
            </div>
          </div>
          <div className="stock-table">
            {gainers.map((s) => (
              <StockRow
                key={s.symbol}
                stock={s}
                watched={watchlist.includes(s.symbol)}
                onToggleWatch={onToggleWatch}
                onSelect={onSelectStock}
                compact
              />
            ))}
          </div>
        </div>

        <div>
          <div className="panel-header add-section">
            <div>
              <h3>Top Losers</h3>
            </div>
          </div>
          <div className="stock-table">
            {losers.map((s) => (
              <StockRow
                key={s.symbol}
                stock={s}
                watched={watchlist.includes(s.symbol)}
                onToggleWatch={onToggleWatch}
                onSelect={onSelectStock}
                compact
              />
            ))}
          </div>
        </div>
      </div>

      <div className="panel-header add-section">
        <div>
          <h3>Most Active</h3>
          <p className="muted">Highest trading volume today.</p>
        </div>
      </div>
      <div className="stock-table">
        {mostActive.map((s) => (
          <StockRow
            key={s.symbol}
            stock={s}
            watched={watchlist.includes(s.symbol)}
            onToggleWatch={onToggleWatch}
            onSelect={onSelectStock}
          />
        ))}
      </div>

      <div className="panel-header add-section">
        <div>
          <h3>Sector Performance</h3>
        </div>
      </div>
      <div className="sector-list">
        {sectorPerformance.map((s) => {
          const positive = s.changePercent >= 0;
          const width = (Math.abs(s.changePercent) / maxSectorAbs) * 100;
          return (
            <div className="sector-row" key={s.sector}>
              <span className="sector-name">{s.sector}</span>
              <div className="sector-track">
                <div
                  className={positive ? "sector-fill sector-fill-up" : "sector-fill sector-fill-down"}
                  style={{ width: `${width}%` }}
                />
              </div>
              <span className={positive ? "delta delta-up" : "delta delta-down"}>
                {positive ? "+" : ""}
                {s.changePercent.toFixed(1)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
