import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ScanSearch,
  MessagesSquare,
  Workflow,
  ShieldCheck,
} from "lucide-react";
import { SITE_URL } from "@/lib/seo";
import { ResourceCatalogue } from "./ResourceCatalogue";
import { koshCollections } from "@/lib/library/collections";
import { serverKoshHref } from "@/lib/kosh/href.server";
import s from "./library.module.css";

const paths = [ScanSearch, MessagesSquare, Workflow, ShieldCheck];

export async function LibraryLanding() {
  const collections = await Promise.all(
    koshCollections.map(async (c) => ({
      ...c,
      href: await serverKoshHref("/collections/" + c.slug + "/"),
    })),
  );
  return (
    <main
      className={s.page}
      id="kosh-main"
      data-disable-global-shockwave="true"
    >
      <header className={s.hero}>
        <div className={s.art} aria-hidden="true" />
        <h1>
          Free templates for <em>any AI.</em>
        </h1>
        <p>
          Practical Markdown templates and guides for research, workflows and
          accountable AI.
        </p>
      </header>
      <ResourceCatalogue>
        <section aria-label="Collections">
          <div className={s.row}>
            <h2>Collections</h2>
            <Link href={await serverKoshHref("/collections/")}>
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className={s.paths}>
            {collections.map((c, i) => {
              const Icon = paths[i];
              return (
                <Link key={c.slug} href={c.href}>
                  <Icon size={23} strokeWidth={1.65} />
                  <ArrowUpRight size={16} />
                  <strong>{c.title}</strong>
                  <small>{c.steps.length} templates</small>
                </Link>
              );
            })}
          </div>
        </section>
      </ResourceCatalogue>
      <footer>
        <Link href={SITE_URL}>Kramaniti</Link>
        <Link href={await serverKoshHref("/examples/pune-whatsapp-assistant/")}>
          Worked example
        </Link>
        <Link href={await serverKoshHref("/standards/")}>Standards</Link>
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
      </footer>
    </main>
  );
}
