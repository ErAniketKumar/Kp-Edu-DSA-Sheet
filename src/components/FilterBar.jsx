export default function FilterBar({ filter, onFilterChange }) {
  const filters = ["all", "unsolved", "solved"];

  return (
    <section className="filter-bar" id="filter-bar">
      {filters.map((type) => (
        <button
          key={type}
          type="button"
          onClick={() => onFilterChange(type)}
          className={`filter-btn ${filter === type ? "filter-btn--active" : ""}`}
          id={`filter-${type}`}
        >
          <span className="filter-btn-dot" />
          {type}
        </button>
      ))}
    </section>
  );
}
