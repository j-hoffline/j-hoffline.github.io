import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getCaseStudies, getPage } from "@/lib/content";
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
 * Projects come from content/work/ (the same list as the home page), linked when they have a page.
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
  const projects: Entry[] = getCaseStudies().map((w) => ({
    title: w.title,
    place: w.tags.slice(0, 3).join(" • "),
    years: w.year ? String(w.year) : w.launched?.match(/\d{4}/)?.[0],
    href: w.page ? w.path + "/" : undefined,
  }));
  const hasCv = experience.length + education.length + certificates.length + projects.length > 0;

  return (
    <div className="about wrap">
      {data.photo && <img className="about-photo" src={data.photo} alt={data.photoAlt ?? ""} />}
      <div>
        <h1>{data.title}</h1>
        <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }} />
        {hasCv && (
          <section className="cv">
            <CvList label="Experience" entries={experience} />
            <CvList label="Work & Case Studies" entries={projects} />
            <CvList label="Education" entries={education} />
            <CvList label="Certificates & Training" entries={certificates} />
          </section>
        )}
      </div>
    </div>
  );
}
