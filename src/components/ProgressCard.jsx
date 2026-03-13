export default function ProgressCard({
  solvedCount,
  totalCount,
  progressPercent,
  onReset,
}) {
  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  return (
    <section className="progress-card" id="progress-section">
      <div className="progress-card-left">
        <div className="progress-ring-wrapper">
          <svg className="progress-ring" viewBox="0 0 120 120">
            <circle
              className="progress-ring-bg"
              cx="60"
              cy="60"
              r="54"
              strokeWidth="8"
              fill="none"
            />
            <circle
              className="progress-ring-fill"
              cx="60"
              cy="60"
              r="54"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.4,0,0.2,1)" }}
            />
          </svg>
          <div className="progress-ring-label">
            <span className="progress-ring-percent">{progressPercent}%</span>
          </div>
        </div>
        <div className="progress-text-block">
          <p className="progress-heading">Your Progress</p>
          <p className="progress-count">
            <span className="progress-count-solved">{solvedCount}</span>
            <span className="progress-count-sep">/</span>
            <span className="progress-count-total">{totalCount}</span>
            <span className="progress-count-label"> solved</span>
          </p>
          <div className="progress-bar-wrap">
            <div className="progress-bar-track">
              <div
                className="progress-bar-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="progress-reset-btn"
        id="reset-progress-btn"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="1 4 1 10 7 10" />
          <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
        </svg>
        Reset
      </button>
    </section>
  );
}
