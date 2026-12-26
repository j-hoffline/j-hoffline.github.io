import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { getCaseStudies, getSite } from "@/lib/content";
import "./globals.css";

const site = getSite();
const projects = getCaseStudies()
  .filter((c) => c.page)
  .map((c) => ({ title: c.title, path: c.path }));

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.tagline,
  openGraph: { siteName: site.name, type: "website" },
};

// Respect "reduce motion": stop autoplaying videos and give them controls instead.
// Listens in the capture phase so it also catches videos added by later page changes.
const reducedMotion = `(function(){var m=matchMedia('(prefers-reduced-motion: reduce)');document.addEventListener('play',function(e){if(m.matches&&e.target.tagName==='VIDEO'&&!e.target.dataset.userPlay){e.target.pause();e.target.controls=true;e.target.dataset.userPlay='1';}},true);})();`;

// Apply a saved light theme before the first paint (set by the ❍ toggle on the home page).
const savedTheme = `try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: savedTheme }} />
        {/* Fonts live in public/fonts (see the @font-face rules in globals.css). */}
        <link rel="preload" href="/fonts/fungis.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/poppins-400.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: reducedMotion }} />
      </head>
      <body>
        <Nav site={site} projects={projects} />
        <main id="main">{children}</main>
        <Footer site={site} />
        <BackToTop />
      </body>
    </html>
  );
}
