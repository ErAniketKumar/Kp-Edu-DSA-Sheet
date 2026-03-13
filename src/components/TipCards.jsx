const tips = [
  {
    icon: "🎯",
    title: "Pattern Focus",
    description: "Master one pattern fully before switching categories.",
  },
  {
    icon: "⏱️",
    title: "15-Minute Rule",
    description: "If stuck, peek at pattern hints before solutions.",
  },
  {
    icon: "🔄",
    title: "Spaced Revision",
    description: "Revisit solved sets after 1 day, 3 days, and 1 week.",
  },
];

export default function TipCards() {
  return (
    <section className="tip-cards-grid">
      {tips.map((tip) => (
        <article key={tip.title} className="tip-card" id={`tip-${tip.title.toLowerCase().replace(/\s+/g, "-")}`}>
          <div className="tip-card-icon">{tip.icon}</div>
          <h2 className="tip-card-title">{tip.title}</h2>
          <p className="tip-card-desc">{tip.description}</p>
        </article>
      ))}
    </section>
  );
}
