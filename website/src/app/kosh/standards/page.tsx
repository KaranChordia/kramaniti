import Link from "next/link";
import { KOSH_URL, OG_BASE, SITE_URL } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { koshPageJsonLd } from "@/lib/kosh/jsonLd";
import { serverKoshHref } from "@/lib/kosh/href.server";
import styles from "../kosh-app.module.css";
export const metadata = {
  title: "Resource standards | Kramaniti Kosh",
  description:
    "How Kosh resources describe scope, examples, versions and human review.",
  alternates: { canonical: `${KOSH_URL}/standards/` },
  openGraph: { ...OG_BASE, url: `${KOSH_URL}/standards/` },
};
export default async function StandardsPage() {
  const libraryHref = await serverKoshHref("/");
  return (
    <main className={styles.page} data-disable-global-shockwave="true">
      <JsonLd data={koshPageJsonLd("Resource standards", "/kosh/standards/", "How Kosh resources describe scope, examples, versions and human review.")} />
      <header className={styles.pageHeader}>
        <p className={styles.eyebrow}>The editorial standard</p>
        <h1>Know what you are starting with.</h1>
        <p>
          Every Kosh resource should help you understand its purpose, use it
          with appropriate context and recognise where human judgement is
          required.
        </p>
      </header>
      <article className={styles.prose}>
        <h2>What each edition includes</h2>
        <p>
          An intended outcome, prerequisites, usage steps, a working template,
          an illustrative example, a quality checklist and limitations.
        </p>
        <h2>Examples are demonstrations</h2>
        <p>
          Sample scenarios show the shape of useful work. They are not client
          case studies, evidence of performance or facts to copy into your own
          work.
        </p>
        <h2>What has been verified</h2>
        <p>
          Version 1.1 adds setup guidance and examples to the six original
          resources. The resources are provider-neutral Markdown instructions.
          Runtime behaviour and compatibility have not been verified across AI
          providers. No tested-platform badge or performance guarantee is
          implied.
        </p>
        <h2>Originals and working copies</h2>
        <p>
          Adaptations are drafts for your review. A saved copy records its
          source version; it is never silently replaced when the original
          changes. Copying or adapting a template does not grant tool
          permissions or authority to take consequential actions.
        </p>
        <h2>Reuse terms</h2>
        <p>
          These resources are free to use, adapt, and share with credit to
          Kramaniti Kosh (Creative Commons Attribution 4.0 International, CC BY
          4.0,{" "}
          <a className={styles.textLink} href="https://creativecommons.org/licenses/by/4.0/">
            https://creativecommons.org/licenses/by/4.0/
          </a>
          ).
        </p>
        <h2>Report a problem</h2>
        <p>
          Include the resource URL, version and a description of what needs
          correction. Keep private context out of your report.
        </p>
        <Link className={styles.textLink} href={`${SITE_URL}/#contact`}>
        Contact Kramaniti <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </article>
      <footer className={styles.footer}>
        <Link href={libraryHref}>Back to the library</Link>
      </footer>
    </main>
  );
}
