import Link from "next/link";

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
