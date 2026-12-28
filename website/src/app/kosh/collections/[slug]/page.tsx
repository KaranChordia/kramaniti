import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { koshPageJsonLd } from "@/lib/kosh/jsonLd";
import { getKoshCollection, koshCollections } from "@/lib/library/collections";
import { libraryItems } from "@/lib/library/libraryData";
import styles from "../../editorial.module.css";
import { KOSH_URL, OG_BASE, koshUrl } from "@/lib/seo";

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
      <Link className={styles.breadcrumb} href={koshUrl("/collections/")}>
        <ArrowLeft size={15} aria-hidden="true" /> Kosh collections
      </Link>
      <header className={styles.resourceHero}>
        <p className={styles.eyebrow}>
          Collection {collection.number} · {collection.steps.length} resources
        </p>
        <h1>{collection.intro}</h1>
        <p>{collection.description}</p>
        <p className={styles.caption}>{collection.caption}</p>
      </header>
      <ol className={styles.collectionSteps}>
        {collection.steps.map((step, index) => (
          <li key={step.id}>
            <span className={styles.stepNumber} aria-hidden="true">
              0{index + 1}
            </span>
            <div>
              <p className={styles.eyebrow}>{step.step}</p>
              <h2>{libraryItems.find((item) => item.id === step.id)!.title}</h2>
              <p>{step.handoff}</p>
              <Link className={styles.textLink} href={koshUrl(`/${step.id}/`)}>
                Open resource <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </li>
        ))}
      </ol>
      <section className={styles.section}>
        <h2>What you should leave with</h2>
        <p>{collection.leaveWith}</p>
        <Link href={koshUrl("/#catalogue")} className={styles.secondary}>
          Explore all resources
        </Link>
      </section>
    </main>
  );
}
