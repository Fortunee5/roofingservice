export default function Navbar({ scrollTo }) {
  return (
    <nav className="nav-shell">
      <button className="brand-mark" onClick={() => scrollTo("home", "Home")}> 
        <span className="brand-icon">A</span>
        <span>
          <strong>Apex RoofWorks</strong>
          <small>Skyline armor studio</small>
        </span>
      </button>
      <div className="nav-links">
        <button onClick={() => scrollTo("services", "Services")}>Services</button>
        <button onClick={() => scrollTo("carousel", "Showcase")}>Showcase</button>
        <button onClick={() => scrollTo("process", "Process")}>Process</button>
        <button onClick={() => scrollTo("contact", "Contact")}>Contact</button>
      </div>
      <button className="nav-cta" onClick={() => scrollTo("contact", "Header quote CTA")}>Get roof quote</button>
    </nav>
  );
}
