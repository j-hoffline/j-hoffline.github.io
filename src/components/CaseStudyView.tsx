import { getHome, type CaseStudy } from "@/lib/content";
import { renderInline, splitSections } from "@/lib/markdown";
import Media from "./Media";
import MoreWork from "./MoreWork";
import ThemeToggle from "./ThemeToggle";
import type { WorkItem } from "./WorkFilter";

/**
 * The one template every case study uses. Change the layout here and every
 * case study updates together.
 */
export default function CaseStudyView({ work, more }: { work: CaseStudy; more: WorkItem[] }) {
  const { intro, sections } = splitSections(work.body);
  // The same ❍ theme switch as the home hero (introGlyph in content/home.md).
  const glyph = getHome().introGlyph;
  const meta = [
    ["Role", work.role],
    ["Company", work.company],
    ["Project timeline", work.timeline],
    ["Launched", work.launched],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <article className="case">
      <header className="case-hero wrap">
        {glyph && (
          <p className="glyph glyph-xl">
            <ThemeToggle glyph={glyph} />
          </p>
        )}
        <h1>{work.headline}</h1>
        {work.subtitle && <p className="lede">{work.subtitle}</p>}
        {work.tags.length > 0 && <p className="tags">{work.tags.join(" • ")}</p>}
        {meta.length > 0 && (
          <dl className="meta">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
        {work.tldr && (
          <p className="tldr">
            <strong>TL;DR.</strong> <span dangerouslySetInnerHTML={{ __html: renderInline(work.tldr) }} />
          </p>
        )}
        {work.cover && <Media className="case-cover" src={work.cover} alt={work.coverAlt} />}
      </header>

      {intro && <div className="prose wrap" dangerouslySetInnerHTML={{ __html: intro }} />}

      {sections.map((s, i) => (
        <section className="case-section wrap" key={s.title} id={`s${i + 1}`}>
          <div className="section-head">
            <p className="num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h2>{s.title}</h2>
          </div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: s.html }} />
        </section>
      ))}

      {more.length > 0 && <MoreWork work={more} />}
    </article>
  );
}
