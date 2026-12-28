import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_URL } from "@/lib/seo";
import { ResourceCatalogue } from "./ResourceCatalogue";
import { defaultLibrarySort, libraryItems, type LibrarySort } from "@/lib/library/libraryData";
import { koshCollections } from "@/lib/library/collections";
import { serverKoshHref } from "@/lib/kosh/href.server";
import styles from "./kosh-app.module.css";

export async function LibraryLanding({
  initialQuery = "",
  initialSort = defaultLibrarySort,
}: {
  initialQuery?: string;
  initialSort?: LibrarySort;
}) {
  const href = {
    catalogue: await serverKoshHref("/#catalogue"),
    collections: await serverKoshHref("/collections/"),
    create: await serverKoshHref("/create/"),
    example: await serverKoshHref("/examples/pune-whatsapp-assistant/"),
    standards: await serverKoshHref("/standards/"),
    assistant: await serverKoshHref("/assistant/"),
  };
  const collectionHrefs = await Promise.all(
    koshCollections.map(async (collection) => ({
      slug: collection.slug,
      href: await serverKoshHref(`/collections/${collection.slug}/`),
    })),
  );

  return (
    <main
      id="kosh-main"
      className={styles.page}
      data-disable-global-shockwave="true"
      tabIndex={-1}
    >
      <section className={styles.hero} aria-labelledby="kosh-heading">
        <p className={styles.eyebrow}>Kramaniti Kosh</p>
        <h1 id="kosh-heading">
          Free templates for clearer research, workflows and accountable AI.
        </h1>
        <p className={styles.lead}>
          Kosh is a public library of operational templates and guides. Copy a
          Markdown file into ChatGPT, Claude, Gemini, or plain text, fill it in
          for your work, and keep the decision with a named person.
        </p>
        <div className={styles.metaRow}>
          <span className={styles.badge}>Free to use</span>
          <span className={styles.badge}>Provider-agnostic</span>
          <span className={styles.badge}>CC BY 4.0</span>
          <span className={styles.badge}>{libraryItems.length} templates</span>
        </div>
        <div className={styles.heroActions}>
          <a className={styles.primary} href={href.catalogue}>
            Browse the library
          </a>
          <Link className={styles.secondary} href={href.collections}>
            Start with a collection
          </Link>
        </div>
      </section>

      <section className={styles.startGrid} aria-label="Where to start">
        <Link className={styles.startCard} href={href.collections}>
          <small>Collections</small>
          <h2>Follow one job through a few templates</h2>
          <p>
            Set up a WhatsApp assistant, find the bottleneck, say only what you
            can back up, or research a decision.
          </p>
          <span>Open collections</span>
        </Link>
        <Link className={styles.startCard} href={href.example}>
          <small>Worked example</small>
          <h2>See one Pune desk use four templates</h2>
          <p>
            An illustrative walkthrough, not a client case study. Watch what
            each step hands to the next.
          </p>
          <span>Open the example</span>
        </Link>
        <a className={styles.startCard} href={href.catalogue}>
          <small>Library</small>
          <h2>Browse all {libraryItems.length} templates</h2>
          <p>
            Search by the job, format or category. Each card shows what the
            template is for and when to use it.
          </p>
          <span>Jump to the catalogue</span>
        </a>
        <Link className={styles.startCard} href={href.create}>
          <small>Create</small>
          <h2>Build a custom starting package</h2>
          <p>
            Answer a short set of questions, then edit a local skill you can
            review and export.
          </p>
          <span>Open Create</span>
        </Link>
      </section>

      <p className={styles.fit}>
        <strong>Strategy before tools. Systems before scale.</strong>
        <span>
          Kosh sits beside Kramaniti as a public working library. It does not
          run your workflows or replace human review.{" "}
          <Link href={href.assistant}>Ask the Assistant</Link> if you know the
          problem but not the template name.
        </span>
      </p>

      <section
        id="catalogue"
        className={styles.section}
        aria-labelledby="catalogue-heading"
      >
        <p className={styles.eyebrow}>Library</p>
        <h2 id="catalogue-heading">Find the template that matches the job.</h2>
        <p>
          Search, then narrow by category or format. Every resource stays free
          to read, copy and download.
        </p>
        <ResourceCatalogue
          key={`${initialQuery}:${initialSort}`}
          initialQuery={initialQuery}
          initialSort={initialSort}
        />
      </section>

      <section className={styles.section} aria-labelledby="collections-heading">
        <p className={styles.eyebrow}>Collections</p>
        <h2 id="collections-heading">Or follow one job in order.</h2>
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
                    ?.href ?? href.collections
                }
              >
                Open collection <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <Link href={SITE_URL}>Kramaniti</Link>
        <span>Strategy before tools. Systems before scale.</span>
        <Link href={href.collections}>Collections</Link>
        <Link href={href.standards}>Resource standards</Link>
      </footer>
    </main>
  );
}
