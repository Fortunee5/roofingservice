export default function Footer({ openAdmin }) {
  return (
    <footer className="site-footer">
      <div>
        <strong>Apex RoofWorks</strong>
        <span>Premium roofing systems, storm repair, and image-rich roof intelligence.</span>
      </div>
      <button className="footer-rights" onClick={openAdmin}>
        © 2026 Apex RoofWorks. Alright reserved.
      </button>
    </footer>
  );
}
