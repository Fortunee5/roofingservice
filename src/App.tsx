// @ts-nocheck
import { useEffect, useRef, useState } from "react";
import AdminPortal from "./components/AdminPortal";
import FloatingCall from "./components/FloatingCall";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MarqueeRows from "./components/MarqueeRows";
import Services from "./components/Services";
import CarouselShowcase from "./components/CarouselShowcase";
import About from "./components/About";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { defaultForm, slides } from "./data/roofingData";
import { LEADS_KEY, getStored, makeId, recordActivity } from "./utils/activity";
import { useRoofAnimations } from "./hooks/useRoofAnimations";

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [adminOpen, setAdminOpen] = useState(false);
  const [form, setForm] = useState(defaultForm);
  const [formState, setFormState] = useState("idle");
  const formTouched = useRef(false);
  const appRef = useRef(null);

  useEffect(() => {
    recordActivity("Website visit", {
      referrer: document.referrer || "direct",
      landing: window.location.pathname,
    });
  }, []);

  useEffect(() => {
    if (adminOpen) return;
    const sections = document.querySelectorAll("[data-track-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.dataset.seen) {
            entry.target.dataset.seen = "true";
            recordActivity("Section viewed", { section: entry.target.dataset.trackSection });
          }
        });
      },
      { threshold: 0.42 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [adminOpen]);

  useEffect(() => {
    if (adminOpen) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => {
        const next = (current + 1) % slides.length;
        recordActivity("Carousel auto advanced", { slide: slides[next].kicker });
        return next;
      });
    }, 6200);
    return () => window.clearInterval(timer);
  }, [adminOpen]);

  useRoofAnimations({ adminOpen, appRef, activeSlide });

  const selectSlide = (index, source = "manual") => {
    setActiveSlide(index);
    recordActivity("Carousel slide selected", { source, slide: slides[index].kicker });
  };

  const scrollTo = (id, label) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      recordActivity("Navigation clicked", { label, target: id });
    }
  };

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (!formTouched.current) {
      formTouched.current = true;
      recordActivity("Quote form started", { firstField: field });
    }
    recordActivity("Quote form field changed", { field, characters: String(value).length });
  };

  const submitQuote = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.details.trim()) {
      setFormState("error");
      recordActivity("Quote submission blocked", { reason: "missing required fields" });
      return;
    }

    const lead = {
      ...form,
      id: makeId(),
      createdAt: new Date().toISOString(),
      createdReadable: new Date().toLocaleString(),
    };
    const leads = getStored(LEADS_KEY, []);
    localStorage.setItem(LEADS_KEY, JSON.stringify([lead, ...leads].slice(0, 180)));
    recordActivity("Quote request submitted", {
      name: form.name,
      service: form.service,
      urgency: form.urgency,
      detailCharacters: form.details.length,
    });
    setForm(defaultForm);
    formTouched.current = false;
    setFormState("success");
  };

  const openAdmin = () => {
    setAdminOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    recordActivity("Footer copyright clicked", { destination: "admin portal" });
  };

  if (adminOpen) {
    return <AdminPortal onExit={() => setAdminOpen(false)} />;
  }

  return (
    <div className="site-shell" ref={appRef}>
      <div className="noise-layer" />
      <FloatingCall />
      <Navbar scrollTo={scrollTo} />
      <Hero scrollTo={scrollTo} />
      <MarqueeRows />
      <main>
        <Services />
        <CarouselShowcase activeSlide={activeSlide} selectSlide={selectSlide} />
        <About />
        <Process />
        <Contact form={form} formState={formState} updateForm={updateForm} submitQuote={submitQuote} />
      </main>
      <Footer openAdmin={openAdmin} />
    </div>
  );
}
