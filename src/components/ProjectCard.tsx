import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/lib/content";
import CardMedia from "./CardMedia";

/** Large card for featured work */
export function FeaturedCard({ work }: { work: Omit<CaseStudy, "body"> }) {
  const media = work.card ?? work.cover;
  return (
    <article className="card">
      {media && <CardMedia className="card-img" src={media} alt={work.coverAlt} portrait={work.cardPortrait} />}
      <div className="card-body">
        <h3>{work.title}</h3>
        <p className="tags">{work.tags.join(" • ")}</p>
        {work.page && (
          <Link className="btn" href={work.path + "/"}>
            See work<span className="sr-only">: {work.title}</span>
          </Link>
        )}
      </div>
    </article>
  );
}

/** One row in the "More projects" list */
export function ProjectRow({ work }: { work: Omit<CaseStudy, "body"> }) {
  const inner = (
    <>
      <span className="row-title">
        {work.title}
        {work.page && <ArrowUpRight className="row-arrow" aria-hidden="true" strokeWidth={1.5} />}
      </span>
      <span className="row-year">{work.year}</span>
    </>
  );
  return (
    <li className={work.page ? "row" : "row row-static"}>
      {work.page ? <Link href={work.path + "/"}>{inner}</Link> : <div>{inner}</div>}
      {work.draft && <span className="draft-badge">Draft, hidden in production</span>}
    </li>
  );
}
