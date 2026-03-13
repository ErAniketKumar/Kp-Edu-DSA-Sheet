import { useState } from "react";
import ProblemRow from "./ProblemRow";

export default function CategoryAccordion({
  category,
  categoryIndex,
  solved,
  filter,
  onToggleProblem,
  defaultOpen,
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const done = category.problems.filter((p) => solved[p.id]).length;
  const total = category.problems.length;
  const categoryPercent = total ? Math.round((done / total) * 100) : 0;

  const filteredProblems = category.problems.filter((problem) => {
    const isSolved = Boolean(solved[problem.id]);
    if (filter === "solved") return isSolved;
    if (filter === "unsolved") return !isSolved;
    return true;
  });

  return (
    <article className="category-accordion" id={`category-${categoryIndex}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`category-header ${isOpen ? "category-header--open" : ""}`}
        id={`category-toggle-${categoryIndex}`}
      >
        <div className="category-header-left">
          <span className="category-icon">{category.icon}</span>
          <div>
            <h3 className="category-title">{category.title}</h3>
            <p className="category-hint">{category.hint}</p>
          </div>
        </div>
        <div className="category-header-right">
          <div className="category-mini-progress">
            <div
              className="category-mini-progress-fill"
              style={{ width: `${categoryPercent}%` }}
            />
          </div>
          <span className="category-count">
            {done}<span className="category-count-sep">/</span>{total}
          </span>
          <span className={`category-chevron ${isOpen ? "category-chevron--open" : ""}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </div>
      </button>

      {isOpen && (
        <div className="category-body">
          {filteredProblems.length === 0 ? (
            <div className="category-empty">
              No {filter} problems in this category.
            </div>
          ) : (
            <div className="category-table-wrap">
              <table className="problem-table">
                <thead>
                  <tr>
                    <th className="problem-th">Done</th>
                    <th className="problem-th">#</th>
                    <th className="problem-th">Problem</th>
                    <th className="problem-th">Pattern</th>
                    <th className="problem-th">Difficulty</th>
                    <th className="problem-th">Why Asked</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProblems.map((problem) => (
                    <ProblemRow
                      key={problem.id}
                      problem={problem}
                      isSolved={Boolean(solved[problem.id])}
                      onToggle={() => onToggleProblem(problem.id)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
