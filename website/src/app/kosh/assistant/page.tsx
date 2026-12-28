import type { Metadata } from "next";
import { TemplateGuide } from "../TemplateGuide";
import styles from "../kosh-app.module.css";
import assistant from "../assistant.module.css";
import { KOSH_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Kosh Assistant | Kramaniti Kosh",
  alternates: { canonical: `${KOSH_URL}/assistant/` },
  openGraph: { url: `${KOSH_URL}/assistant/` },
  description:
    "Describe the work in front of you and Kosh Assistant will help you find a practical template to start with.",
};

export default function KoshAssistantPage() {
  return (
    <main
      id="kosh-main"
      className={`${styles.page} ${assistant.page}`}
      data-disable-global-shockwave="true"
      tabIndex={-1}
    >
      <header className={assistant.hero}>
        <p className={assistant.eyebrow}>Kosh Assistant</p>
        <h1>What’s the task?</h1>
        <p>Describe the task and I’ll suggest a template to start with.</p>
      </header>
      <section className={assistant.workspace} aria-label="Kosh Assistant">
        <TemplateGuide />
      </section>
    </main>
  );
}
