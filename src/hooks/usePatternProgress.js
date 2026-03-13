import { useEffect, useMemo, useState, useCallback } from "react";
import { PATTERN_DATA, TOTAL_PROBLEMS } from "../patternData";

const STORAGE_KEY = "dsa_pattern_progress";
const NOTES_KEY = "dsa_pattern_notes";
const BOOKMARKS_KEY = "dsa_pattern_bookmarks";

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

export function usePatternProgress() {
  const [solved, setSolved] = useState(() => loadJSON(STORAGE_KEY, {}));
  const [notes, setNotes] = useState(() => loadJSON(NOTES_KEY, {}));
  const [bookmarks, setBookmarks] = useState(() => loadJSON(BOOKMARKS_KEY, {}));

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(solved)); }, [solved]);
  useEffect(() => { localStorage.setItem(NOTES_KEY, JSON.stringify(notes)); }, [notes]);
  useEffect(() => { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks)); }, [bookmarks]);

  const toggleSolved = useCallback((problemId) => {
    setSolved(prev => {
      const next = { ...prev };
      next[problemId] ? delete next[problemId] : (next[problemId] = true);
      return next;
    });
  }, []);

  const getPatternSolved = useCallback((topicIdx, patIdx) => {
    const pat = PATTERN_DATA[topicIdx]?.patterns[patIdx];
    if (!pat) return 0;
    return pat.problems.filter(p => solved[p.id]).length;
  }, [solved]);

  const getTopicSolved = useCallback((topicIdx) => {
    const topic = PATTERN_DATA[topicIdx];
    if (!topic) return 0;
    let count = 0;
    topic.patterns.forEach(pat => {
      count += pat.problems.filter(p => solved[p.id]).length;
    });
    return count;
  }, [solved]);

  const getTopicTotal = useCallback((topicIdx) => {
    const topic = PATTERN_DATA[topicIdx];
    if (!topic) return 0;
    return topic.patterns.reduce((s, p) => s + p.problems.length, 0);
  }, []);

  const totalSolved = useMemo(() => Object.keys(solved).length, [solved]);
  const overallPercent = useMemo(() =>
    TOTAL_PROBLEMS ? Math.round((totalSolved / TOTAL_PROBLEMS) * 100) : 0
  , [totalSolved]);

  // Difficulty stats
  const diffStats = useMemo(() => {
    const stats = { easy: { total: 0, solved: 0 }, medium: { total: 0, solved: 0 }, hard: { total: 0, solved: 0 } };
    PATTERN_DATA.forEach(topic => {
      topic.patterns.forEach(pat => {
        pat.problems.forEach(prob => {
          const d = prob.difficulty || 'medium';
          if (stats[d]) {
            stats[d].total++;
            if (solved[prob.id]) stats[d].solved++;
          }
        });
      });
    });
    return stats;
  }, [solved]);

  const updateNote = useCallback((topicIdx, patIdx, text) => {
    setNotes(prev => ({ ...prev, [`${topicIdx}-${patIdx}`]: text }));
  }, []);

  const getNote = useCallback((topicIdx, patIdx) =>
    notes[`${topicIdx}-${patIdx}`] || ""
  , [notes]);

  const toggleBookmark = useCallback((topicIdx, patIdx) => {
    const key = `${topicIdx}-${patIdx}`;
    setBookmarks(prev => {
      const next = { ...prev };
      next[key] ? delete next[key] : (next[key] = true);
      return next;
    });
  }, []);

  const isBookmarked = useCallback((topicIdx, patIdx) =>
    !!bookmarks[`${topicIdx}-${patIdx}`]
  , [bookmarks]);

  const resetAll = useCallback(() => {
    if (window.confirm("Reset all progress, notes, and bookmarks? This cannot be undone.")) {
      setSolved({}); setNotes({}); setBookmarks({});
    }
  }, []);

  return {
    solved, toggleSolved, getPatternSolved, getTopicSolved, getTopicTotal,
    totalSolved, overallPercent, totalProblems: TOTAL_PROBLEMS,
    diffStats, updateNote, getNote, toggleBookmark, isBookmarked, bookmarks, resetAll,
  };
}
