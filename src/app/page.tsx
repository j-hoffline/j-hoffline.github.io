import type { Metadata } from "next";
import ThemeToggle from "@/components/ThemeToggle";
import WorkFilter from "@/components/WorkFilter";
import { getCaseStudies, getHome } from "@/lib/content";
import { renderInline } from "@/lib/markdown";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const home = getHome();
  // Leave out the body text: the filter runs in the browser and only needs card data.
  const work = getCaseStudies().map(({ body, ...card }) => card);

  return (
    <>
      <section className="hero wrap">
        {home.introGlyph && (
          <p className="glyph glyph-xl">
            <ThemeToggle glyph={home.introGlyph} />
          </p>
        )}
        <h1 dangerouslySetInnerHTML={{ __html: renderInline(home.intro) }} />
        {home.subintro && <p className="lede hero-sub" dangerouslySetInnerHTML={{ __html: renderInline(home.subintro) }} />}
      </section>

      <WorkFilter work={work} />

      <section className="wrap block split glance">
        <h2 className="block-h">
          At a glance
          {home.glanceGlyph && (
            <>
              {" "}
              <span className="glyph glyph-flip" aria-hidden="true">
                {home.glanceGlyph}
              </span>
            </>
          )}
        </h2>
        <div>
          <p className="glance-text">{home.glance}</p>
          <div className="columns">
            {home.columns.map((c) => (
              <div key={c.title}>
                <h3>
                  {c.title}
                  {c.glyph && (
                    <span className="glyph" aria-hidden="true">
                      {" "}
                      {c.glyph}
                    </span>
                  )}
                </h3>
                <ul>
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
