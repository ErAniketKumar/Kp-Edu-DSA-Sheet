import { useEffect, useMemo, useState, useCallback } from "react";
import { DATA } from "../data";
import { STORAGE_KEY } from "../constants";

function getInitialSolved() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function useSolvedProblems() {
  const [solved, setSolved] = useState(getInitialSolved);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(solved));
  }, [solved]);

  const totalCount = useMemo(
    () => DATA.reduce((total, category) => total + category.problems.length, 0),
    []
  );

  const solvedCount = useMemo(
    () => Object.values(solved).filter(Boolean).length,
    [solved]
  );

  const progressPercent = useMemo(() => {
    if (!totalCount) return 0;
    return Math.round((solvedCount / totalCount) * 100);
  }, [solvedCount, totalCount]);

  const toggleProblem = useCallback((id) => {
    setSolved((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (!next[id]) delete next[id];
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    const ok = window.confirm("Reset all solved progress? This action cannot be undone.");
    if (ok) setSolved({});
  }, []);

  return {
    solved,
    solvedCount,
    totalCount,
    progressPercent,
    toggleProblem,
    resetProgress,
  };
}
