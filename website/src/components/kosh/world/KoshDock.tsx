"use client";

import Link from "next/link";
import {
  Bookmark,
  FolderKanban,
  Library,
  MessageSquareText,
  PenLine,
  Search,
} from "lucide-react";
import { isLibraryRoute, koshRoutePath } from "@/lib/kosh/href";
import { useKoshHref } from "./useKoshHref";
import styles from "./world.module.css";

const destinations = [
  { href: "/", label: "Library", icon: Library, match: "library" },
  { href: "/collections/", label: "Collections", icon: FolderKanban, match: "collections" },
  { href: "/create/", label: "Create", icon: PenLine, match: "create" },
  { href: "/assistant/", label: "Assistant", icon: MessageSquareText, match: "assistant" },
  { href: "/workspace/", label: "My Kosh", icon: Bookmark, match: "workspace" },
] as const;

function isActive(pathname: string, match: (typeof destinations)[number]["match"]) {
  const route = koshRoutePath(pathname);
  if (match === "library") return isLibraryRoute(pathname);
  if (match === "collections") {
    return route.startsWith("/collections") || route.startsWith("/examples");
  }
  if (match === "workspace") {
    return route.startsWith("/workspace") || route.startsWith("/account");
  }
  return route.startsWith(`/${match}`);
}

export function KoshDock({
  pathname,
  onSearch,
}: {
  pathname: string;
  onSearch: () => void;
}) {
  const href = useKoshHref();
  return (
    <nav className={styles.dock} aria-label="Kosh">
      {destinations.map((item) => {
        const Icon = item.icon;
        const current = isActive(pathname, item.match);
        return (
          <Link
            key={item.href}
            href={href(item.href)}
            className={styles.dockItem}
            aria-current={current ? "page" : undefined}
            title={item.label}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
      <button
        type="button"
        className={styles.dockSearch}
        onClick={onSearch}
        aria-label="Search Kosh"
        title="Search Kosh (⌘K)"
      >
        <Search size={18} aria-hidden="true" />
        <span>Search</span>
      </button>
    </nav>
  );
}
