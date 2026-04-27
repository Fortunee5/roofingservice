import { services } from "../data/roofingData";
import { recordActivity } from "../utils/activity";

export default function Services() {
  return (
    <section id="services" className="section services-section" data-track-section="Services">
      <div className="section-heading reveal-bounce">
        <p className="eyebrow">Roofing services with swagger</p>
        <h2>Everything above your ceiling, redesigned for trust.</h2>
        <p>Pick a service card and we will track the interest for the admin feed while the interface bounces like a premium 2026 product launch.</p>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <article
            className="service-card magnetic-card"
            key={service.title}
            onClick={() => recordActivity("Service card clicked", { service: service.title })}
          >
            <img src={service.image} alt={service.title} />
            <div className="service-tag">{service.tag}</div>
            <div className="service-body">
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
