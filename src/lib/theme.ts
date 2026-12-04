"use client";

import { useEffect, useState } from "react";

/**
 * Dark/light theme, shared by every hidden theme switch (the ❍ in the home hero, the ❑ in
 * the footer). The theme lives on <html data-theme="light">, is remembered in localStorage,
 * and a script in layout.tsx applies it before the page paints.
 */
const KEY = "theme";

const isLight = () => document.documentElement.dataset.theme === "light";

/** Switch theme, fading the page's colors. Reads the page each time, so all switches stay in step. */
export function toggleTheme() {
  const root = document.documentElement;
  const next = !isLight();
  root.classList.add("theme-fade");
  if (next) root.dataset.theme = "light";
  else delete root.dataset.theme;
  try {
    localStorage.setItem(KEY, next ? "light" : "dark");
  } catch {}
  window.setTimeout(() => root.classList.remove("theme-fade"), 550);
}

/** True while the light theme is on; updates when any switch changes it. */
export function useLightTheme() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    setLight(isLight());
    const watch = new MutationObserver(() => setLight(isLight()));
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => watch.disconnect();
  }, []);
  return light;
}
