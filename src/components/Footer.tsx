import Link from "next/link";
import type { Site } from "@/lib/content";
import PushThemeToggle from "./PushThemeToggle";
import { SocialLinks } from "./SocialIcon";

/** Laid out as on the Squarespace site: big sign-off on the left, ❑ top right, links and socials along the bottom. */
export default function Footer({ site }: { site: Site }) {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-h">
          <p>
            Thanks for stopping by{" "}
            <span className="emoji" aria-hidden="true">
              👋&#xFE0F;
            </span>
          </p>
          <p>Let&apos;s connect!</p>
        </div>
        <p className="glyph footer-glyph">
          <PushThemeToggle glyph="❑" />
        </p>
        <ul className="footer-links">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/#work">Work</Link>
          </li>
          <li>
            <Link href="/about/">About</Link>
          </li>
        </ul>
        <SocialLinks social={site.social} className="footer-social" />
      </div>
    </footer>
  );
}
