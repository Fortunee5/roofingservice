import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ADMIN_SESSION_KEY, ACTIVITY_KEY, LEADS_KEY, getStored, recordActivity, summarizeActivities } from "../utils/activity";

export default function AdminPortal({ onExit }) {
  const [authed, setAuthed] = useState(() => localStorage.getItem(ADMIN_SESSION_KEY) === "true");
  const [login, setLogin] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [activities, setActivities] = useState(() => getStored(ACTIVITY_KEY, []));
  const [leads, setLeads] = useState(() => getStored(LEADS_KEY, []));

  const refresh = () => {
    setActivities(getStored(ACTIVITY_KEY, []));
    setLeads(getStored(LEADS_KEY, []));
  };

  useEffect(() => {
    recordActivity("Admin portal opened", { source: "footer copyright" });
    const handler = () => refresh();
    window.addEventListener("storage", handler);
    window.addEventListener("apexroof:activity", handler);
    return () => {
      window.removeEventListener("storage", handler);
      window.removeEventListener("apexroof:activity", handler);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".admin-shell",
        { autoAlpha: 0, y: 40, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: "elastic.out(1, 0.72)" }
      );
      gsap.fromTo(
        ".admin-pop",
        { autoAlpha: 0, y: 34, rotateX: -14 },
        { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.8, stagger: 0.06, ease: "back.out(1.8)", delay: 0.2 }
      );
    });
    return () => ctx.revert();
  }, [authed]);

  const handleLogin = (event) => {
    event.preventDefault();
    if (login.username === "DSuperadmin" && login.password === "149LoginDetails") {
      localStorage.setItem(ADMIN_SESSION_KEY, "true");
      setAuthed(true);
      setError("");
      recordActivity("Admin login successful", { username: login.username });
      refresh();
      return;
    }
    setError("Access denied. Check the provided super admin credentials.");
    recordActivity("Admin login failed", { username: login.username || "blank" });
  };

  const clearLogs = () => {
    localStorage.removeItem(ACTIVITY_KEY);
    localStorage.removeItem(LEADS_KEY);
    recordActivity("Admin cleared stored activity and leads", { reset: true });
    refresh();
  };

  const logout = () => {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    setAuthed(false);
    recordActivity("Admin logged out");
  };

  const stats = summarizeActivities(activities, leads);

  return (
    <main className="admin-page">
      <div className="admin-aurora admin-aurora-one" />
      <div className="admin-aurora admin-aurora-two" />
      <section className="admin-shell">
        <button className="ghost-back" onClick={onExit}>
          ← Back to website
        </button>

        {!authed ? (
          <div className="admin-login admin-pop">
            <p className="eyebrow">Apex RoofWorks Command Room</p>
            <h1>Super admin access</h1>
            <p>
              Login to view every locally tracked user action, quote request, section visit, carousel interaction, and CTA event.
            </p>
            <form onSubmit={handleLogin} className="admin-login-form">
              <label>
                Username
                <input
                  value={login.username}
                  onChange={(event) => setLogin({ ...login, username: event.target.value })}
                  placeholder="DSuperadmin"
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  value={login.password}
                  onChange={(event) => setLogin({ ...login, password: event.target.value })}
                  placeholder="149LoginDetails"
                />
              </label>
              {error && <span className="form-error">{error}</span>}
              <button className="primary-btn full" type="submit">
                Unlock dashboard
              </button>
            </form>
          </div>
        ) : (
          <div className="admin-dashboard">
            <div className="admin-top admin-pop">
              <div>
                <p className="eyebrow">Live activity watchtower</p>
                <h1>Admin activity dashboard</h1>
                <p>Client-side storage captures website activity and quote specifications for this browser session.</p>
              </div>
              <div className="admin-actions">
                <button className="outline-btn" onClick={refresh}>Refresh</button>
                <button className="outline-btn danger" onClick={clearLogs}>Clear data</button>
                <button className="primary-btn" onClick={logout}>Logout</button>
              </div>
            </div>

            <div className="admin-stats">
              {stats.map((item) => (
                <article className="admin-stat admin-pop" key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </article>
              ))}
            </div>

            <div className="admin-grid">
              <section className="admin-card admin-pop">
                <div className="admin-card-head">
                  <h2>Quote specifications</h2>
                  <span>{leads.length} total</span>
                </div>
                <div className="lead-list">
                  {leads.length === 0 && <p className="empty-state">No quote requests yet. Submit the public CTA form to populate this feed.</p>}
                  {leads.map((lead) => (
                    <article className="lead-item" key={lead.id}>
                      <div>
                        <strong>{lead.name}</strong>
                        <span>{lead.createdReadable}</span>
                      </div>
                      <p>{lead.details}</p>
                      <dl>
                        <span><dt>Contact</dt><dd>{lead.contact}</dd></span>
                        <span><dt>Address</dt><dd>{lead.address}</dd></span>
                        <span><dt>Service</dt><dd>{lead.service}</dd></span>
                        <span><dt>Urgency</dt><dd>{lead.urgency}</dd></span>
                        <span><dt>Roof</dt><dd>{lead.roofType}</dd></span>
                        <span><dt>Budget</dt><dd>{lead.budget}</dd></span>
                        <span><dt>Preference</dt><dd>{lead.preferred}</dd></span>
                      </dl>
                    </article>
                  ))}
                </div>
              </section>

              <section className="admin-card admin-pop">
                <div className="admin-card-head">
                  <h2>User activity stream</h2>
                  <span>{activities.length} events</span>
                </div>
                <div className="activity-list">
                  {activities.length === 0 && <p className="empty-state">No tracked activity yet.</p>}
                  {activities.map((activity) => (
                    <article className="activity-item" key={activity.id}>
                      <div>
                        <strong>{activity.action}</strong>
                        <span>{activity.time}</span>
                      </div>
                      <p>{Object.keys(activity.detail || {}).length ? JSON.stringify(activity.detail) : "No extra detail"}</p>
                      <small>{activity.viewport}</small>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
