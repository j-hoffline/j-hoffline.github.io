"use client";

import { useEffect, useState } from "react";

/**
 * A floating "back to top" button, drawn like the menu button's ring icon.
 * It shows only while the site header is out of view, and steps aside once the footer
 * comes into view, so it never covers the footer's ❑ or the last lines of the page.
 * Styles: BACK TO TOP part of globals.css.
 */
export default function BackToTop() {
  const [headerGone, setHeaderGone] = useState(false);
  const [footerShown, setFooterShown] = useState(false);

  useEffect(() => {
    const header = document.querySelector(".nav");
    const footer = document.querySelector(".footer");
    const watch = (el: Element | null, set: (v: boolean) => void, onHidden: boolean) => {
      if (!el) return;
      const io = new IntersectionObserver(([e]) => set(onHidden ? !e.isIntersecting : e.isIntersecting));
      io.observe(el);
      return io;
    };
    const a = watch(header, setHeaderGone, true);
    const b = watch(footer, setFooterShown, false);
    return () => {
      a?.disconnect();
      b?.disconnect();
    };
  }, []);

  const shown = headerGone && !footerShown;

  const toTop = () => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // The button hides once the header is back, so hand keyboard focus to the top of the page.
    document.querySelector<HTMLElement>(".nav .logo")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      className="to-top"
      data-shown={shown}
      onClick={toTop}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="10.5" />
        <path className="to-top-arrow" d="M12 16.5V7.5M8.5 11 12 7.5 15.5 11" />
      </svg>
    </button>
  );
}
