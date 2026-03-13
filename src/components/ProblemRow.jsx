import { capitalize, getDifficultyColor, getLeetCodeUrl } from "../utils";

export default function ProblemRow({ problem, isSolved, onToggle }) {
  const diffColor = getDifficultyColor(problem.difficulty);

  return (
    <tr className={`problem-row ${isSolved ? "problem-row--solved" : ""}`}>
      <td className="problem-cell problem-cell--checkbox">
        <label className="custom-checkbox">
          <input
            type="checkbox"
            checked={isSolved}
            onChange={onToggle}
            id={`problem-check-${problem.id}`}
          />
          <span className="custom-checkbox-visual">
            {isSolved && (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </span>
        </label>
      </td>
      <td className="problem-cell problem-cell--id">
        <span className="problem-id-badge">{problem.id}</span>
      </td>
      <td className="problem-cell problem-cell--name">
        <a
          href={getLeetCodeUrl(problem.lc)}
          target="_blank"
          rel="noreferrer"
          className="problem-link"
        >
          {problem.name}
          <svg className="problem-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      </td>
      <td className="problem-cell problem-cell--pattern">
        <span className="pattern-badge">{problem.pattern}</span>
      </td>
      <td className="problem-cell problem-cell--difficulty">
        <span
          className="difficulty-badge"
          style={{
            color: diffColor.text,
            backgroundColor: diffColor.bg,
            borderColor: diffColor.border,
          }}
        >
          {capitalize(problem.difficulty)}
        </span>
      </td>
      <td className="problem-cell problem-cell--why">{problem.why}</td>
    </tr>
  );
}
