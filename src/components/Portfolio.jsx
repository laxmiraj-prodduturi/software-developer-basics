import { stockMap } from "../data";
import Sparkline from "./Sparkline";

const HOLDING_COLORS = ["#4f46e5", "#0ea5e9", "#14b8a6", "#f59e0b", "#f43f5e", "#8b5cf6", "#ec4899", "#84cc16"];

export default function Portfolio({ holdings, onSelectStock }) {
  const rows = holdings.map((h) => {
    const stock = stockMap[h.symbol];
    const marketValue = stock.price * h.shares;
    const costBasis = h.avgCost * h.shares;
    const gain = marketValue - costBasis;
    const gainPercent = (gain / costBasis) * 100;
    return { ...h, stock, marketValue, costBasis, gain, gainPercent };
  });

  const totalValue = rows.reduce((sum, r) => sum + r.marketValue, 0);
  const totalCost = rows.reduce((sum, r) => sum + r.costBasis, 0);
  const totalGain = totalValue - totalCost;
  const totalGainPercent = (totalGain / totalCost) * 100;
  const todaysChange = rows.reduce((sum, r) => sum + r.stock.change * r.shares, 0);
  const todaysChangePercent = (todaysChange / (totalValue - todaysChange)) * 100;

  const allocation = rows
    .map((r) => ({ symbol: r.symbol, weight: (r.marketValue / totalValue) * 100 }))
    .sort((a, b) => b.weight - a.weight)
    .map((a, i) => ({ ...a, color: HOLDING_COLORS[i % HOLDING_COLORS.length] }));

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h2>Portfolio</h2>
          <p className="muted">A snapshot of your simulated holdings and performance.</p>
        </div>
      </div>

      <div className="summary-grid">
        <div className="summary-card">
          <span className="summary-label">Total Value</span>
          <span className="summary-value">${totalValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Today's Change</span>
          <span className={todaysChange >= 0 ? "summary-value delta-up" : "summary-value delta-down"}>
            {todaysChange >= 0 ? "+" : "-"}${Math.abs(todaysChange).toFixed(2)}
            <small> ({todaysChangePercent.toFixed(2)}%)</small>
          </span>
        </div>
        <div className="summary-card">
          <span className="summary-label">Total Gain / Loss</span>
          <span className={totalGain >= 0 ? "summary-value delta-up" : "summary-value delta-down"}>
            {totalGain >= 0 ? "+" : "-"}${Math.abs(totalGain).toFixed(2)}
            <small> ({totalGainPercent.toFixed(2)}%)</small>
          </span>
        </div>
      </div>

      <div className="stock-table">
        <div className="holding-row holding-row-head">
          <span>Stock</span>
          <span>Trend</span>
          <span>Shares</span>
          <span>Avg Cost</span>
          <span>Price</span>
          <span>Market Value</span>
          <span>Gain / Loss</span>
        </div>
        {rows.map((r) => (
          <div className="holding-row" key={r.symbol} onClick={() => onSelectStock(r.symbol)}>
            <div className="stock-id">
              <span className="stock-symbol">{r.symbol}</span>
              <span className="stock-name">{r.stock.name}</span>
            </div>
            <Sparkline data={r.stock.history} positive={r.stock.changePercent >= 0} width={90} height={28} />
            <span>{r.shares}</span>
            <span>${r.avgCost.toFixed(2)}</span>
            <span>${r.stock.price.toFixed(2)}</span>
            <span>${r.marketValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
            <span className={r.gain >= 0 ? "delta delta-up" : "delta delta-down"}>
              {r.gain >= 0 ? "+" : "-"}${Math.abs(r.gain).toFixed(2)} ({r.gainPercent.toFixed(1)}%)
            </span>
          </div>
        ))}
      </div>

      <div className="panel-header add-section">
        <div>
          <h3>Allocation</h3>
          <p className="muted">Share of portfolio value by holding.</p>
        </div>
      </div>

      <div className="allocation-bar">
        {allocation.map((a) => (
          <div
            key={a.symbol}
            className="allocation-segment"
            style={{ width: `${a.weight}%`, background: a.color }}
            title={`${a.symbol} · ${a.weight.toFixed(1)}%`}
          />
        ))}
      </div>
      <div className="allocation-legend">
        {allocation.map((a) => (
          <div className="legend-item" key={a.symbol}>
            <span className="legend-dot" style={{ background: a.color }} />
            {a.symbol} <span className="muted">{a.weight.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
