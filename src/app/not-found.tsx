import type { Metadata } from "next";
import Link from "next/link";

// Screen readers announce the title first, so say what happened.
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="hero wrap">
      <h1>That page moved or doesn&apos;t exist.</h1>
      <p className="lede">
        <Link href="/">Back to the home page</Link>
      </p>
    </section>
  );
}
