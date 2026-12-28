import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { koshPageJsonLd } from "@/lib/kosh/jsonLd";
import { koshCollections } from "@/lib/library/collections";
import styles from "../editorial.module.css";
import { KOSH_URL, OG_BASE, koshUrl } from "@/lib/seo";

export const metadata = {
  title: "Collections | Kramaniti Kosh",
  description:
    "Follow a short sequence of Kosh templates for one job: research a decision, set up a WhatsApp assistant, find a bottleneck, or say only what you can back up.",
  alternates: { canonical: `${KOSH_URL}/collections/` },
  openGraph: { ...OG_BASE, url: `${KOSH_URL}/collections/` },
};

export default function CollectionsIndexPage() {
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
      <Link className={styles.breadcrumb} href={koshUrl("/")}>
        <ArrowLeft size={15} aria-hidden="true" /> Library
      </Link>
      <header className={styles.resourceHero}>
        <p className={styles.eyebrow}>Collections</p>
        <h1>Follow one job through a few templates.</h1>
        <p>
          Each collection is a sequence, not an automated workflow. Open the
          first resource, then carry its output into the next.
        </p>
      </header>
      <ol className={styles.collectionSteps}>
        {koshCollections.map((collection) => (
          <li key={collection.slug}>
            <span className={styles.stepNumber} aria-hidden="true">
              {collection.number}
            </span>
            <div>
              <p className={styles.eyebrow}>
                {collection.steps.length} resources
              </p>
              <h2>{collection.title}</h2>
              <p>{collection.summary}</p>
              <Link
                className={styles.textLink}
                href={koshUrl(`/collections/${collection.slug}/`)}
              >
                Open collection <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </li>
        ))}
      </ol>
      <section className={styles.section}>
        <h2>See the templates work together</h2>
        <p>
          One illustrative Pune business walks through four templates in order,
          so you can see what each step hands to the next.
        </p>
        <Link
          href={koshUrl("/examples/pune-whatsapp-assistant/")}
          className={styles.secondary}
        >
          Open the worked example
        </Link>
      </section>
    </main>
  );
}
