"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  formatCreatedDate,
  kindLabels,
  type LibraryItem,
} from "@/lib/library/libraryData";
import { useKoshHref } from "@/components/kosh/world/useKoshHref";
import styles from "./editorial.module.css";

function sentenceCase(value: string) {
  return value ? value.charAt(0).toLowerCase() + value.slice(1) : value;
}

export function ResourceTile({ item }: { item: LibraryItem }) {
  const href = useKoshHref();
  return (
    <Link href={href(`/${item.id}/`)} className={styles.resource}>
      <span className={styles.tileTop}>
        <span className={styles.tileKind}>{kindLabels[item.kind]}</span>
        <span className={styles.tileCategory}>{item.category}</span>
        <time className={styles.tileDate} dateTime={item.created}>
          {formatCreatedDate(item.created)}
        </time>
      </span>
      <div className={styles.tileBody}>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <p className={styles.tileUse}>Use when {sentenceCase(item.useWhen)}</p>
      </div>
      <span className={styles.tileFooter}>
        <span>{item.format} · Free to copy</span>
        <span>
          Open template <ArrowUpRight size={16} aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
