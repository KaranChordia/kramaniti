import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { koshPageJsonLd } from "@/lib/kosh/jsonLd";
import { libraryItems } from "@/lib/library/libraryData";
import { serverKoshHref } from "@/lib/kosh/href.server";
import styles from "../../kosh-app.module.css";
import { KOSH_URL, OG_BASE } from "@/lib/seo";

const steps = [
  {
    id: "business-fact-sheet",
    title: "Approve the facts",
    body: "The desk writes one sheet of list prices, delivery areas, payment terms and a never-promise list. Stock is marked “confirm with the godown”. Discounts and delivery times stay off the sheet until the owner agrees them.",
  },
  {
    id: "enquiry-triage-agent",
    title: "Sort the enquiry",
    body: "Routine catalogue questions may get a draft from that sheet. A dealer asking for a site rate, a damaged-goods complaint, and a mixed-language message the desk cannot read confidently are handed over. Nothing is sent until a person approves the draft.",
  },
  {
    id: "customer-handoff-plan",
    title: "Hand over to a person",
    body: "The handover plan names who picks up discounts, complaints and credit questions, how fast they reply, and what the dealer is told while they wait. Refunds and damage claims stay with named people.",
  },
  {
    id: "local-language-reply-check",
    title: "Check the language",
    body: "Dealers write in English, Hindi and Marathi. A fluent checker reads replies in each language, logs mistakes, and the owner decides when a language can move to lighter checks.",
  },
];

export const metadata = {
  title: "Worked example: Pune WhatsApp assistant | Kramaniti Kosh",
  description:
    "An illustrative walkthrough of one Pune B2B supplies desk using four Kosh templates in order.",
  alternates: { canonical: `${KOSH_URL}/examples/pune-whatsapp-assistant/` },
  openGraph: {
    ...OG_BASE,
    url: `${KOSH_URL}/examples/pune-whatsapp-assistant/`,
  },
};

export default async function PuneWhatsAppExamplePage() {
  const collectionsHref = await serverKoshHref("/collections/");
  const whatsappHref = await serverKoshHref("/collections/whatsapp-assistant/");
  const stepHrefs = await Promise.all(
    steps.map(async (step) => ({
      id: step.id,
      href: await serverKoshHref(`/${step.id}/`),
    })),
  );
  return (
    <main className={styles.page} data-disable-global-shockwave="true">
      <JsonLd
        data={koshPageJsonLd(
          "Worked example: Pune WhatsApp assistant",
          "/examples/pune-whatsapp-assistant/",
          "An illustrative walkthrough of one Pune B2B supplies desk using four Kosh templates in order.",
        )}
      />
      <Link className={styles.breadcrumb} href={collectionsHref}>
        <ArrowLeft size={15} aria-hidden="true" /> Kosh collections
      </Link>
      <header className={styles.pageHeader}>
        <p className={styles.eyebrow}>Worked example · Illustrative</p>
        <h1>One Pune desk, four templates.</h1>
        <p>
          This walkthrough follows one made-up business through the WhatsApp
          assistant collection. It is not a client case study and not a measured
          result.
        </p>
        <p className={styles.caption}>
          Sample firm: a small industrial supplies desk in Pune that sells
          fasteners, tools and safety gear to workshops. Enquiries arrive on
          WhatsApp. Two people currently answer from memory, a price list and a
          stock notebook.
        </p>
      </header>
      <ol className={styles.stepList}>
        {steps.map((step, index) => {
          const item = libraryItems.find((entry) => entry.id === step.id)!;
          return (
            <li className={styles.stepCard} key={step.id}>
              <span className={styles.stepNumber} aria-hidden="true">
                0{index + 1}
              </span>
              <p className={styles.eyebrow}>{step.title}</p>
              <h2>{item.title}</h2>
              <p>{step.body}</p>
              <Link
                className={styles.textLink}
                href={stepHrefs.find((entry) => entry.id === step.id)?.href ?? collectionsHref}
              >
                Open resource <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ol>
      <section className={styles.section}>
        <h2>What this example is for</h2>
        <p>
          Each template hands a concrete record to the next: checked facts,
          then enquiry rules, then handover rules, then a language check. If a
          price, complaint or language is unclear, a named person takes the
          chat. Use the same order with your own facts. Do not copy this
          firm’s details into live work.
        </p>
        <Link href={whatsappHref} className={styles.secondary}>
          Open the WhatsApp collection
        </Link>
      </section>
    </main>
  );
}
