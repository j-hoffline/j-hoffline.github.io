import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getHome, getPage } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about/" } };

/** href: link the row (projects with a case study page). */
type Entry = { title: string; place: string; years?: string; href?: string };

/** One list of the CV: a row per entry, with an optional uppercase sub-label above it. */
function CvList({ label, entries }: { label?: string; entries: Entry[] }) {
  if (entries.length === 0) return null;
  return (
    <>
      {label && <h2 className="cv-sub">{label}</h2>}
      <ul className="rows">
        {entries.map((e) => (
          <li className="row cv-row" key={e.title + e.place}>
            <Row entry={e} />
          </li>
        ))}
      </ul>
    </>
  );
}

function Row({ entry: e }: { entry: Entry }) {
  const inner = (
    <>
      <span className="cv-title">
        <span className="row-title">
          {e.title}
          {e.href && <ArrowUpRight className="row-arrow" aria-hidden="true" strokeWidth={1.5} />}
        </span>
        <span className="cv-place">{e.place}</span>
      </span>
      {e.years && <span className="row-year">{e.years}</span>}
    </>
  );
  return e.href ? <Link href={e.href}>{inner}</Link> : <div>{inner}</div>;
}

/**
 * Experience, education and certificates come from the front matter of content/about.md.
 * Skills come from content/home.md (the columns under "At a glance").
 */
export default function AboutPage() {
  const { data, content } = getPage("about");
  const experience: Entry[] = (data.experience ?? [])
    .filter((x: { role?: string }) => x?.role)
    .map((x: { role: string; org?: string; years?: string }) => ({ title: x.role, place: x.org ?? "", years: x.years }));
  const education: Entry[] = (data.education ?? [])
    .filter((x: { degree?: string }) => x?.degree)
    .map((x: { degree: string; school?: string; years?: string }) => ({ title: x.degree, place: x.school ?? "", years: x.years }));
  const certificates: Entry[] = (data.certificates ?? [])
    .filter((x: { name?: string }) => x?.name)
    .map((x: { name: string; issuer?: string; date?: string }) => ({ title: x.name, place: x.issuer ?? "", years: x.date }));
  // Skills, tools and code: the same columns as the home page's "At a glance" (content/home.md).
  const skills = getHome().columns;
  const hasCv = experience.length + education.length + certificates.length + skills.length > 0;

  return (
    <div className="about wrap">
      {data.photo && <img className="about-photo" src={data.photo} alt={data.photoAlt ?? ""} />}
      <div>
        <h1>{data.title}</h1>
        <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }} />
        {hasCv && (
          <section className="cv">
            <CvList label="Experience" entries={experience} />
            <CvList label="Education" entries={education} />
            <CvList label="Certificates" entries={certificates} />
            {skills.length > 0 && (
              <>
                <h2 className="cv-sub">Skills</h2>
                <div className="columns">
                  {skills.map((c) => (
                    <div key={c.title}>
                      <h3>{c.title}</h3>
                      <ul>
                        {c.items.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        )}
        <Link className="btn btn-outline cv-next" href="/#work">
          See my work
          <ArrowUpRight aria-hidden="true" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}
