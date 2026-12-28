"use client";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ResourceTile } from "./ResourceTile";
import { matches, updateCatalogue, groups } from "@/lib/kosh/catalogue";
import s from "./library.module.css";
export function ResourceCatalogue({ children }: { children: React.ReactNode }) {
  const params = useSearchParams();
  const items = matches(params);
  const query = params.get("q") || "";
  const active = groups.filter((g) => params.has(g.name));
  const filtered = query || active.length;
  return (
    <>
      <div className={s.bar} id="catalogue">
        <label>
          <Search size={20} />
          <input
            aria-label="Search templates"
            type="search"
            placeholder="Search templates…"
            maxLength={200}
            value={query}
            onChange={(e) => updateCatalogue("q", e.target.value)}
          />
          <kbd>⌘ K</kbd>
        </label>
        <button
          aria-label="Filters and sorting"
          onClick={() => window.dispatchEvent(new Event("kosh-filter"))}
        >
          <SlidersHorizontal size={19} />
          <span>Filters</span>
        </button>
      </div>
      {!filtered ? children : null}
      <section id="templates">
        <div className={s.row}>
          <h2>
            Templates <small role="status">{items.length}</small>
          </h2>
          {filtered ? (
            <button
              onClick={() =>
                history.replaceState(
                  null,
                  "",
                  location.pathname + (params.has("view") ? "?view=list" : ""),
                )
              }
            >
              Reset <X size={15} />
            </button>
          ) : (
            <span>Newest first</span>
          )}
        </div>
        {active.map((g) => (
          <button
            key={g.name}
            className={s.chip}
            onClick={() => updateCatalogue(g.name, "")}
          >
            {g.options.find((o) => o.value === params.get(g.name))?.label ||
              g.label}
            <X size={14} />
          </button>
        ))}
        <div className={params.get("view") === "list" ? s.list : s.grid}>
          {items.map((item) => (
            <ResourceTile item={item} key={item.id} />
          ))}
        </div>
        {!items.length && (
          <p>No matches. Try a shorter search or reset your filters.</p>
        )}
      </section>
    </>
  );
}
