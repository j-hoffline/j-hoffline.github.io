import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/CaseStudyView";
import { getCaseStudies, getCaseStudyByPath, getRedirectByPath, getRedirects, withSlash } from "@/lib/content";

// Every case study is built ahead of time at the URL in its `path` front matter.
// Old URLs (`redirectFrom`, and `redirects` in site.json) get a small page that forwards to the new one.
export const dynamicParams = false;

const segments = (p: string) => p.split("/").filter(Boolean);

export function generateStaticParams() {
  const pages = getCaseStudies()
    .filter((c) => c.page)
    .map((c) => ({ slug: segments(c.path) }));
  const redirects = getRedirects()
    .map((r) => ({ slug: segments(r.from) }))
    .filter((r) => r.slug.length > 0);
  return [...pages, ...redirects];
}

type Props = { params: Promise<{ slug: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = getCaseStudyByPath(slug);
  if (work) {
    return {
      title: work.title,
      description: work.subtitle ?? work.tldr,
      alternates: { canonical: withSlash(work.path) },
    };
  }
  const redirect = getRedirectByPath(slug);
  if (redirect) {
    return {
      title: redirect.title ? `Moved: ${redirect.title}` : "This page has moved",
      // Point search engines at the new address and keep the old one out of results.
      alternates: { canonical: redirect.to },
      robots: { index: false, follow: true },
    };
  }
  return {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const work = getCaseStudyByPath(slug);
  if (work) {
    // Every other project, as rows. Leave out the body text: the list filters in the browser.
    const more = getCaseStudies()
      .filter((c) => c.id !== work.id)
      .map(({ body, ...row }) => row);
    return <CaseStudyView work={work} more={more} />;
  }

  const redirect = getRedirectByPath(slug);
  if (!redirect) notFound();
  // GitHub Pages can't send server redirects, so forward in the page:
  // a meta refresh (React moves it into <head>), a script that keeps any #section in the link,
  // and a visible link in case neither runs.
  const go = `location.replace(${JSON.stringify(redirect.to)}+location.search+location.hash)`;
  return (
    <section className="hero wrap">
      <meta httpEquiv="refresh" content={`0; url=${redirect.to}`} />
      <script dangerouslySetInnerHTML={{ __html: go }} />
      <h1>This page has moved.</h1>
      <p className="lede">
        <Link href={redirect.to}>{redirect.title ? `Go to ${redirect.title}` : "Go to the new page"}</Link>
      </p>
    </section>
  );
}
