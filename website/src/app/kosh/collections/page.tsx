import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { koshPageJsonLd } from "@/lib/kosh/jsonLd";
import { koshCollections } from "@/lib/library/collections";
import { serverKoshHref } from "@/lib/kosh/href.server";
import styles from "../kosh-app.module.css";
import { KOSH_URL, OG_BASE } from "@/lib/seo";

export const metadata = {
  title: "Collections | Kramaniti Kosh",
  description:
    "Follow a short sequence of Kosh templates for one job: research a decision, set up a WhatsApp assistant, find a bottleneck, or say only what you can back up.",
  alternates: { canonical: `${KOSH_URL}/collections/` },
  openGraph: { ...OG_BASE, url: `${KOSH_URL}/collections/` },
};

export default async function CollectionsIndexPage() {
  const libraryHref = await serverKoshHref("/");
  const exampleHref = await serverKoshHref("/examples/pune-whatsapp-assistant/");
  const collectionHrefs = await Promise.all(
    koshCollections.map(async (collection) => ({
      slug: collection.slug,
      href: await serverKoshHref(`/collections/${collection.slug}/`),
    })),
  );
  return (
    <main className={styles.page} data-disable-global-shockwave="true">
      <JsonLd
        data={koshPageJsonLd(
          "Collections",
          "/collections/",
          "Short sequences of Kosh templates for one job.",
          "CollectionPage",
        )}
      />
      <Link className={styles.breadcrumb} href={libraryHref}>
        <ArrowLeft size={15} aria-hidden="true" /> Library
      </Link>
      <header className={styles.pageHeader}>
        <p className={styles.eyebrow}>Collections</p>
        <h1>Follow one job through a few templates.</h1>
        <p>
          Each collection is a sequence, not an automated workflow. Open the
          first resource, then carry its output into the next.
        </p>
      </header>
      <div className={styles.collectionGrid}>
        {koshCollections.map((collection) => (
          <article className={styles.collectionCard} key={collection.slug}>
            <p className={styles.eyebrow}>
              {collection.number} · {collection.steps.length} resources
            </p>
            <h3>{collection.title}</h3>
            <p>{collection.summary}</p>
            <Link
              className={styles.textLink}
              href={
                collectionHrefs.find((entry) => entry.slug === collection.slug)
                  ?.href ?? libraryHref
              }
            >
              Open collection <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
      <section className={styles.section}>
        <h2>See the templates work together</h2>
        <p>
          One illustrative Pune business walks through four templates in order,
          so you can see what each step hands to the next.
        </p>
        <Link href={exampleHref} className={styles.secondary}>
          Open the worked example
        </Link>
      </section>
    </main>
  );
}
