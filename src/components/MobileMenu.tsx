"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Site } from "@/lib/content";
import { SocialLinks } from "./SocialIcon";

type Project = { title: string; path: string };

/** Matches the CSS breakpoint where the full nav appears (see globals.css). */
const DESKTOP = "(min-width: 760px)";

/**
 * Menu button + full-screen panel for small screens.
 * The icon is a ring (like ❍) with two lines: opening turns the lines into an ×
 * and the ring turns 45° as it breaks into dots. Closing plays it in reverse.
 */
export default function MobileMenu({ site, projects }: { site: Site; projects: Project[] }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) button.current?.focus();
  }, []);

  // Close after navigating to another page.
  useEffect(() => close(), [pathname, close]);

  useEffect(() => {
    const root = document.documentElement;
    const outside = document.querySelectorAll<HTMLElement>("main, footer");
    root.classList.toggle("menu-open", open);
    outside.forEach((el) => (el.inert = open));
    if (open) panel.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const mq = matchMedia(DESKTOP);
    const onResize = () => mq.matches && close();
    if (open) {
      document.addEventListener("keydown", onKey);
      mq.addEventListener("change", onResize);
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
      root.classList.remove("menu-open");
      outside.forEach((el) => (el.inert = false));
    };
  }, [open, close]);

  let i = 0; // stagger index for the entrance animation
  const item = () => ({ style: { "--i": i++ } as React.CSSProperties });

  return (
    <>
      <button
        ref={button}
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="menu-btn-label" aria-hidden="true">
          <span>Menu</span>
          <span>Close</span>
        </span>
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <svg className="menu-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <circle className="menu-ring" cx="12" cy="12" r="10.5" pathLength={100} />
          <line className="menu-line menu-line-a" x1="7.5" y1="12" x2="16.5" y2="12" />
          <line className="menu-line menu-line-b" x1="7.5" y1="12" x2="16.5" y2="12" />
        </svg>
      </button>

      <div ref={panel} id="mobile-menu" className="mm-panel" data-open={open} inert={!open}>
        <span className="mm-deco glyph" aria-hidden="true">
          ❑
        </span>
        <nav aria-label="Menu">
          <ul className="mm-primary">
            <li {...item()}>
              <Link href="/#work" onClick={() => close()}>
                Work
                <ArrowUpRight className="mm-arrow" aria-hidden="true" strokeWidth={1.5} />
              </Link>
            </li>
            <li {...item()}>
              <Link href="/about/" onClick={() => close()}>
                About
                <ArrowUpRight className="mm-arrow" aria-hidden="true" strokeWidth={1.5} />
              </Link>
            </li>
          </ul>

          {projects.length > 0 && (
            <>
              <p className="mm-label" {...item()}>
                Case studies
              </p>
              <ul className="mm-projects">
                {projects.map((p) => (
                  <li key={p.path} {...item()}>
                    <Link href={p.path + "/"} onClick={() => close()} aria-current={pathname === p.path + "/" ? "page" : undefined}>
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="mm-social" {...item()}>
            <SocialLinks social={site.social} />
          </div>
        </nav>
      </div>
    </>
  );
}
