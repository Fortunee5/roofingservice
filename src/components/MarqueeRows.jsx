import { marqueeItems } from "../data/roofingData";

export default function MarqueeRows() {
  return (
    <section className="marquee-zone" aria-label="Roofing image marquee effects">
      <div className="marquee-row" data-direction="left" data-speed="31">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <figure className="marquee-tile" key={`row-a-${item.label}-${index}`}>
              <img src={item.image} alt={item.label} />
              <figcaption>{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="marquee-row marquee-row-small" data-direction="right" data-speed="38">
        <div className="marquee-track">
          {[...marqueeItems.slice().reverse(), ...marqueeItems.slice().reverse()].map((item, index) => (
            <figure className="marquee-tile" key={`row-b-${item.label}-${index}`}>
              <img src={item.image} alt={item.label} />
              <figcaption>{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
