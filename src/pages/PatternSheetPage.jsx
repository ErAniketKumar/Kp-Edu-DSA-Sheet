import { useState, useMemo } from "react";
import { PATTERN_DATA, TOTAL_PROBLEMS, TOTAL_PATTERNS } from "../patternData";
import { usePatternProgress } from "../hooks/usePatternProgress";

const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const capitalize = s => s.charAt(0).toUpperCase() + s.slice(1);

const DIFF_COLORS = {
  easy:   { text: "#34d399", bg: "rgba(52,211,153,0.12)", border: "rgba(52,211,153,0.25)" },
  medium: { text: "#fbbf24", bg: "rgba(251,191,36,0.12)", border: "rgba(251,191,36,0.25)" },
  hard:   { text: "#fb7185", bg: "rgba(251,113,133,0.12)", border: "rgba(251,113,133,0.25)" },
};

export default function PatternSheetPage() {
  const prog = usePatternProgress();
  const [search, setSearch] = useState("");
  const [expandedTopics, setExpandedTopics] = useState({ 0: true });
  const [expandedPatterns, setExpandedPatterns] = useState({});
  const [showBookmarked, setShowBookmarked] = useState(false);
  const [diffFilter, setDiffFilter] = useState("all");

  const toggleTopic = (idx) => setExpandedTopics(p => ({ ...p, [idx]: !p[idx] }));
  const togglePattern = (key) => setExpandedPatterns(p => ({ ...p, [key]: !p[key] }));
  const expandAll = () => {
    const t = {}, p = {};
    PATTERN_DATA.forEach((_, i) => { t[i] = true; PATTERN_DATA[i].patterns.forEach((_, j) => { p[`${i}-${j}`] = true; }); });
    setExpandedTopics(t); setExpandedPatterns(p);
  };
  const collapseAll = () => { setExpandedTopics({}); setExpandedPatterns({}); };

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return PATTERN_DATA.map((topic, tIdx) => {
      const patterns = topic.patterns.map((pat, pIdx) => {
        const bKey = `${tIdx}-${pIdx}`;
        if (showBookmarked && !prog.bookmarks[bKey]) return null;
        let problems = pat.problems;
        if (diffFilter !== "all") problems = problems.filter(p => p.difficulty === diffFilter);
        if (q) problems = problems.filter(p =>
          p.name.toLowerCase().includes(q) ||
          pat.name.toLowerCase().includes(q) ||
          topic.topic.toLowerCase().includes(q) ||
          p.companies.some(c => c.toLowerCase().includes(q))
        );
        if (problems.length === 0 && q) return null;
        return { ...pat, problems, _origIdx: pIdx };
      }).filter(Boolean);
      return { ...topic, patterns, _origIdx: tIdx };
    }).filter(t => t.patterns.length > 0);
  }, [search, showBookmarked, diffFilter, prog.bookmarks]);

  const circumference = 2 * Math.PI * 54;
  const ds = prog.diffStats;

  return (
    <>
      <main className="ps-main">
        {/* HERO */}
        <section className="ps-hero">
          <div className="ps-hero-glow" /><div className="ps-hero-glow2" />
          <div className="ps-hero-content">
            <span className="ps-badge"><span className="ps-badge-dot" />KALAWATIPUTRA EDU</span>
            <h1 className="ps-hero-title">Pattern Wise <span className="ps-gradient-text">DSA Sheet</span></h1>
            <p className="ps-hero-sub">Master data structures and algorithms topic by topic. Each pattern is a focused group of problems that share the same solving technique.</p>
            <div className="ps-hero-stats">
              <div className="ps-stat"><span className="ps-stat-num">{TOTAL_PROBLEMS}</span><span className="ps-stat-label">Problems</span></div>
              <div className="ps-stat-div" />
              <div className="ps-stat"><span className="ps-stat-num">{PATTERN_DATA.length}</span><span className="ps-stat-label">Topics</span></div>
              <div className="ps-stat-div" />
              <div className="ps-stat"><span className="ps-stat-num">{TOTAL_PATTERNS}</span><span className="ps-stat-label">Patterns</span></div>
            </div>
          </div>
        </section>

        {/* PROGRESS */}
        <section className="ps-progress-card">
          <div className="ps-progress-left">
            <div className="ps-ring-wrap">
              <svg className="ps-ring" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" strokeWidth="8" fill="none" stroke="rgba(255,255,255,0.06)" />
                <circle cx="60" cy="60" r="54" strokeWidth="8" fill="none" stroke="var(--brand)" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={circumference - (prog.overallPercent / 100) * circumference} style={{ transition: "stroke-dashoffset .8s ease", filter: "drop-shadow(0 0 6px rgba(34,211,238,.3))" }} />
              </svg>
              <span className="ps-ring-pct">{prog.overallPercent}%</span>
            </div>
            <div>
              <p className="ps-prog-label">Overall Progress</p>
              <p className="ps-prog-count"><span className="ps-prog-solved">{prog.totalSolved}</span><span className="ps-prog-sep">/</span><span className="ps-prog-total">{prog.totalProblems}</span><span className="ps-prog-word"> solved</span></p>
              <div className="ps-diff-stats">
                <span className="ps-diff-chip" style={{ color: "#34d399" }}>Easy {ds.easy.solved}/{ds.easy.total}</span>
                <span className="ps-diff-chip" style={{ color: "#fbbf24" }}>Med {ds.medium.solved}/{ds.medium.total}</span>
                <span className="ps-diff-chip" style={{ color: "#fb7185" }}>Hard {ds.hard.solved}/{ds.hard.total}</span>
              </div>
            </div>
          </div>
          <button className="ps-reset-btn" onClick={prog.resetAll}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>
            Reset All
          </button>
        </section>

        {/* TOOLBAR */}
        <div className="ps-toolbar">
          <div className="ps-search-wrap">
            <svg className="ps-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input className="ps-search" placeholder="Search problems, patterns, or companies..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="ps-toolbar-btns">
            {["all","easy","medium","hard"].map(d => (
              <button key={d} className={`ps-tool-btn ${diffFilter === d ? "ps-tool-btn--active" : ""}`} onClick={() => setDiffFilter(d)}>
                {d === "all" ? "All" : capitalize(d)}
              </button>
            ))}
            <button className={`ps-tool-btn ${showBookmarked ? "ps-tool-btn--active" : ""}`} onClick={() => setShowBookmarked(p => !p)}>★ Saved</button>
            <button className="ps-tool-btn" onClick={expandAll}>Expand</button>
            <button className="ps-tool-btn" onClick={collapseAll}>Collapse</button>
          </div>
        </div>

        {/* TOPICS */}
        <section className="ps-topics">
          {filtered.map(topic => {
            const tIdx = topic._origIdx;
            const topicTotal = prog.getTopicTotal(tIdx);
            const topicDone = prog.getTopicSolved(tIdx);
            const topicPct = pct(topicDone, topicTotal);
            const isOpen = expandedTopics[tIdx];
            return (
              <article key={tIdx} className="ps-topic-card" style={{ "--topic-color": topic.color }}>
                <button className={`ps-topic-header ${isOpen ? "ps-topic-header--open" : ""}`} onClick={() => toggleTopic(tIdx)}>
                  <div className="ps-topic-left">
                    <span className="ps-topic-icon">{topic.icon}</span>
                    <div><h2 className="ps-topic-title">{topic.topic}</h2><p className="ps-topic-desc">{topic.description}</p></div>
                  </div>
                  <div className="ps-topic-right">
                    <div className="ps-topic-mini-bar"><div className="ps-topic-mini-fill" style={{ width: `${topicPct}%`, background: topic.color }} /></div>
                    <span className="ps-topic-count">{topicDone}<span className="ps-count-sep">/</span>{topicTotal}</span>
                    <span className={`ps-chevron ${isOpen ? "ps-chevron--open" : ""}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span>
                  </div>
                </button>
                {isOpen && (
                  <div className="ps-topic-body">
                    {topic.patterns.map(pat => {
                      const pIdx = pat._origIdx;
                      const patKey = `${tIdx}-${pIdx}`;
                      const done = prog.getPatternSolved(tIdx, pIdx);
                      const total = PATTERN_DATA[tIdx].patterns[pIdx].problems.length;
                      const patPct = pct(done, total);
                      const isPatOpen = expandedPatterns[patKey];
                      const bookmarked = prog.isBookmarked(tIdx, pIdx);
                      const note = prog.getNote(tIdx, pIdx);
                      return (
                        <div key={patKey} className="ps-pattern-block">
                          <div className="ps-pattern-header" onClick={() => togglePattern(patKey)}>
                            <div className="ps-pattern-left">
                              <button className={`ps-bookmark-btn ${bookmarked ? "ps-bookmark-btn--active" : ""}`} onClick={e => { e.stopPropagation(); prog.toggleBookmark(tIdx, pIdx); }}>{bookmarked ? "★" : "☆"}</button>
                              <div><h3 className="ps-pattern-name">{pat.name}</h3><p className="ps-pattern-desc">{pat.desc}</p></div>
                            </div>
                            <div className="ps-pattern-right">
                              <span className="ps-pat-count-badge">{done}/{total}</span>
                              <span className={`ps-chevron-sm ${isPatOpen ? "ps-chevron-sm--open" : ""}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg></span>
                            </div>
                          </div>
                          {isPatOpen && (
                            <div className="ps-pattern-body">
                              <div className="ps-problem-list">
                                {pat.problems.map(prob => {
                                  const checked = !!prog.solved[prob.id];
                                  const dc = DIFF_COLORS[prob.difficulty] || DIFF_COLORS.medium;
                                  return (
                                    <label key={prob.id} className={`ps-problem-item ${checked ? "ps-problem-item--done" : ""}`}>
                                      <input type="checkbox" checked={checked} onChange={() => prog.toggleSolved(prob.id)} />
                                      <span className="ps-check-box">{checked && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>}</span>
                                      <span className="ps-prob-name">{prob.name}</span>
                                      <span className="ps-prob-diff" style={{ color: dc.text, backgroundColor: dc.bg, borderColor: dc.border }}>{capitalize(prob.difficulty)}</span>
                                      {prob.companies.length > 0 && (
                                        <span className="ps-prob-companies">{prob.companies.join(" · ")}</span>
                                      )}
                                      {prob.link && (
                                        <a href={prob.link} target="_blank" rel="noopener noreferrer" className={`ps-solve-link ${prob.link.includes('geeksforgeeks') ? 'ps-solve-link--gfg' : ''}`} onClick={e => e.stopPropagation()}>
                                          {prob.link.includes('geeksforgeeks') ? (
                                            <><span className="ps-solve-icon">GFG</span> Solve</>
                                          ) : (
                                            <><span className="ps-solve-icon">LC</span> Solve</>
                                          )}
                                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                                        </a>
                                      )}
                                    </label>
                                  );
                                })}
                              </div>
                              <textarea className="ps-note-textarea" rows="2" placeholder="Add your notes..." value={note} onChange={e => prog.updateNote(tIdx, pIdx, e.target.value)} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
          {filtered.length === 0 && <div className="ps-empty">No patterns match your search.</div>}
        </section>

        {/* STATS */}
        <section className="ps-stats-section">
          <h2 className="ps-section-title"><span>📈</span> Progress by Topic</h2>
          <div className="ps-stats-grid">
            {PATTERN_DATA.map((topic, tIdx) => {
              const topicTotal = topic.patterns.reduce((s, p) => s + p.problems.length, 0);
              const topicDone = prog.getTopicSolved(tIdx);
              const p = pct(topicDone, topicTotal);
              return (
                <div key={tIdx} className="ps-stats-card" style={{ "--tc": topic.color }}>
                  <div className="ps-stats-card-top"><span className="ps-stats-icon">{topic.icon}</span><span className="ps-stats-pct">{p}%</span></div>
                  <h3 className="ps-stats-name">{topic.topic}</h3>
                  <div className="ps-stats-bar"><div className="ps-stats-fill" style={{ width: `${p}%`, background: topic.color }} /></div>
                  <p className="ps-stats-detail">{topicDone} / {topicTotal} solved · {topic.patterns.length} patterns</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="ps-footer">
        <div className="ps-footer-inner">
          <div className="ps-footer-brand"><span className="ps-footer-logo">KP</span><span>KalawatiPutra Edu</span></div>
          <p className="ps-footer-tagline">Pattern Wise DSA Sheet · {TOTAL_PROBLEMS} problems across {TOTAL_PATTERNS} patterns</p>
          <div className="ps-footer-divider" />
          <p className="ps-footer-copy">© {new Date().getFullYear()} KalawatiPutra Edu. Built for learners, by learners.</p>
        </div>
      </footer>
    </>
  );
}
