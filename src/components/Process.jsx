import { processSteps } from "../data/roofingData";

export default function Process() {
  return (
    <section id="process" className="section process-section" data-track-section="Process">
      <div className="section-heading reveal-bounce">
        <p className="eyebrow">The bounce-proof process</p>
        <h2>From first drip to final ridge cap, every move is visible.</h2>
      </div>
      <div className="process-grid">
        {processSteps.map((step) => (
          <article className="process-card reveal-bounce" key={step[0]}>
            <span>{step[0]}</span>
            <h3>{step[1]}</h3>
            <p>{step[2]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
