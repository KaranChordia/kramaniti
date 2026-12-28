"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { koshCollections } from "@/lib/library/collections";
import { kindLabels, libraryItems } from "@/lib/library/libraryData";
import { useKoshHref } from "./useKoshHref";
import styles from "./world.module.css";

const pages = [
  { href: "/", label: "Library", hint: "Browse every template" },
  { href: "/collections/", label: "Collections", hint: "Follow one job through a few templates" },
  { href: "/create/", label: "Create", hint: "Build a custom starting package" },
  { href: "/assistant/", label: "Assistant", hint: "Describe the work and find a template" },
  { href: "/workspace/", label: "My Kosh", hint: "Saved templates and private context" },
  { href: "/examples/pune-whatsapp-assistant/", label: "Pune worked example", hint: "Illustrative walkthrough, not a client case" },
  { href: "/standards/", label: "Resource standards", hint: "Scope, examples, versions and reuse terms" },
];

export function KoshCommand({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const href = useKoshHref();
  const input = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => input.current?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const match = (text: string) =>
      terms.every((term) => text.toLowerCase().includes(term));
    const pageHits = pages.filter((page) =>
      match(`${page.label} ${page.hint}`),
    );
    const collectionHits = koshCollections.filter((collection) =>
      match(`${collection.title} ${collection.summary}`),
    );
    const templateHits = libraryItems
      .filter((item) =>
        match(
          `${item.title} ${item.summary} ${item.category} ${kindLabels[item.kind]} ${item.useWhen}`,
        ),
      )
      .slice(0, 8);
    return { pageHits, collectionHits, templateHits };
  }, [query]);

  if (!open) return null;

  return (
    <div className={styles.commandRoot}>
      <button
        type="button"
        className={styles.commandScrim}
        aria-label="Close search"
        onClick={onClose}
      />
      <div
        className={styles.commandPanel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <p id={titleId} className={styles.commandTitle}>
          Search Kosh
        </p>
        <label className={styles.commandSearch}>
          <Search size={18} aria-hidden="true" />
          <span className={styles.srOnly}>Search templates, collections and pages</span>
          <input
            ref={input}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search templates, collections and pages"
            maxLength={200}
          />
          <kbd>Esc</kbd>
        </label>
        <div className={styles.commandResults}>
          {results.pageHits.length ? (
            <section>
              <h2>Pages</h2>
              {results.pageHits.map((page) => (
                <Link
                  key={page.href}
                  href={href(page.href)}
                  onClick={onClose}
                >
                  <b>{page.label}</b>
                  <span>{page.hint}</span>
                </Link>
              ))}
            </section>
          ) : null}
          {results.collectionHits.length ? (
            <section>
              <h2>Collections</h2>
              {results.collectionHits.map((collection) => (
                <Link
                  key={collection.slug}
                  href={href(`/collections/${collection.slug}/`)}
                  onClick={onClose}
                >
                  <b>{collection.title}</b>
                  <span>{collection.summary}</span>
                </Link>
              ))}
            </section>
          ) : null}
          {results.templateHits.length ? (
            <section>
              <h2>Templates</h2>
              {results.templateHits.map((item) => (
                <Link
                  key={item.id}
                  href={href(`/${item.id}/`)}
                  onClick={onClose}
                >
                  <b>{item.title}</b>
                  <span>
                    {kindLabels[item.kind]} · {item.category}
                  </span>
                </Link>
              ))}
            </section>
          ) : null}
          {!results.pageHits.length &&
          !results.collectionHits.length &&
          !results.templateHits.length ? (
            <p className={styles.commandEmpty}>
              Nothing matched. Try a broader word, or open the Library.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
