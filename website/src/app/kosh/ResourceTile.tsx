"use client";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  ClipboardCheck,
  Bot,
  Blocks,
} from "lucide-react";
import { kindLabels, type LibraryItem } from "@/lib/library/libraryData";
import { useKoshHref } from "@/components/kosh/world/useKoshHref";
import s from "./library.module.css";
export function ResourceTile({ item }: { item: LibraryItem }) {
  const href = useKoshHref();
  const Icon = {
    Skill: BookOpen,
    Governance: ClipboardCheck,
    Agent: Bot,
    "Plugin guide": Blocks,
  }[item.kind];
  return (
    <Link href={href("/" + item.id + "/")} className={s.tile}>
      <span>
        <Icon size={18} />
        {kindLabels[item.kind]}
        <ArrowUpRight size={18} />
      </span>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      <small>{item.category}</small>
    </Link>
  );
}
