"use client";

import { useEffect } from "react";

const revealSelector = [
  ".section-heading",
  ".highlight-card",
  ".product-card",
  ".clothing-image",
  ".clothing-copy",
  ".about-copy",
  ".value-card",
  ".process-grid > li",
  ".contact-card",
].join(", ");

export function ExperienceEnhancer() {
  useEffect(() => {
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const revealItems = Array.from(
      document.querySelectorAll<HTMLElement>(revealSelector),
    );

    root.classList.add("motion-ready");

    if (prefersReducedMotion.matches) {
      revealItems.forEach((item) => item.classList.add("reveal-visible"));
      return () => root.classList.remove("motion-ready");
    }

    revealItems.forEach((item, index) => {
      item.classList.add("reveal-item");
      item.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    revealItems.forEach((item) => observer.observe(item));

    const hero = document.querySelector<HTMLElement>(".hero");
    const heroVisual = document.querySelector<HTMLElement>(".hero-visual");
    const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;

    const updateHeroPosition = (event: PointerEvent) => {
      if (!hero || !heroVisual) return;

      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      heroVisual.style.setProperty("--hero-shift-x", `${x * 10}px`);
      heroVisual.style.setProperty("--hero-shift-y", `${y * 8}px`);
    };

    const resetHeroPosition = () => {
      heroVisual?.style.removeProperty("--hero-shift-x");
      heroVisual?.style.removeProperty("--hero-shift-y");
    };

    if (hero && supportsFinePointer) {
      hero.addEventListener("pointermove", updateHeroPosition);
      hero.addEventListener("pointerleave", resetHeroPosition);
    }

    return () => {
      observer.disconnect();
      hero?.removeEventListener("pointermove", updateHeroPosition);
      hero?.removeEventListener("pointerleave", resetHeroPosition);
      root.classList.remove("motion-ready");
    };
  }, []);

  return null;
}
