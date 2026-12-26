"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { CaseStudy } from "@/lib/content";
import CardMedia from "./CardMedia";
import { FeaturedCard, ProjectRow } from "./ProjectCard";

/** The case study fields the home page needs (leaves out the body text). */
export type WorkItem = Omit<CaseStudy, "body">;

const PARAM = "skill";

/** Shown under the ❑ on a card for a project that's listed without a case study (page: false). */
const UNAVAILABLE = "Not currently available";

/**
 * Recent work + More projects, with skill filters above them.
 * No filter: the usual layout. A filter picked: every matching project in one
 * even grid, with its skill tags shown. The choice is kept in the URL (?skill=UX)
 * so a filtered view can be shared.
 */
export default function WorkFilter({ work }: { work: WorkItem[] }) {
  const [active, setActive] = useState<string | null>(null);

  // Skills ordered by how many projects use them, then A–Z.
  const skills = useMemo(() => {
    const count = new Map<string, number>();
    work.forEach((w) => w.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [work]);

  // Read ?skill= on load (the page is static, so this happens in the browser).
  useEffect(() => {
    const s = new URLSearchParams(location.search).get(PARAM);
    if (s && skills.some(([t]) => t === s)) setActive(s);
  }, [skills]);

  const choose = (skill: string | null) => {
    setActive(skill);
    const url = new URL(location.href);
    if (skill) url.searchParams.set(PARAM, skill);
    else url.searchParams.delete(PARAM);
    history.replaceState(history.state, "", url);
  };

  const featured = work.filter((w) => w.featured);
  const rest = work.filter((w) => !w.featured);
  const matches = active ? work.filter((w) => w.tags.includes(active)) : [];

  return (
    <>
      <section className="wrap block" id="work">
        <div className="work-head">
          <h2 className="block-h">{active ? `Work in ${active}` : "Recent work"}</h2>
          {active && (
            <button type="button" className="filter-clear" onClick={() => choose(null)}>
              <X aria-hidden="true" strokeWidth={1.5} /> Clear filter
            </button>
          )}
        </div>

        <div className="filters" role="group" aria-label="Filter work by skill">
          {skills.map(([skill, n]) => (
            <button
              key={skill}
              type="button"
              className="chip"
              aria-pressed={active === skill}
              onClick={() => choose(active === skill ? null : skill)}
            >
              {skill}
              <span className="chip-count" aria-label={`${n} projects`}>
                {n}
              </span>
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {active ? `${matches.length} ${matches.length === 1 ? "project" : "projects"} in ${active}` : ""}
        </p>

        {active ? (
          <ul className="grid" key={active}>
            {matches.map((w, i) => (
              <GridCard key={w.id} work={w} active={active} index={i} />
            ))}
          </ul>
        ) : (
          <div className="cards">
            {featured.map((w) => (
              <FeaturedCard key={w.id} work={w} />
            ))}
          </div>
        )}
      </section>

      {!active && (
        <section className="wrap block split">
          <h2 className="block-h">More projects</h2>
          <ul className="rows rows-inner">
            {rest.map((w) => (
              <ProjectRow key={w.id} work={w} />
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

/** One even-sized card in the filtered grid. */
function GridCard({ work, active, index }: { work: WorkItem; active: string; index: number }) {
  const media = work.card ?? work.cover;
  const inner = (
    <>
      {media ? (
        <CardMedia className="grid-img" src={media} alt={work.coverAlt} portrait={work.cardPortrait} />
      ) : (
        <div className="grid-img grid-img-empty">
          <span className="glyph" aria-hidden="true">
            ❑
          </span>
          {!work.page && <span className="grid-img-note">{UNAVAILABLE}</span>}
        </div>
      )}
      <div className="grid-body">
        <h3>
          {work.title}
          {work.page && <ArrowUpRight className="row-arrow" aria-hidden="true" strokeWidth={1.5} />}
        </h3>
        <ul className="grid-tags" aria-label="Skills">
          {work.tags.map((t) => (
            <li key={t} className={t === active ? "is-active" : undefined}>
              {t}
            </li>
          ))}
        </ul>
        {work.year && <p className="grid-year">{work.year}</p>}
        {work.draft && <span className="draft-badge">Draft, hidden in production</span>}
      </div>
    </>
  );
  return (
    <li className="grid-card" style={{ "--i": index } as React.CSSProperties}>
      {work.page ? <Link href={work.path + "/"}>{inner}</Link> : <div className="grid-static">{inner}</div>}
    </li>
  );
}
