import { recordActivity } from "../utils/activity";

export default function FloatingCall() {
  return (
    <a
      className="floating-call"
      href="tel:+18005550149"
      onClick={() => recordActivity("Floating call CTA clicked", { phone: "+1 800 555 0149" })}
    >
      <span>Call roof desk</span>
      <strong>+1 800 555 0149</strong>
    </a>
  );
}
