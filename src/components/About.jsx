import { marqueeItems } from "../data/roofingData";

export default function About() {
  return (
    <section className="section proof-section" data-track-section="Proof and image columns">
      <div className="vertical-marquees reveal-bounce">
        <div className="marquee-column" data-direction="up" data-speed="27">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <figure className="column-tile" key={`col-a-${item.label}-${index}`}>
                <img src={item.image} alt={item.label} />
              </figure>
            ))}
          </div>
        </div>
        <div className="marquee-column" data-direction="down" data-speed="34">
          <div className="marquee-track">
            {[...marqueeItems.slice(2), ...marqueeItems.slice(0, 2), ...marqueeItems].map((item, index) => (
              <figure className="column-tile tall" key={`col-b-${item.label}-${index}`}>
                <img src={item.image} alt={item.label} />
              </figure>
            ))}
          </div>
        </div>
      </div>
      <div className="proof-copy reveal-bounce">
        <p className="eyebrow">Proof that keeps moving</p>
        <h2>Marquee rows, marquee columns, and roof stories in motion.</h2>
        <p>
          Our crews build with documentation-first transparency. Every inspection photo, repair note, appointment preference, and form action can be surfaced inside the hidden admin dashboard.
        </p>
        <div className="proof-cards">
          <article><strong>12-point</strong><span>weather defense audit</span></article>
          <article><strong>6-layer</strong><span>roof envelope method</span></article>
          <article><strong>100%</strong><span>frontend-only demo tracking</span></article>
        </div>
      </div>
    </section>
  );
}
