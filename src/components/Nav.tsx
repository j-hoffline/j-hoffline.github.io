import Link from "next/link";
import type { Site } from "@/lib/content";
import MobileMenu from "./MobileMenu";
import { SocialLinks } from "./SocialIcon";

export default function Nav({ site, projects }: { site: Site; projects: { title: string; path: string }[] }) {
  return (
    <header className="nav wrap">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Link className="logo" href="/">
        {site.name}
      </Link>
      <nav className="nav-desktop" aria-label="Main">
        <ul className="nav-links">
          <li>
            <Link href="/#work">Work</Link>
          </li>
          <li>
            <Link href="/about/">About</Link>
          </li>
        </ul>
        <SocialLinks social={site.social} />
      </nav>
      <MobileMenu site={site} projects={projects} />
    </header>
  );
}
