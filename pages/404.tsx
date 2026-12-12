import Link from "next/link";
import Layout from "@/components/Layout";

export default function NotFound() {
  return (
    <Layout
      title="Page not found — Rohan Kohli"
      description="That page is not on Rohan Kohli’s portfolio."
      path="/404/"
    >
      <section className="not-found">
        <h1>Page not found</h1>
        <p><Link href="/">Back to the homepage</Link></p>
      </section>
    </Layout>
  );
}
