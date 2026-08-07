import { useState } from "react";
import { defaultWatchlist, defaultHoldings, marketIndices } from "./data";
import Watchlist from "./components/Watchlist";
import Portfolio from "./components/Portfolio";
import Trends from "./components/Trends";
import StockDetail from "./components/StockDetail";
import Login from "./components/Login";

const TABS = [
  { id: "watchlist", label: "Watchlist", icon: "★" },
  { id: "portfolio", label: "Portfolio", icon: "◧" },
  { id: "trends", label: "Trends", icon: "∿" },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [tab, setTab] = useState("watchlist");
  const [watchlist, setWatchlist] = useState(defaultWatchlist);
  const [selectedSymbol, setSelectedSymbol] = useState(null);

  const toggleWatch = (symbol) => {
    setWatchlist((prev) =>
      prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol]
    );
  };

  const selectTab = (id) => {
    setTab(id);
    setSelectedSymbol(null);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail("");
  };

  if (!isLoggedIn) {
    return <Login onLogin={(email) => {
      setUserEmail(email);
      setIsLoggedIn(true);
    }} />;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="logo">⌁</div>
          <div>
            <h1>Lumen</h1>
            <p>Stock recommendations</p>
          </div>
        </div>

        <nav className="tab-list">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={tab === t.id ? "tab-button active" : "tab-button"}
              onClick={() => selectTab(t.id)}
            >
              <span className="tab-icon">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-widget">
          <span className="widget-title">Market Pulse</span>
          {marketIndices.map((idx) => {
            const positive = idx.changePercent >= 0;
            return (
              <div className="widget-row" key={idx.name}>
                <span>{idx.name}</span>
                <span className={positive ? "delta-up" : "delta-down"}>
                  {positive ? "+" : ""}
                  {idx.changePercent.toFixed(2)}%
                </span>
              </div>
            );
          })}
        </div>

        <p className="disclaimer">Demo data only — not real market data or financial advice.</p>

        <button onClick={handleLogout} className="logout-button">
          Sign Out
        </button>
      </header>

      <main className="content">
        <div className="content-inner">
          {selectedSymbol ? (
            <StockDetail
              symbol={selectedSymbol}
              watched={watchlist.includes(selectedSymbol)}
              onToggleWatch={toggleWatch}
              onBack={() => setSelectedSymbol(null)}
            />
          ) : (
            <>
              {tab === "watchlist" && (
                <Watchlist watchlist={watchlist} onToggleWatch={toggleWatch} onSelectStock={setSelectedSymbol} />
              )}
              {tab === "portfolio" && <Portfolio holdings={defaultHoldings} onSelectStock={setSelectedSymbol} />}
              {tab === "trends" && (
                <Trends watchlist={watchlist} onToggleWatch={toggleWatch} onSelectStock={setSelectedSymbol} />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
