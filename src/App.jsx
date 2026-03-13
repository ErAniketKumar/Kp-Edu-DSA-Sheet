import { useState } from "react";
import DSASheetPage from "./pages/DSASheetPage";
import PatternSheetPage from "./pages/PatternSheetPage";

export default function App() {
  const [page, setPage] = useState("pattern");

  return (
    <>
      <nav className="app-nav">
        <div className="app-nav-inner">
          {/* Logo + Brand */}
          <a href="https://www.kalawatiputra.com" target="_blank" rel="noopener noreferrer" className="app-nav-brand">
            <div className="app-nav-logo-wrap">
              <span className="app-nav-logo">KP</span>
              <span className="app-nav-logo-sub">KalawatiPutra Edu</span>
            </div>
          </a>

          {/* Center tabs */}
          <div className="app-nav-tabs">
            <button
              className={`app-nav-tab ${page === "pattern" ? "app-nav-tab--active" : ""}`}
              onClick={() => setPage("pattern")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h6v6H4z" /><path d="M14 4h6v6h-6z" /><path d="M4 14h6v6H4z" /><path d="M14 14h6v6h-6z" /></svg>
              Pattern Wise
            </button>
            <button
              className={`app-nav-tab ${page === "problems" ? "app-nav-tab--active" : ""}`}
              onClick={() => setPage("problems")}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
              Last Minute Interview (100)
            </button>
          </div>

          {/* Right links */}
          <div className="app-nav-right">
            <a href="https://www.kalawatiputra.com" target="_blank" rel="noopener noreferrer" className="app-nav-cta">
              Explore Main
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </a>
          </div>
        </div>
      </nav>
      {page === "pattern" ? <PatternSheetPage /> : <DSASheetPage />}
    </>
  );
}
