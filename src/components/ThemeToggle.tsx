"use client";

import { useEffect, useRef, useState } from "react";
import { toggleTheme, useLightTheme } from "@/lib/theme";

/**
 * The ❍ in the home hero, quietly doubling as a dark/light switch (see lib/theme.ts). It looks
 * the same as before; clicking it turns the glyph half a turn (like a moon changing phase)
 * while the page's colors fade to the other theme.
 */
export default function ThemeToggle({ glyph }: { glyph: string }) {
  const light = useLightTheme();
  const [turns, setTurns] = useState(0);

  const ink = useRef<HTMLSpanElement>(null);

  // Turn around the centre of the drawn circle, not the centre of the text box (which sits a
  // little higher or lower depending on the font), so the glyph doesn't drift as it turns.
  useEffect(() => {
    const el = ink.current;
    const text = el?.firstChild;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!el || !text || !ctx) return;
    const cs = getComputedStyle(el);
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const m = ctx.measureText(glyph);
    if (!m.fontBoundingBoxAscent) return; // older browsers: keep the default centre
    const range = document.createRange();
    range.selectNodeContents(text);
    const box = range.getBoundingClientRect();
    const span = el.getBoundingClientRect();
    const size = parseFloat(cs.fontSize);
    const baseline = box.top + m.fontBoundingBoxAscent;
    const x = box.left + (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2 - span.left;
    const y = baseline - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2 - span.top;
    el.style.transformOrigin = `${(x / size).toFixed(3)}em ${(y / size).toFixed(3)}em`;
  }, [glyph]);

  const toggle = () => {
    toggleTheme();
    setTurns((t) => t + 1);
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      style={{ "--turns": turns } as React.CSSProperties}
    >
      <span ref={ink} aria-hidden="true">
        {glyph}
      </span>
    </button>
  );
}
