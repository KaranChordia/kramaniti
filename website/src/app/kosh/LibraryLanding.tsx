import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_URL, koshUrl } from "@/lib/seo";
import { ResourceCatalogue } from "./ResourceCatalogue";
import { defaultLibrarySort, type LibrarySort } from "@/lib/library/libraryData";
import { koshCollections } from "@/lib/library/collections";
import styles from "./editorial.module.css";
import discovery from "./discovery.module.css";

export function LibraryLanding({
  initialQuery = "",
  initialSort = defaultLibrarySort,
}: {
  initialQuery?: string;
  initialSort?: LibrarySort;
}) {
  return (
    <main
      id="kosh-main"
      className={`${styles.page} ${discovery.page}`}
      data-disable-global-shockwave="true"
      tabIndex={-1}
    >
      <section
        id="catalogue"
        className={discovery.catalogue}
        aria-labelledby="catalogue-heading"
      >
        <div className={discovery.catalogueHeading}>
          <p className={discovery.eyebrow}>Browse the collection</p>
          <h1 id="catalogue-heading">Templates for clearer decisions, better handoffs and useful systems.</h1>
        </div>
        <ResourceCatalogue
          key={`${initialQuery}:${initialSort}`}
          initialQuery={initialQuery}
          initialSort={initialSort}
        />
      </section>
      <section className={styles.section} aria-labelledby="collections-heading">
        <p className={styles.eyebrow}>Collections</p>
        <h2 id="collections-heading">Follow one job through a few templates.</h2>
        <ol className={styles.collectionSteps}>
          {koshCollections.map((collection) => (
            <li key={collection.slug}>
              <span className={styles.stepNumber} aria-hidden="true">
                {collection.number}
              </span>
              <div>
                <p className={styles.eyebrow}>{collection.steps.length} resources</p>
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
        <p>
          See one illustrative business use four templates in order:{" "}
          <Link href={koshUrl("/examples/pune-whatsapp-assistant/")}>
            Pune WhatsApp assistant worked example
          </Link>
          .
        </p>
      </section>
      <footer className={styles.footer}>
        <Link href={SITE_URL}>Kramaniti</Link>
        <span>Strategy before tools. Systems before scale.</span>
        <Link href={koshUrl("/collections/")}>Collections</Link>
        <Link href={koshUrl("/standards/")}>Resource standards</Link>
      </footer>
    </main>
  );
}
