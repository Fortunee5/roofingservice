export const ACTIVITY_KEY = "apexroof_activity_stream";
export const LEADS_KEY = "apexroof_quote_leads";
export const ADMIN_SESSION_KEY = "apexroof_admin_session";

export function getStored(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

export function makeId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `roof-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function recordActivity(action, detail = {}) {
  if (typeof window === "undefined") return;
  const event = {
    id: makeId(),
    action,
    detail,
    at: new Date().toISOString(),
    time: new Date().toLocaleString(),
    viewport: `${window.innerWidth} × ${window.innerHeight}`,
    page: window.location.href,
    device: navigator.userAgent,
  };
  const current = getStored(ACTIVITY_KEY, []);
  localStorage.setItem(ACTIVITY_KEY, JSON.stringify([event, ...current].slice(0, 450)));
  window.dispatchEvent(new CustomEvent("apexroof:activity"));
}

export function summarizeActivities(activities, leads) {
  const quoteStarts = activities.filter((item) => item.action.includes("Quote form")).length;
  const sections = new Set(
    activities
      .filter((item) => item.detail && item.detail.section)
      .map((item) => item.detail.section)
  );
  return [
    { label: "Tracked events", value: activities.length },
    { label: "Quote leads", value: leads.length },
    { label: "Form touches", value: quoteStarts },
    { label: "Sections viewed", value: sections.size },
  ];
}
