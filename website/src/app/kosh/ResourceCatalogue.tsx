"use client";
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Search, X } from "lucide-react";
import { ResourceTile } from "./ResourceTile";
import {
  defaultLibrarySort,
  kindLabels,
  libraryItems,
  libraryKinds,
  librarySortOptions,
  parseLibrarySort,
  sortLibraryItems,
  type LibrarySort,
} from "@/lib/library/libraryData";
import { resourceDetails } from "@/lib/library/resourceDetails";
import styles from "./editorial.module.css";
import discovery from "./discovery.module.css";

function FilterMenu({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() => Math.max(0, options.findIndex((option) => option.value === value)));
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonId = useId();
  const listId = useId();
  const selected = options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    function close(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  function choose(nextValue: string) {
    setActiveIndex(Math.max(0, options.findIndex((option) => option.value === nextValue)));
    onChange(nextValue);
    setOpen(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
      return;
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex(event.key === "Home" ? 0 : options.length - 1);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) choose(options[activeIndex].value);
      else setOpen(true);
    }
  }

  return (
    <div className={discovery.filterMenu} ref={menuRef}>
      <span className={discovery.filterLabel}>{label}</span>
      <button
        id={buttonId}
        type="button"
        className={discovery.filterTrigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={handleKeyDown}
      >
        <span>{selected.label}</span>
        <ChevronDown size={15} aria-hidden="true" />
      </button>
      {open && (
        <div id={listId} className={discovery.filterOptions} role="listbox" aria-labelledby={buttonId}>
          {options.map((option, index) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.value === value}
              className={index === activeIndex ? discovery.filterOptionActive : discovery.filterOption}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => choose(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ResourceCatalogue({
  initialQuery = "",
  initialSort = defaultLibrarySort,
  pathView = false,
}: {
  initialQuery?: string;
  initialSort?: LibrarySort;
  pathView?: boolean;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [kind, setKind] = useState("All");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<LibrarySort>(initialSort);
  const categories = Array.from(new Set(libraryItems.map((item) => item.category)));
  const search = useRef<HTMLInputElement>(null);
  const searchId = useId();
  function changeSort(value: string) {
    const next = parseLibrarySort(value);
    setSort(next);
    // Keep a non-default sort in the address so the view can be shared. The default needs no parameter.
    const url = new URL(window.location.href);
    if (next === defaultLibrarySort) url.searchParams.delete("sort");
    else url.searchParams.set("sort", next);
    window.history.replaceState(window.history.state, "", url);
  }
  function reset() {
    setQuery("");
    setKind("All");
    setCategory("All");
    search.current?.focus();
  }
  const matching = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const filtered = libraryItems.filter((item) => {
      const text =
        `${item.title} ${item.category} ${kindLabels[item.kind]} ${item.kind} ${item.summary} ${item.useWhen} ${item.includes.join(" ")} ${resourceDetails[item.id].outcome}`.toLowerCase();
      return (kind === "All" || item.kind === kind) &&
        (category === "All" || item.category === category) &&
        terms.every((term) => text.includes(term));
    });
    return sortLibraryItems(filtered, sort);
  }, [query, kind, category, sort]);
  const items = matching;
  return (
    <div className={discovery.browser}>
      <div className={discovery.toolbar}>
        <div className={discovery.search}>
          <Search size={19} aria-hidden="true" />
          <label className={discovery.srOnly} htmlFor={searchId}>
            Find a resource
          </label>
          <input
            ref={search}
            id={searchId}
            aria-label="Find a resource"
            type="search"
            placeholder="Search the library"
            value={query}
            maxLength={200}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={reset}
            >
              <X size={16} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
      <div className={discovery.filters}>
        <FilterMenu
          label="Format"
          value={kind}
          options={[{ value: "All", label: "All formats" }, ...libraryKinds.map((value) => ({ value, label: kindLabels[value] }))]}
          onChange={setKind}
        />
        <FilterMenu
          label="Category"
          value={category}
          options={[{ value: "All", label: "All categories" }, ...categories.map((value) => ({ value, label: value }))]}
          onChange={setCategory}
        />
        <FilterMenu
          label="Sort by"
          value={sort}
          options={librarySortOptions.map((option) => ({ value: option.value, label: option.label }))}
          onChange={changeSort}
        />
      </div>
      <div className={discovery.resultStatus}>
        <p role="status" aria-atomic="true">
          {items.length} {items.length === 1 ? "resource" : "resources"}
        </p>
        {(query || kind !== "All" || category !== "All") && (
          <button type="button" onClick={reset}>
            Reset <X size={12} aria-hidden="true" />
          </button>
        )}
      </div>
      <div
        key={`${query}:${kind}:${category}:${sort}`}
        className={
          pathView ? discovery.list : styles.catalogue
        }
      >
        {items.map((item, index) => {
          return pathView ? (
            <Link
              key={item.id}
              href={`/kosh/${item.id}`}
              className={discovery.item}
              style={{ "--item-order": index } as CSSProperties}
            >
              <div className={discovery.itemBody}>
                <span className={discovery.itemIdentity}>{kindLabels[item.kind]} · {item.category}</span>
                <h3>{item.title}</h3>
                <span className={discovery.itemSummary}>{item.summary}</span>
              </div>
              <span className={discovery.itemAction}>
                <ArrowUpRight size={21} aria-hidden="true" />
              </span>
            </Link>
          ) : (
            <ResourceTile key={item.id} item={item} />
          );
        })}
      </div>
      {!items.length && (
        <div className={discovery.empty}>
          <Search size={28} strokeWidth={1.2} aria-hidden="true" />
          <h3>Nothing found yet.</h3>
          <p>
            Try a broader word, or return to the full library.
          </p>
          <button
            type="button"
            className={discovery.textAction}
            onClick={reset}
          >
            Show all resources
          </button>
        </div>
      )}
    </div>
  );
}
