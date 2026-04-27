import { recordActivity } from "../utils/activity";

export default function Hero({ scrollTo }) {
  return (
    <header id="home" className="hero-section" data-track-section="Hero">
      <div className="hero-bg-slideshow" aria-hidden="true">
        <span style={{ "--bg-image": "url('/roofing/shingle-roof.jpg')" }} />
        <span style={{ "--bg-image": "url('/roofing/metal-roof.jpg')" }} />
        <span style={{ "--bg-image": "url('/roofing/storm-repair.jpg')" }} />
        <span style={{ "--bg-image": "url('/roofing/solar-roof.jpg')" }} />
      </div>
      <div className="hero-orb orb-one" />
      <div className="hero-orb orb-two" />
      <div className="hero-orb orb-three" />
      <section className="hero-content">
        <div className="hero-copy-wrap">
          <p className="hero-badge">2026 storm-ready roofing • premium installs • leak intelligence</p>
          <h1 className="hero-title">
            <span>Roofs that</span>
            <span>bounce back</span>
            <span>from brutal skies.</span>
          </h1>
          <p className="hero-copy">
            Apex RoofWorks blends craft roofing, drone inspections, GSAP-smooth digital reporting, and white-glove project care for homes that deserve a crown, not a cover.
          </p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => scrollTo("contact", "Hero quote CTA")}>Build my roof plan</button>
            <a className="outline-btn" href="tel:+18005550149" onClick={() => recordActivity("Hero phone CTA clicked")}>Emergency leak call</a>
          </div>
          <div className="hero-stats">
            <article className="hero-stat"><strong>4.98★</strong><span>client roof joy</span></article>
            <article className="hero-stat"><strong>18k+</strong><span>shingles placed weekly</span></article>
            <article className="hero-stat"><strong>0%</strong><span>mess-left-behind promise</span></article>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-card magnetic-card">
            <img src="/roofing/hero-roofing.jpg" alt="Luxury roof installation by Apex RoofWorks" />
            <div className="hero-image-overlay">
              <span>Live roof scan</span>
              <strong>94% weather armor score</strong>
            </div>
          </div>
          <div className="roof-chip chip-one parallax-float">wind-rated valleys</div>
          <div className="roof-chip chip-two parallax-float">drone verified</div>
          <div className="roof-chip chip-three parallax-float">leak map ready</div>
        </div>
      </section>
    </header>
  );
}
