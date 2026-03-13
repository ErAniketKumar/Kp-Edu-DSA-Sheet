import { PATTERNS } from "../data";

export default function PatternGrid() {
  return (
    <section className="pattern-grid-section">
      <h2 className="section-heading">
        <span className="section-heading-icon">🧬</span>
        Pattern Reference
      </h2>
      <div className="pattern-grid">
        {PATTERNS.map((item) => (
          <article key={item.name} className="pattern-card" id={`pattern-${item.name.toLowerCase().replace(/\s+/g, "-")}`}>
            <h3 className="pattern-card-title">{item.name}</h3>
            <p className="pattern-card-concept">{item.concept}</p>
            <div className="pattern-card-example">
              <span className="pattern-card-example-label">Example:</span>
              <span>{item.example}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
