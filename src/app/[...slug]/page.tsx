import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/CaseStudyView";
import { getCaseStudies, getCaseStudyByPath } from "@/lib/content";

// Every case study is built ahead of time at the URL in its `path` front matter.
export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudies()
    .filter((c) => c.page)
    .map((c) => ({ slug: c.path.split("/").filter(Boolean) }));
}

type Props = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = getCaseStudyByPath(slug);
  return work ? { title: work.title, description: work.subtitle ?? work.tldr } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const work = getCaseStudyByPath(slug);
  if (!work) notFound();
  // Every other project, as rows. Leave out the body text: the list filters in the browser.
  const more = getCaseStudies()
    .filter((c) => c.id !== work.id)
    .map(({ body, ...row }) => row);
  return <CaseStudyView work={work} more={more} />;
}
