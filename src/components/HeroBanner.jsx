export default function HeroBanner() {
  return (
    <section className="hero-banner">
      <div className="hero-glow" />
      <div className="hero-content">
        <span className="hero-badge">
          <span className="hero-badge-dot" />
          KALAWATIPUTRA EDU
        </span>
        <h1 className="hero-title">
          DSA Sheet by{" "}
          <span className="hero-highlight">KalawatiPutra Edu</span>
        </h1>
        <p className="hero-subtitle">
          Top 100 interview-focused DSA problems from Blind 75, NeetCode 150,
          and GFG 160 — organized by pattern for maximum retention.
        </p>
        <div className="hero-stats-row">
          <div className="hero-stat">
            <span className="hero-stat-number">100</span>
            <span className="hero-stat-label">Problems</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-number">14</span>
            <span className="hero-stat-label">Categories</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-number">12</span>
            <span className="hero-stat-label">Patterns</span>
          </div>
        </div>
      </div>
    </section>
  );
}
