import { recordActivity } from "../utils/activity";

export default function Contact({ form, formState, updateForm, submitQuote }) {
  return (
    <section id="contact" className="section cta-section" data-track-section="Contact CTA">
      <div className="cta-glow" />
      <div className="cta-copy reveal-bounce">
        <p className="eyebrow">Tell us exactly what your roof needs</p>
        <h2>Drop a detailed roof specification and let admin see the request instantly.</h2>
        <p>
          Share your roof issue, preferred material, urgency, budget, and contact method. This frontend demo stores the request in the local admin dashboard.
        </p>
        <div className="cta-contact-cards">
          <a href="tel:+18005550149" onClick={() => recordActivity("CTA call link clicked")}>Call: +1 800 555 0149</a>
          <a href="mailto:admin@apexroofworks.example" onClick={() => recordActivity("CTA email link clicked")}>admin@apexroofworks.example</a>
        </div>
      </div>

      <form className="quote-form reveal-bounce" onSubmit={submitQuote}>
        <div className="form-grid two">
          <label>
            Full name *
            <input value={form.name} onChange={(event) => updateForm("name", event.target.value)} placeholder="Your name" />
          </label>
          <label>
            Phone or email *
            <input value={form.contact} onChange={(event) => updateForm("contact", event.target.value)} placeholder="How should admin reach you?" />
          </label>
        </div>
        <label>
          Roof address
          <input value={form.address} onChange={(event) => updateForm("address", event.target.value)} placeholder="Street, city, state" />
        </label>
        <div className="form-grid two">
          <label>
            Service
            <select value={form.service} onChange={(event) => updateForm("service", event.target.value)}>
              <option>Roof Replacement</option>
              <option>Storm Damage Restoration</option>
              <option>Metal Roof System</option>
              <option>Leak Repair</option>
              <option>Gutters and Fascia</option>
              <option>Drone Inspection</option>
            </select>
          </label>
          <label>
            Urgency
            <select value={form.urgency} onChange={(event) => updateForm("urgency", event.target.value)}>
              <option>Emergency today</option>
              <option>This week</option>
              <option>This month</option>
              <option>Planning ahead</option>
            </select>
          </label>
        </div>
        <div className="form-grid two">
          <label>
            Roof type
            <select value={form.roofType} onChange={(event) => updateForm("roofType", event.target.value)}>
              <option>Not sure yet</option>
              <option>Asphalt shingles</option>
              <option>Metal</option>
              <option>Tile</option>
              <option>Flat / low slope</option>
              <option>Slate / luxury material</option>
            </select>
          </label>
          <label>
            Budget range
            <select value={form.budget} onChange={(event) => updateForm("budget", event.target.value)}>
              <option>Under $8k</option>
              <option>$8k - $18k</option>
              <option>$18k - $35k</option>
              <option>$35k+</option>
              <option>Need inspection first</option>
            </select>
          </label>
        </div>
        <label>
          Preferred contact
          <select value={form.preferred} onChange={(event) => updateForm("preferred", event.target.value)}>
            <option>Call me</option>
            <option>Text me</option>
            <option>Email me</option>
            <option>Send a project portal link</option>
          </select>
        </label>
        <label>
          Detailed specification *
          <textarea
            value={form.details}
            onChange={(event) => updateForm("details", event.target.value)}
            placeholder="Example: two-story home, missing shingles near chimney, want black architectural shingles, possible gutter replacement, need inspection before Friday..."
          />
        </label>
        {formState === "success" && <p className="form-success">Specification sent. Admin dashboard now contains this quote request.</p>}
        {formState === "error" && <p className="form-error">Please add your name, contact, and detailed specification.</p>}
        <button className="primary-btn full" type="submit">Send roof specification</button>
      </form>
    </section>
  );
}
