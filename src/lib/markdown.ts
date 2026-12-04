import { Marked, type Tokens } from "marked";
import { mediaSize } from "./media-size";

/**
 * Markdown -> HTML, with three small custom blocks so every case study
 * formats the same way without hand-written HTML:
 *
 * ```stats              one callout per line:  figure | description
 * ```dodont             "+ " lines go in Do, "- " lines go in Don't
 * ```decision           Decision: … / Benefit: … / Cost: …   (a tradeoff row)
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

md.use({
  renderer: {
    code({ text, lang }) {
      if (lang === "logos") return logos(text);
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
