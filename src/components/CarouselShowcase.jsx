import { slides } from "../data/roofingData";

export default function CarouselShowcase({ activeSlide, selectSlide }) {
  return (
    <section id="carousel" className="section carousel-section" data-track-section="Roof showcase carousel">
      <div className="carousel-copy carousel-copy-active">
        <p className="eyebrow">Rare Orbit Carousel</p>
        <h2>{slides[activeSlide].title}</h2>
        <p>{slides[activeSlide].text}</p>
        <div className="metric-pill" style={{ "--accent": slides[activeSlide].tint }}>
          <strong>{slides[activeSlide].metric}</strong>
          <span>{slides[activeSlide].metricLabel}</span>
        </div>
      </div>
      <div className="orbit-carousel">
        <div className="orbit-ring" />
        {slides.map((slide, index) => {
          const angle = (360 / slides.length) * index;
          return (
            <button
              key={slide.kicker}
              className={`orbit-dot ${activeSlide === index ? "is-active" : ""}`}
              style={{ "--angle": `${angle}deg`, "--accent": slide.tint }}
              onClick={() => selectSlide(index, "orbit dot")}
              aria-label={`Show ${slide.kicker}`}
            >
              <img src={slide.image} alt="" />
            </button>
          );
        })}
        <div className="carousel-visual carousel-visual-active" style={{ "--accent": slides[activeSlide].tint }}>
          <img src={slides[activeSlide].image} alt={slides[activeSlide].kicker} />
          <div>
            <span>{slides[activeSlide].kicker}</span>
            <strong>{String(activeSlide + 1).padStart(2, "0")}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
