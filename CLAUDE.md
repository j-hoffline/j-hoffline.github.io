# jhoffline.studio — portfolio

Jonathan Hoff's portfolio. Next.js (App Router) exported as a static site and deployed to GitHub Pages at https://www.jhoffline.studio.

## Commands

- `npm run dev` — local preview at http://localhost:3000 (shows drafts)
- `npm run build` — static export to `out/` (drafts left out). Run this before pushing to catch errors.
- `npm run images` — copy Squarespace-hosted images into `public/images/` and rewrite links

Pushing to `main` deploys automatically through `.github/workflows/deploy.yml`.

## Where things live

- `content/work/*.md` — one file per case study. Front matter holds the card and hero data; the body holds the sections.
- `content/home.md`, `content/about.md`, `content/site.json` — home copy, about page, name, social links and `redirects` (old URL → new URL for pages that aren't case studies, e.g. Squarespace's `/home`).
- `src/app/globals.css` — all styling. **Design tokens are at the top**; change those before adding new CSS. A light theme overrides them under `:root[data-theme="light"]`, so new colors need a token with a light value too (never a hard-coded hex). The ❍ at the top of the home hero and every case study (`ThemeToggle.tsx`, turns) and the ❑ in the footer (`PushThemeToggle.tsx`, presses in) are hidden theme switches; both use `src/lib/theme.ts`.
- `public/fonts/` — self-hosted fonts: FUNGIS (display headings, section numbers) and Poppins (body). No Google Fonts.
- `public/images/` (WebP/JPEG) and `public/videos/` (silent MP4 + a same-named `.jpg` poster).
- `src/components/CaseStudyView.tsx` — the single template every case study uses.
- `src/components/MobileMenu.tsx` — menu button and full-screen menu below 760px. Its animation lives in the MOBILE MENU part of `globals.css`.
- `src/components/BackToTop.tsx` — floating back-to-top button, shown while the header is out of view and hidden once the footer is in view. Styles in the BACK TO TOP part of `globals.css`.
- `src/components/SocialIcon.tsx` — social icons (artwork from the Squarespace site). Each entry in `site.json` → `social` names its `icon`: linkedin, github, medium or behance.
- Breakpoints: 760px (menu button ↔ full nav), 1024px (side-by-side content stacks below it) and 1100px (editorial two-column layout: heading on the left, pinned in case study sections). They're listed with the tokens in `globals.css`.
- `src/lib/markdown.ts` — Markdown rendering and the custom blocks below.

## Case study conventions

- Every `## Heading` becomes a numbered section (01, 02…) automatically. Never type the numbers.
- `### Heading` is an uppercase sub-label inside a section.
- `path:` in front matter is the page URL: descriptive, lowercase, hyphenated (`/commons/police`). Never drop a URL that has been live: when a page moves, list its old URL in `redirectFrom: [/old-url]`, which builds a small page there that forwards to the new one (the resume, LinkedIn and bookmarks use the old Squarespace URLs). `src/app/sitemap.ts` lists current URLs only.
- `draft: true` hides a page from the live site but shows it in `npm run dev`.
- `page: false` lists a project on the home page without a link.
- `featured: true` puts it in the Recent work cards; `order:` sorts the list.
- `cover:` is the hero at the top of the case study; `card:` is the thumbnail on project cards (defaults to `cover`). Either can be an image or an `.mp4`. A portrait card image (taller than wide, like a phone screenshot) is shown whole and centred on cards instead of cropped. With neither, a filtered-view card shows the ❑ text art, which lightens on hover.
- Image with caption: `![alt text](/images/file.webp "Caption saying what to notice")`
- Video: same syntax with an `.mp4` path. It plays silently on loop, with `/videos/name.jpg` as its poster.
- Images on consecutive lines (no blank line between) sit side by side, e.g. before/after pairs or phone screens. Each column's width follows its image's shape, so they line up at the same height; captions stay under each. They stack below 1024px.
- Text-art symbols (❍ ☇ ✦ ✎ ❑) from the old site are set in `content/home.md` (`introGlyph`, `glanceGlyph`, column `glyph`) and in `Footer.tsx`. They render with the `.glyph` class.

Custom blocks (fenced code blocks with these names):

````
```stats
3x | increase in engaged users
85% | less time to find data
```

```dodont
labels: Do | Don't        (optional; defaults to Do | Don't)
+ something to do
- something to avoid
```

```decision
Decision: What I chose
Benefit: What it gained
Cost: What it gave up
```

```ia                     (information architecture: a root, its groups, and their items)
Police Data | 7 dimensions, 25 measures
# Use of Force
- Use of force incidents
- Calls for service received (map)     ("(map)" adds a map pin)
caption: Caption saying what to notice
```

```scroll                 (a tall screenshot in a fixed-height frame you scroll inside)
/images/full-page.webp | Caption saying what to notice
mobile: /images/full-page-mobile.webp   (optional; shown instead below 760px)
```

```logos                  (partner logos, one shared height, always in a row)
/images/logo-a.webp | Name shown under the logo
/images/logo-b.webp | Name shown under the logo
```
````

Logo files should be cropped tight to the artwork, with no padding, so equal heights look equal. Stat figures longer than six characters ("Highly Likely") are set smaller than numbers.

## Writing rules for case studies

When editing or drafting case study copy, follow these:

1. The top screen (headline, subtitle, meta, TL;DR, results) must explain what Jonathan did, for whom, and what changed.
2. Results come second, right after Background & Problem. Prefer real numbers; mark unconfirmed ones "(confirm)".
3. Headings state their point ("Home: the position as a sentence", not "The Design").
4. Show 3–4 key decisions as what it solves, what was chosen, and its cost (use the `decision` block).
5. "I" for Jonathan's own work, "we" for the team's.
6. Every image gets a caption saying what to notice.
7. Cut anything that doesn't show process, craft or strategy.
8. Short sentences, short paragraphs, plain words. No em-dash asides.

## Guardrails

- Keep it a static site: no server code, API routes, or features that need a Node server (GitHub Pages only serves files).
- Keep every live URL working (see `path:` and `redirectFrom` above).
- Don't add dependencies without asking.
- Never invent results, quotes or metrics. Ask Jonathan instead.
