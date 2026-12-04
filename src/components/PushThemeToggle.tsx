"use client";

import { useRef } from "react";
import { toggleTheme, useLightTheme } from "@/lib/theme";

const PRESSED = "translate(0.05em, 0.05em) scale(0.95)";

/**
 * The ❑ in the footer, also a hidden dark/light switch (see lib/theme.ts). It looks the same
 * at rest; pressing it sinks the square into its own shadow, like a key, and releasing lets it
 * ease back out as the page's colors fade to the other theme.
 * Each movement starts from wherever the square is at that moment, so presses never jump.
 */
export default function PushThemeToggle({ glyph }: { glyph: string }) {
  const light = useLightTheme();
  const ink = useRef<HTMLSpanElement>(null);

  const move = (to: string[], duration: number, easing: string) => {
    const el = ink.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = getComputedStyle(el).transform;
    el.getAnimations().forEach((a) => a.cancel());
    el.animate([{ transform: from === "none" ? "none" : from }, ...to.map((transform) => ({ transform }))], {
      duration,
      easing,
      fill: "forwards",
    });
  };

  const press = () => move([PRESSED], 110, "cubic-bezier(0.3, 0.7, 0.4, 1)");
  const release = () => move(["none"], 480, "cubic-bezier(0.22, 1, 0.36, 1)");

  return (
    <button
      type="button"
      className="theme-toggle push-toggle"
      onPointerDown={press}
      onPointerLeave={(e) => e.buttons && release()}
      onClick={(e) => {
        // Keyboard and quick taps: press and release in one smooth motion.
        if (e.detail === 0 || getComputedStyle(ink.current!).transform === "none") {
          move([PRESSED, "none"], 520, "cubic-bezier(0.33, 0, 0.2, 1)");
        } else release();
        toggleTheme();
      }}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
    >
      <span ref={ink} aria-hidden="true">
        {glyph}
      </span>
    </button>
  );
}
