"use client";

import { useEffect } from "react";

/**
 * One observer for the whole page. Elements marked [data-reveal] fade and rise
 * into place once. Without JavaScript, or with reduced motion, content is simply visible.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window)) return;
    root.classList.add("js-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const watch = () =>
      document.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((el) => observer.observe(el));
    watch();

    return () => observer.disconnect();
  }, []);

  return null;
}
