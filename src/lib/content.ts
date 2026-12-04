import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { mediaSize } from "./media-size";

const CONTENT = path.join(process.cwd(), "content");
const SHOW_DRAFTS = process.env.NODE_ENV !== "production";

export type CaseStudy = {
  /** File name without .md */
  id: string;
  /** URL the page lives at, e.g. /commons/ai-navigator */
  path: string;
  /** Old URLs that send visitors here (static redirect pages, so bookmarks keep working) */
  redirectFrom: string[];
  /** Card title on the home page */
  title: string;
  /** Big headline at the top of the case study (defaults to title) */
  headline: string;
  subtitle?: string;
  tags: string[];
  year?: number;
  role?: string;
  timeline?: string;
  launched?: string;
  company?: string;
  /** Shown in the "Recent Work" cards on the home page */
  featured: boolean;
  /** Lower numbers come first */
  order: number;
  /** false = listed on the home page without a link */
  page: boolean;
  draft: boolean;
  tldr?: string;
  /** Hero image or .mp4 at the top of the case study */
  cover?: string;
  coverAlt?: string;
  /** Image or .mp4 for the project card (defaults to cover) */
  card?: string;
  /** True when the card media is taller than wide (a phone screenshot): cards show it whole, centred, instead of cropping */
  cardPortrait: boolean;
  body: string;
};

function isPortrait(src?: string) {
  const s = src ? mediaSize(src) : null;
  return Boolean(s && s.height > s.width);
}

function read(file: string) {
  return matter(fs.readFileSync(file, "utf8"));
}

export function getCaseStudies(): CaseStudy[] {
  const dir = path.join(CONTENT, "work");
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = read(path.join(dir, f));
      const id = f.replace(/\.md$/, "");
      return {
        id,
        path: data.path ?? `/work/${id}`,
        redirectFrom: [data.redirectFrom ?? []].flat(),
        title: data.title,
        headline: data.headline ?? data.title,
        subtitle: data.subtitle,
        tags: data.tags ?? [],
        year: data.year,
        role: data.role,
        timeline: data.timeline,
        launched: data.launched,
        company: data.company,
        featured: Boolean(data.featured),
        order: data.order ?? 99,
        page: data.page !== false,
        draft: Boolean(data.draft),
        tldr: data.tldr,
        cover: data.cover,
        coverAlt: data.coverAlt,
        card: data.card,
        cardPortrait: isPortrait(data.card ?? data.cover),
        body: content,
      } satisfies CaseStudy;
    })
    .filter((c) => SHOW_DRAFTS || !c.draft)
    .sort((a, b) => a.order - b.order || (b.year ?? 0) - (a.year ?? 0));
}

export function getCaseStudyByPath(segments: string[]) {
  const p = "/" + segments.join("/");
  return getCaseStudies().find((c) => c.page && c.path.replace(/\/$/, "") === p);
}

/** Ends a site path with "/", the form every page is built at (trailingSlash in next.config). */
export function withSlash(p: string) {
  return p.endsWith("/") ? p : `${p}/`;
}

export type Redirect = { from: string; to: string; title?: string };

/**
 * Every old URL that should send visitors somewhere else:
 * `redirects` in site.json plus each case study's `redirectFrom`.
 */
export function getRedirects(): Redirect[] {
  const site = Object.entries(getSite().redirects ?? {}).map(([from, to]) => ({ from, to }));
  const work = getCaseStudies()
    .filter((c) => c.page)
    .flatMap((c) => c.redirectFrom.map((from) => ({ from, to: c.path, title: c.title })));
  return [...site, ...work].map((r) => ({ ...r, from: withSlash(r.from), to: withSlash(r.to) }));
}

export function getRedirectByPath(segments: string[]) {
  const p = withSlash("/" + segments.join("/"));
  return getRedirects().find((r) => r.from === p);
}

export type Home = {
  /** Text-art symbol shown above the intro */
  introGlyph?: string;
  intro: string;
  /** Smaller gray line under the intro */
  subintro?: string;
  glanceGlyph?: string;
  glance: string;
  columns: { title: string; glyph?: string; items: string[] }[];
};

export function getHome(): Home {
  const { data } = read(path.join(CONTENT, "home.md"));
  return data as Home;
}

export function getPage(name: string) {
  const { data, content } = read(path.join(CONTENT, `${name}.md`));
  return { data, content };
}

export type Site = {
  name: string;
  tagline: string;
  url: string;
  /** Old URL → new URL, for pages that aren't case studies (e.g. Squarespace's /home) */
  redirects?: Record<string, string>;
  /** icon: linkedin | github | medium | behance (see SocialIcon.tsx) */
  social: { label: string; href: string; icon?: string }[];
};

export function getSite(): Site {
  return JSON.parse(fs.readFileSync(path.join(CONTENT, "site.json"), "utf8"));
}
