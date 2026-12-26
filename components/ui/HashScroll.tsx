"use client";

import { useEffect } from "react";

// When arriving on a page from another route with a #hash (e.g. "/#why-us"),
// Next.js can land at the top, and images/fonts loading afterwards can shift
// the section. Jump to the target, then re-check a few times while the page
// settles, stopping as soon as the visitor scrolls on their own.
export function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;

    const root = document.documentElement;
    let cancelled = false;

    const jump = () => {
      if (cancelled) return;
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (Math.abs(window.scrollY - top) < 2) return;
      // Plain jump (no smooth scrolling) works the same in every browser.
      const previous = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, top);
      root.style.scrollBehavior = previous;
    };

    const stop = () => {
      cancelled = true;
    };
    window.addEventListener("wheel", stop, { passive: true, once: true });
    window.addEventListener("touchstart", stop, { passive: true, once: true });
    window.addEventListener("keydown", stop, { once: true });

    const timers = [0, 100, 300, 700, 1200].map((ms) => window.setTimeout(jump, ms));
    window.addEventListener("load", jump, { once: true });

    return () => {
      cancelled = true;
      timers.forEach(window.clearTimeout);
      window.removeEventListener("load", jump);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);
  return null;
}
