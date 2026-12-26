"use client";

import { useEffect } from "react";

// When arriving on a page from another route with a #hash (e.g. "/#why-us"),
// Next.js can land at the top before the section is laid out. Scroll to the
// target once the page has rendered.
export function HashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    }, 50);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
