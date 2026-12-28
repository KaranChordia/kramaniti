"use client";
import { useEffect, useRef, useState } from "react";
import { koshContentHref } from "@/lib/seo";
import { KoshDock } from "../world/KoshDock";
import Link from "next/link";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import { ArrowLeft, ArrowUpRight, Check, Download } from "lucide-react";
import {
  formatCreatedDate,
  kindLabels,
  type LibraryItem,
} from "@/lib/library/libraryData";

import type { ResourceDetail } from "@/lib/library/resourceDetails";
import { RESOURCE_VERSION } from "@/lib/library/resourceDetails";
import type { ResourceSection } from "@/lib/kosh/resourceSections";
import { BackToExplore } from "../world/KoshWorld";
import { useKoshHref } from "../world/useKoshHref";
import { ResourceWorkbench } from "@/app/kosh/ResourceWorkbench";
import styles from "./resource-space.module.css";

const workspaceSections = [
  { id: "how-to-use", label: "How to use" },
  { id: "working-template", label: "Working template" },
  { id: "demonstration", label: "Demonstration" },
  { id: "quality-check", label: "Quality check" },
  { id: "limits-and-human-review", label: "Limits" },
  { id: "make-it-yours", label: "Your copy" },
  { id: "related", label: "Related" },
] as const;

export function ResourceSpace({
  item,
  detail,
  template,
  original,
  sections,
  related,
}: {
  item: LibraryItem;
  detail: ResourceDetail;
  template: string;
  original: string;
  sections: ResourceSection[];
  related: LibraryItem[];
}) {
  const href = useKoshHref();
  const mdUrl = (url: string) => {
    const cleaned = defaultUrlTransform(url);
    if (!cleaned.startsWith("/") || cleaned.startsWith("//")) return cleaned;
    if (
      cleaned === "/" ||
      cleaned.startsWith("/#") ||
      /^\/(insights|audit|build|retainer|founder|work|experience)(\/|#|\?|$)/.test(
        cleaned,
      )
    ) {
      return koshContentHref(cleaned);
    }
    return href(cleaned);
  };
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const [yourCopyOpen, setYourCopyOpen] = useState(false);
  const yourCopy = useRef<HTMLElement>(null);
  const section = (id: string) =>
    sections.find((entry) => entry.id === id)?.body ?? "";

  useEffect(() => {
    if (
      window.location.hash === "#make-it-yours" ||
      new URLSearchParams(window.location.search).has("copy")
    ) {
      requestAnimationFrame(() => {
        setYourCopyOpen(true);
        yourCopy.current?.scrollIntoView({ block: "start" });
      });
    }
  }, []);

  async function copyTemplate() {
    try {
      await navigator.clipboard.writeText(original);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
    window.setTimeout(() => setCopied("idle"), 2500);
  }

  const prose = (body: string) => (
    <div className={styles.prose}>
      <ReactMarkdown urlTransform={mdUrl}>{body}</ReactMarkdown>
    </div>
  );

  return (
    <>
    <main className={styles.page} data-disable-global-shockwave="true">
      <nav className={styles.back} aria-label="Back">
        <BackToExplore>
          <ArrowLeft size={15} aria-hidden="true" /> All templates
        </BackToExplore>
      </nav>

      <header className={styles.hero}>
        <div className={styles.badges}>
          <span>{kindLabels[item.kind]}</span>
          <span>{item.category}</span>
          <span>Version {RESOURCE_VERSION}</span>
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
        </div>
        <h1>{item.title}</h1>
        <p className={styles.lead}>{detail.outcome}</p>
        <p className={styles.useWhen}>
          <b>Use it when</b> {item.useWhen}
        </p>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.primary}
            onClick={copyTemplate}
          >
            {copied === "done"
              ? <><span>Copied</span><Check size={15} aria-hidden="true" /></>
              : copied === "failed"
                ? "Could not copy, try Download"
                : "Copy template"}
          </button>
          <a
            className={styles.secondary}
            href={href(item.download)}
            download={`${item.id}.md`}
          >
            Download .md <Download size={16} aria-hidden="true" />
          </a>
          <button
            type="button"
            className={styles.secondary}
            onClick={() => {
              setYourCopyOpen(true);
              yourCopy.current?.scrollIntoView({ block: "start" });
            }}
          >
            Edit your own copy
          </button>
          <span className={styles.srOnly} aria-live="polite">
            {copied === "done" ? "Template copied to your clipboard." : ""}
          </span>
        </div>
        <p className={styles.fileNote}>
          It is a simple text file. Open it in any text editor, or paste it into
          ChatGPT, Claude or Gemini and ask for help filling it in.
          {item.created ? ` Added ${formatCreatedDate(item.created)}.` : ""}
        </p>
      </header>

      <div className={styles.workspace}>
        <nav className={styles.sectionNav} aria-label="Template sections">
          {workspaceSections.map((entry) => (
            <a key={entry.id} href={`#${entry.id}`}>
              {entry.label}
            </a>
          ))}
        </nav>

        <div className={styles.workspaceBody}>
          <section className={styles.block} id="how-to-use" aria-labelledby="how-heading">
            <h2 id="how-heading">How to use and prerequisites</h2>
            <div className={styles.steps}>{prose(section("how-to-use"))}</div>
            <div className={styles.panel}>
              <h3>What you will need before you start</h3>
              {prose(section("before-you-begin"))}
            </div>
          </section>

          <section className={styles.block} id="working-template" aria-labelledby="template-heading">
            <div className={styles.blockHead}>
              <h2 id="template-heading">Working template</h2>
              <button type="button" onClick={copyTemplate}>
                {copied === "done" ? <><span>Copied</span><Check size={14} aria-hidden="true" /></> : "Copy template"}
              </button>
            </div>
            <p className={styles.hint}>
              Fill in the blanks for your business. This is what you get when you
              download or copy it.
            </p>
            <article className={`${styles.prose} ${styles.sheet}`}>
              <ReactMarkdown urlTransform={mdUrl} components={{ h2: "h3", h3: "h4" }}>
                {template}
              </ReactMarkdown>
            </article>
          </section>

          <section className={styles.block} id="demonstration" aria-labelledby="demo-heading">
            <h2 id="demo-heading">Demonstration</h2>
            <p className={styles.hint}>
              A made-up example, so you can see what a filled-in version looks
              like. It is not a client case study.
            </p>
            <div className={styles.prose}>
              <ReactMarkdown urlTransform={mdUrl} components={{ h2: "h3", h3: "h4" }}>
                {section("demonstration")}
              </ReactMarkdown>
            </div>
          </section>

          <section className={styles.block} id="quality-check" aria-labelledby="quality-heading">
            <h2 id="quality-heading">Quality check</h2>
            {prose(section("quality-check"))}
          </section>

          <section className={styles.block} id="limits-and-human-review" aria-labelledby="limits-heading">
            <h2 id="limits-heading">Limits and human review</h2>
            {prose(section("limits-and-human-review"))}
          </section>

          <section
            ref={yourCopy}
            className={styles.block}
            id="make-it-yours"
            aria-labelledby="copy-heading"
          >
            <h2 id="copy-heading">Edit your own copy</h2>
            <p className={styles.hint}>
              Keep a private working copy on this site. The public original stays
              unchanged.
            </p>
            {yourCopyOpen ? (
              <ResourceWorkbench
                key={item.id}
                item={item}
                original={original}
                question={detail.question}
                focused
                onNavigationBlocked={() => setYourCopyOpen(true)}
              />
            ) : (
              <button
                type="button"
                className={styles.secondary}
                onClick={() => setYourCopyOpen(true)}
              >
                Open the editor
              </button>
            )}
          </section>

          <section className={styles.block} aria-labelledby="edition-heading">
            <h2 id="edition-heading">About this version</h2>
            {prose(section("edition-notes"))}
            <Link className={styles.textLink} href={href("/standards/")}>
              How we write Kosh templates
            </Link>
          </section>
        </div>
      </div>

      {related.length ? (
        <footer className={styles.related} id="related">
          <h2>Related templates</h2>
          <div>
            {related.map((resource) => (
              <Link key={resource.id} href={href(`/${resource.id}/`)}>
                <span>{kindLabels[resource.kind]}</span>
                <b>{resource.title}</b>
                <small>Open template <ArrowUpRight size={14} aria-hidden="true" /></small>
              </Link>
            ))}
          </div>
        </footer>
      ) : null}
    </main>
    <KoshDock pathname={"/"+item.id+"/"} detail={{item,related,sections:workspaceSections,copy:copyTemplate,status:copied,edit:()=>{
      setYourCopyOpen(true);
      yourCopy.current?.scrollIntoView({ block:"start" });
    }}}/>
    </>
  );
}
