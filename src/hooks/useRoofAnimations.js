import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useRoofAnimations({ adminOpen, appRef, activeSlide }) {
  useEffect(() => {
    if (adminOpen) return;
    const ctx = gsap.context(() => {
      gsap.set(".hero-badge, .hero-title span, .hero-copy, .hero-actions, .hero-stat, .hero-orb", { autoAlpha: 0 });

      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .to(".nav-shell", { y: 0, autoAlpha: 1, duration: 0.9, ease: "elastic.out(1, 0.75)" })
        .fromTo(".hero-image-card", { y: 80, rotate: -4, scale: 0.9, autoAlpha: 0 }, { y: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 1.15, ease: "elastic.out(1, 0.72)" }, "-=0.45")
        .to(".hero-badge", { autoAlpha: 1, y: 0, duration: 0.65 }, "-=0.75")
        .fromTo(".hero-title span", { y: 95, rotateX: -65, transformOrigin: "0% 50%" }, { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.9, stagger: 0.08, ease: "back.out(1.9)" }, "-=0.55")
        .to(".hero-copy", { autoAlpha: 1, y: 0, duration: 0.75 }, "-=0.45")
        .to(".hero-actions", { autoAlpha: 1, y: 0, duration: 0.7, ease: "back.out(1.8)" }, "-=0.35")
        .to(".hero-stat", { autoAlpha: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.06, ease: "elastic.out(1, 0.55)" }, "-=0.35")
        .to(".hero-orb", { autoAlpha: 1, scale: 1, duration: 1.2, stagger: 0.09, ease: "elastic.out(1, 0.42)" }, "-=0.75");

      gsap.to(".hero-image-card", {
        y: -20,
        rotate: 1.5,
        duration: 3.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      gsap.utils.toArray(".magnetic-card").forEach((card) => {
        const image = card.querySelector("img");
        card.addEventListener("mousemove", (event) => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;
          gsap.to(card, { rotateY: x / 28, rotateX: -y / 32, y: -8, duration: 0.35, ease: "power2.out" });
          if (image) gsap.to(image, { scale: 1.1, duration: 0.5, ease: "power2.out" });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(card, { rotateY: 0, rotateX: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.65)" });
          if (image) gsap.to(image, { scale: 1, duration: 0.6, ease: "power3.out" });
        });
      });

      gsap.utils.toArray(".reveal-bounce").forEach((element, index) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 92, scale: 0.88, rotate: index % 2 ? 2.5 : -2.5 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotate: 0,
            duration: 1.05,
            ease: "elastic.out(1, 0.72)",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray(".service-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 115, rotate: index % 2 ? 6 : -6, scale: 0.84 },
          {
            autoAlpha: 1,
            y: 0,
            rotate: 0,
            scale: 1,
            duration: 1.05,
            ease: "elastic.out(1, 0.68)",
            scrollTrigger: { trigger: card, start: "top 88%", toggleActions: "play none none reverse" },
          }
        );
      });

      gsap.utils.toArray(".parallax-float").forEach((element) => {
        gsap.to(element, {
          y: -100,
          rotate: 8,
          ease: "none",
          scrollTrigger: { trigger: element, start: "top bottom", end: "bottom top", scrub: 1.25 },
        });
      });

      gsap.utils.toArray(".marquee-row .marquee-track").forEach((track) => {
        const direction = track.parentElement.dataset.direction;
        const speed = Number(track.parentElement.dataset.speed || 28);
        gsap.fromTo(
          track,
          { xPercent: direction === "right" ? -50 : 0 },
          { xPercent: direction === "right" ? 0 : -50, duration: speed, ease: "none", repeat: -1 }
        );
      });

      gsap.utils.toArray(".marquee-column .marquee-track").forEach((track) => {
        const direction = track.parentElement.dataset.direction;
        const speed = Number(track.parentElement.dataset.speed || 26);
        gsap.fromTo(
          track,
          { yPercent: direction === "down" ? -50 : 0 },
          { yPercent: direction === "down" ? 0 : -50, duration: speed, ease: "none", repeat: -1 }
        );
      });

      gsap.to(".cta-glow", {
        scale: 1.18,
        opacity: 0.7,
        duration: 2.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      gsap.to(".floating-call", {
        y: -12,
        rotate: 2,
        duration: 1.6,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }, appRef);

    return () => ctx.revert();
  }, [adminOpen, appRef]);

  useEffect(() => {
    if (adminOpen) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".carousel-visual-active",
        { autoAlpha: 0, scale: 0.78, rotate: -8, x: 60 },
        { autoAlpha: 1, scale: 1, rotate: 0, x: 0, duration: 0.85, ease: "elastic.out(1, 0.68)" }
      );
      gsap.fromTo(
        ".carousel-copy-active > *",
        { autoAlpha: 0, y: 28, rotateX: -18 },
        { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.6, stagger: 0.055, ease: "back.out(1.8)" }
      );
      gsap.fromTo(
        ".orbit-dot.is-active",
        { scale: 0.72, rotate: -45 },
        { scale: 1.12, rotate: 0, duration: 0.62, ease: "elastic.out(1, 0.5)" }
      );
    }, appRef);
    return () => ctx.revert();
  }, [activeSlide, adminOpen, appRef]);
}
