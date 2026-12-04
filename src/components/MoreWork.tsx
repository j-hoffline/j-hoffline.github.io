"use client";

import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { ProjectRow } from "./ProjectCard";
import type { WorkItem } from "./WorkFilter";

/**
 * The end of a case study: every other project as a "More projects" row,
 * with skill chips that narrow the list. The filter stays on this page only.
 */
export default function MoreWork({ work }: { work: WorkItem[] }) {
  const [active, setActive] = useState<string | null>(null);

  // Skills ordered by how many of these projects use them, then A–Z (same as the home page).
  const skills = useMemo(() => {
    const count = new Map<string, number>();
    work.forEach((w) => w.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
    return [...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [work]);

  const shown = active ? work.filter((w) => w.tags.includes(active)) : work;

  return (
    <section className="more wrap split" aria-labelledby="more-h">
      <h2 className="block-h" id="more-h">
        More of my work
      </h2>
      <div>
        <div className="filters" role="group" aria-label="Filter projects by skill">
          {skills.map(([skill, n]) => (
            <button
              key={skill}
              type="button"
              className="chip"
              aria-pressed={active === skill}
              onClick={() => setActive(active === skill ? null : skill)}
            >
              {skill}
              <span className="chip-count" aria-label={`${n} projects`}>
                {n}
              </span>
            </button>
          ))}
          {active && (
            <button type="button" className="filter-clear" onClick={() => setActive(null)}>
              <X aria-hidden="true" strokeWidth={1.5} /> Clear filter
            </button>
          )}
        </div>

        <p className="sr-only" aria-live="polite">
          {active ? `${shown.length} ${shown.length === 1 ? "project" : "projects"} in ${active}` : ""}
        </p>

        <ul className="rows">
          {shown.map((w) => (
            <ProjectRow key={w.id} work={w} />
          ))}
        </ul>
      </div>
    </section>
  );
}
