import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { koshPageJsonLd } from "@/lib/kosh/jsonLd";
import { getKoshCollection, koshCollections } from "@/lib/library/collections";
import { libraryItems } from "@/lib/library/libraryData";
import { serverKoshHref } from "@/lib/kosh/href.server";
import styles from "../../kosh-app.module.css";
import { KOSH_URL, OG_BASE } from "@/lib/seo";

export function generateStaticParams() {
  return koshCollections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getKoshCollection(slug);
  if (!collection) return { title: "Collection not found | Kosh" };
  return {
    title: `${collection.title} | Kramaniti Kosh`,
    description: collection.summary,
    alternates: { canonical: `${KOSH_URL}/collections/${collection.slug}/` },
    openGraph: {
      ...OG_BASE,
      url: `${KOSH_URL}/collections/${collection.slug}/`,
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getKoshCollection(slug);
  if (!collection) notFound();
  const collectionsHref = await serverKoshHref("/collections/");
  const catalogueHref = await serverKoshHref("/#catalogue");
  const stepHrefs = await Promise.all(
    collection.steps.map(async (step) => ({
      id: step.id,
      href: await serverKoshHref(`/${step.id}/`),
    })),
  );

  return (
    <main className={styles.page} data-disable-global-shockwave="true">
      <JsonLd
        data={koshPageJsonLd(
          collection.title,
          `/collections/${collection.slug}/`,
          collection.summary,
          "CollectionPage",
        )}
      />
      <Link className={styles.breadcrumb} href={collectionsHref}>
        <ArrowLeft size={15} aria-hidden="true" /> Kosh collections
      </Link>
      <header className={styles.pageHeader}>
        <p className={styles.eyebrow}>
          Collection {collection.number} · {collection.steps.length} resources
        </p>
        <h1>{collection.intro}</h1>
        <p>{collection.description}</p>
        <p className={styles.caption}>{collection.caption}</p>
      </header>
      <ol className={styles.stepList}>
        {collection.steps.map((step, index) => (
          <li className={styles.stepCard} key={step.id}>
            <span className={styles.stepNumber} aria-hidden="true">
              0{index + 1}
            </span>
            <p className={styles.eyebrow}>{step.step}</p>
            <h2>{libraryItems.find((item) => item.id === step.id)!.title}</h2>
            <p>{step.handoff}</p>
            <Link
              className={styles.textLink}
              href={stepHrefs.find((entry) => entry.id === step.id)?.href ?? catalogueHref}
            >
              Open resource <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
      <section className={styles.section}>
        <h2>What you should leave with</h2>
        <p>{collection.leaveWith}</p>
        <Link href={catalogueHref} className={styles.secondary}>
          Explore all resources
        </Link>
      </section>
    </main>
  );
}
