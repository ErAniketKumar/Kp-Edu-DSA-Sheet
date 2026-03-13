import { STUDY_STEPS } from "../constants";

export default function StudyPath() {
  return (
    <section className="study-path-section">
      <h2 className="section-heading">
        <span className="section-heading-icon">🗺️</span>
        Recommended Study Path
      </h2>
      <div className="study-path-timeline">
        {STUDY_STEPS.map((step, idx) => (
          <div key={step.title} className="study-step" id={`study-step-${idx + 1}`}>
            <div className="study-step-connector">
              <span className="study-step-number">{idx + 1}</span>
              {idx < STUDY_STEPS.length - 1 && <div className="study-step-line" />}
            </div>
            <div className="study-step-content">
              <div className="study-step-icon">{step.icon}</div>
              <div>
                <h3 className="study-step-title">{step.title}</h3>
                <p className="study-step-desc">{step.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
