"use client";
import { useId, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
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
import discovery from "./discovery.module.css";

export function ResourceCatalogue({
  initialQuery = "",
  initialSort = defaultLibrarySort,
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
  const sortId = useId();
  function changeSort(value: string) {
    const next = parseLibrarySort(value);
    setSort(next);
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
  const filtersActive = Boolean(query) || kind !== "All" || category !== "All";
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
            placeholder="Search by job, template or category"
            value={query}
            maxLength={200}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                search.current?.focus();
              }}
            >
              <X size={16} aria-hidden="true" />
            </button>
          ) : (
            <kbd>⌘K</kbd>
          )}
        </div>
      </div>
      <div className={discovery.pillGroup} role="group" aria-label="Category">
        <span>Category</span>
        <button
          type="button"
          aria-pressed={category === "All"}
          onClick={() => setCategory("All")}
        >
          All
        </button>
        {categories.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={category === value}
            onClick={() => setCategory(value)}
          >
            {value}
          </button>
        ))}
      </div>
      <div className={discovery.pillGroup} role="group" aria-label="Format">
        <span>Format</span>
        <button
          type="button"
          aria-pressed={kind === "All"}
          onClick={() => setKind("All")}
        >
          All
        </button>
        {libraryKinds.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={kind === value}
            onClick={() => setKind(value)}
          >
            {kindLabels[value]}
          </button>
        ))}
      </div>
      <div className={discovery.filters}>
        <label htmlFor={sortId}>Sort
          <select id={sortId} value={sort} onChange={(event) => changeSort(event.target.value)}>
            {librarySortOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
      </div>
      <div className={discovery.resultStatus}>
        <p role="status" aria-atomic="true">
          {items.length} {items.length === 1 ? "template" : "templates"}
          {filtersActive ? " match this view" : " in the library"}
        </p>
        {filtersActive && (
          <button type="button" onClick={reset}>
            Reset <X size={12} aria-hidden="true" />
          </button>
        )}
      </div>
      <div
        key={`${query}:${kind}:${category}:${sort}`}
        className={discovery.cardGrid}
      >
        {items.map((item) => (
          <ResourceTile key={item.id} item={item} />
        ))}
      </div>
      {!items.length && (
        <div className={discovery.empty}>
          <Search size={28} strokeWidth={1.2} aria-hidden="true" />
          <h3>No templates match this view.</h3>
          <p>
            Try a broader word, or clear the filters to return to the full library.
          </p>
          <button
            type="button"
            className={discovery.textAction}
            onClick={reset}
          >
            Show all templates
          </button>
        </div>
      )}
    </div>
  );
}
