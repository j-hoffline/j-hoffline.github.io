import { Marked, type Tokens } from "marked";
import { mediaSize } from "./media-size";

/**
 * Markdown -> HTML, with three small custom blocks so every case study
 * formats the same way without hand-written HTML:
 *
 * ```stats              one callout per line:  figure | description
 * ```dodont             "+ " lines go in Do, "- " lines go in Don't
 * ```decision           Decision: … / Benefit: … / Cost: …   (a tradeoff row)
 * ```ia                 an information-architecture tree: a root, "# group" lines, "- item" lines
 * ```scroll             path | caption, optional "mobile: path"   (a tall screenshot in a frame you scroll inside)
 *
 * An image with a title becomes a figure with a caption:
 * ![alt text](/images/foo.png "Caption shown under the image")
 * Several images in one paragraph (no blank line between them) sit side by side.
 * A .mp4 path becomes a silent looping video, with /videos/foo.jpg as its poster.
 */

const md = new Marked({ gfm: true });

const inline = (s: string) => md.parseInline(s.trim()) as string;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function stats(text: string) {
  const items = text
    .split("\n")
    .filter((l) => l.trim())
    .map((l) => {
      const [fig, ...rest] = l.split("|");
      // Word figures ("Highly Likely") get a smaller size than numbers, and may wrap after a slash.
      const cls = fig.trim().length > 6 ? "stat-fig stat-fig-words" : "stat-fig";
      const figHtml = inline(fig).replace(/\//g, "/<wbr>");
      return `<div class="stat"><p class="${cls}">${figHtml}</p><p class="stat-desc">${inline(rest.join("|"))}</p></div>`;
    });
  return `<div class="stats">${items.join("")}</div>`;
}

function dodont(text: string) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const list = (sign: string) =>
    lines.filter((l) => l.startsWith(sign)).map((l) => `<li>${inline(l.slice(1))}</li>`).join("");
  const [doLabel, dontLabel] = (lines.find((l) => l.startsWith("labels:"))?.slice(7) ?? "Do | Don't")
    .split("|")
    .map((s) => s.trim());
  return `<div class="dodont"><div class="do"><p class="dodont-h">${esc(doLabel)}</p><ul>${list("+")}</ul></div><div class="dont"><p class="dodont-h">${esc(dontLabel)}</p><ul>${list("-")}</ul></div></div>`;
}

function decision(text: string) {
  const cells = text
    .split("\n")
    .filter((l) => l.includes(":"))
    .map((l) => {
      const i = l.indexOf(":");
      return `<div><p class="tradeoff-k">${esc(l.slice(0, i).trim())}</p><p>${inline(l.slice(i + 1))}</p></div>`;
    });
  return `<div class="tradeoff">${cells.join("")}</div>`;
}

/** An image, or a silent looping video when the file ends in .mp4 (poster: same name .jpg). */
function media(href: string, alt: string) {
  if (/\.mp4$/i.test(href)) {
    const poster = href.replace(/\.mp4$/i, ".jpg");
    return `<video src="${esc(href)}" poster="${esc(poster)}" aria-label="${esc(alt)}"${sizeAttrs(href)} autoplay muted loop playsinline controls preload="none"></video>`;
  }
  return `<img src="${esc(href)}" alt="${esc(alt)}"${sizeAttrs(href)} loading="lazy" />`;
}

/** width/height attributes, so the page doesn't jump as media loads */
function sizeAttrs(href: string) {
  const s = mediaSize(href);
  return s ? ` width="${s.width}" height="${s.height}"` : "";
}

/** In a side-by-side group, each figure's width follows its shape (--ar), so the media line up at equal heights. */
function figure(href: string, title: string | null | undefined, text: string, inGroup = false) {
  const s = inGroup ? mediaSize(href) : null;
  const style = s ? ` style="--ar:${(s.width / s.height).toFixed(4)}"` : "";
  const m = media(href, text);
  return `<figure${style}>${m}${title ? `<figcaption>${esc(title)}</figcaption>` : ""}</figure>`;
}

/** ```logos: one "path | name" per line. Logos sit in a row at one shared height on every screen size. */
function logos(text: string) {
  const items = text
    .split("\n")
    .filter((l) => l.trim())
    .map((l) => {
      const [src, ...rest] = l.split("|");
      const name = rest.join("|").trim();
      return `<figure><img src="${esc(src.trim())}" alt="${esc(name)} logo"${sizeAttrs(src.trim())} loading="lazy" /><figcaption>${esc(name)}</figcaption></figure>`;
    });
  return `<div class="logos">${items.join("")}</div>`;
}

/**
 * ```scroll: "path | caption", plus an optional "mobile: path" line.
 * A full-page screenshot in a fixed-height frame you scroll inside, with a small "scroll" hint above it.
 * With a mobile path, phones (below 760px) get the mobile screenshot instead.
 */
function scroll(text: string) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const mobileLine = lines.find((l) => /^mobile:/i.test(l));
  const mobile = mobileLine?.replace(/^mobile:/i, "").trim();
  const [src, ...rest] = (lines.find((l) => l !== mobileLine) ?? "").split("|");
  const caption = rest.join("|").trim();
  const href = src.trim();
  const img = `<img src="${esc(href)}" alt="${esc(caption)}"${sizeAttrs(href)} loading="lazy" />`;
  const pic = mobile ? `<picture><source media="(max-width: 759px)" srcset="${esc(mobile)}"${sizeAttrs(mobile)} />${img}</picture>` : img;
  const icon = `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><rect x="4.5" y="1.5" width="7" height="13" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 4.5v2.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`;
  return `<figure class="scroll-frame"><p class="scroll-hint">${icon}Scroll inside screenshot to see the full page</p><div class="scroll-frame-view" tabindex="0" role="region" aria-label="${esc(caption || "Full page")}, scrollable">${pic}</div>${caption ? `<figcaption>${esc(caption)}</figcaption>` : ""}</figure>`;
}

const PIN = `<svg class="ia-pin" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M6 11s4-3.6 4-6.6A4 4 0 0 0 2 4.4C2 7.4 6 11 6 11Z" fill="currentColor"/><circle cx="6" cy="4.5" r="1.4" fill="var(--bg)"/></svg>`;

/**
 * ```ia: a site's information architecture as a tree.
 *   Root name | note            (first line, e.g. "Police Data | 7 dimensions, 25 measures")
 *   # Group                     (a branch)
 *   - Item                      (a leaf in the branch above; end with "(map)" to mark it with a map pin)
 *   caption: Caption text       (optional)
 */
function ia(text: string) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const caption = lines.find((l) => /^caption:/i.test(l))?.replace(/^caption:/i, "").trim();
  const [rootName, ...rootNote] = (lines.find((l) => !/^(#|-|caption:)/i.test(l)) ?? "").split("|");
  const groups: { name: string; items: { name: string; map: boolean }[] }[] = [];
  for (const l of lines) {
    if (l.startsWith("#")) groups.push({ name: l.replace(/^#+/, "").trim(), items: [] });
    else if (l.startsWith("-") && groups.length) {
      const name = l.slice(1).trim();
      const map = /\(map\)$/i.test(name);
      groups[groups.length - 1].items.push({ name: name.replace(/\(map\)$/i, "").trim(), map });
    }
  }
  const anyMap = groups.some((g) => g.items.some((i) => i.map));
  const dims = groups
    .map((g) => {
      const items = g.items
        .map((i) => `<li${i.map ? ' class="has-map"' : ""}>${i.map ? PIN : ""}${inline(i.name)}${i.map ? '<span class="sr-only"> (has a map view)</span>' : ""}</li>`)
        .join("");
      const n = g.items.length;
      return `<li class="ia-dim"><div class="ia-card"><p class="ia-dim-h"><span>${inline(g.name)}</span><span class="ia-count">${n} ${n === 1 ? "measure" : "measures"}</span></p><ul class="ia-items">${items}</ul></div></li>`;
    })
    .join("");
  const legend = anyMap ? `<span class="ia-legend">${PIN}Has a “See Data on a Map” link</span>` : "";
  const cap = caption || legend ? `<figcaption>${legend}${caption ? esc(caption) : ""}</figcaption>` : "";
  return `<figure class="ia"><div class="ia-root"><span class="ia-root-name">${inline(rootName)}</span>${rootNote.length ? `<span class="ia-root-note">${inline(rootNote.join("|"))}</span>` : ""}</div><ol class="ia-dims">${dims}</ol>${cap}</figure>`;
}

md.use({
  renderer: {
    code({ text, lang }) {
      if (lang === "logos") return logos(text);
      if (lang === "scroll") return scroll(text);
      if (lang === "ia") return ia(text);
      if (lang === "stats") return stats(text);
      if (lang === "dodont") return dodont(text);
      if (lang === "decision") return decision(text);
      return false; // fall back to the default code block
    },
    // A paragraph holding only images: one image becomes a figure, several sit side by side.
    paragraph({ tokens }) {
      const images = tokens.filter((t): t is Tokens.Image => t.type === "image");
      const onlyImages = images.length > 0 && tokens.every((t) => t.type === "image" || (t.type === "text" && !t.raw.trim()) || t.type === "br");
      if (!onlyImages) return false;
      if (images.length === 1) return figure(images[0].href, images[0].title, images[0].text);
      return `<div class="gallery">${images.map((t) => figure(t.href, t.title, t.text, true)).join("")}</div>`;
    },
    image({ href, title, text }) {
      // Inline image inside text: no caption.
      return media(href, text);
    },
  },
});

export function renderMarkdown(source: string): string {
  return md.parse(source) as string;
}

export function renderInline(source: string): string {
  return inline(source);
}

/** Splits a case study body into an intro and its "## " sections, which the page numbers 01, 02, 03… */
export function splitSections(body: string) {
  const parts = body.split(/^## +/m);
  const intro = parts.shift()?.trim() ?? "";
  const sections = parts.map((p) => {
    const nl = p.indexOf("\n");
    const title = (nl === -1 ? p : p.slice(0, nl)).trim();
    const content = nl === -1 ? "" : p.slice(nl + 1).trim();
    return { title, html: renderMarkdown(content) };
  });
  return { intro: intro ? renderMarkdown(intro) : "", sections };
}
