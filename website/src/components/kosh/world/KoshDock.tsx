"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Bookmark,
  FolderKanban,
  Library,
  MessageSquareText,
  PenLine,
  Search,
  BookOpen,
  ShieldCheck,
  X,
  ChevronUp,
  Copy,
  Download,
  List,
  LayoutGrid,
  ListTree,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { koshRoutePath } from "@/lib/kosh/href";
import { RESOURCE_VERSION } from "@/lib/library/resourceDetails";
import { groups, matches, updateCatalogue } from "@/lib/kosh/catalogue";
import { koshCollections } from "@/lib/library/collections";
import { kindLabels, type LibraryItem } from "@/lib/library/libraryData";
import { useKoshHref } from "./useKoshHref";
import { useKoshJourney } from "./KoshWorld";
import s from "./dock.module.css";

const pages = [
  { path: "/", label: "Library", icon: Library },
  { path: "/collections/", label: "Collections", icon: FolderKanban },
  { path: "/create/", label: "Create", icon: PenLine },
  { path: "/assistant/", label: "Assistant", icon: MessageSquareText },
  { path: "/workspace/", label: "My Kosh", icon: Bookmark },
  { path: "/standards/", label: "Standards", icon: ShieldCheck },
  {
    path: "/examples/pune-whatsapp-assistant/",
    label: "Example",
    icon: BookOpen,
  },
];
const titles = {
  menu: "Go to",
  search: "Search Kosh",
  filter: "Filter templates",
  contents: "Contents",
};
type Panel = keyof typeof titles;
type Detail = {
  item: LibraryItem;
  related: LibraryItem[];
  sections: readonly { id: string; label: string }[];
  copy: () => void;
  edit: () => void;
  status: string;
};

export function KoshDock({
  pathname,
  detail,
}: {
  pathname: string;
  detail?: Detail;
}) {
  const href = useKoshHref(),
    params = useSearchParams(),
    router = useRouter();
  const journey = useKoshJourney();
  const route = koshRoutePath(pathname);
  const current =
    pages.find(
      (p) => p.path !== "/" && route.startsWith(p.path.slice(0, -1)),
    ) ?? (route.startsWith("/account") ? pages[4] : pages[0]);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [draft, setDraft] = useState(new URLSearchParams());
  const root = useRef<HTMLDivElement>(null),
    tray = useRef<HTMLElement>(null),
    sheet = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLElement | null>(null);
  const source = detail?.item.id || params.get("source");
  function destination(path: string) {
    if (path === "/" && route !== "/" && journey) return journey.discovery.href;
    return href(
      path +
        (source && ["/assistant/", "/create/"].includes(path)
          ? "?source=" + encodeURIComponent(source)
          : ""),
    );
  }
  function close(restore = true) {
    setPanel(null);
    if (restore) trigger.current?.focus({ preventScroll: true });
  }
  function open(next: Panel, button: HTMLElement) {
    if (next === panel) return close();
    trigger.current = button;
    setDraft(new URLSearchParams(route === "/" ? location.search : ""));
    setPanel(next);
  }
  useLayoutEffect(() => {
    const hub = root.current!,
      bar = tray.current!,
      html = document.documentElement;
    const viewport = window.visualViewport;
    let frame = 0;
    function revealFocused() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const field = document.activeElement;
        if (
          !(field instanceof HTMLElement) ||
          hub.contains(field) ||
          !field.closest("[data-kosh-world]") ||
          field.closest("dialog")
        )
          return;
        const rect = field.getBoundingClientRect();
        const limit = hub.getBoundingClientRect().top - 16;
        const top = (viewport?.offsetTop ?? 0) + 12;
        if (rect.bottom > limit || rect.top < top) {
          window.scrollBy({
            top: Math.min(
              rect.top - top,
              rect.bottom > limit ? rect.bottom - limit : 0,
            ),
            behavior: "instant",
          });
        }
      });
    }
    function measure() {
      const height = viewport?.height ?? innerHeight;
      const keyboard = Math.max(
        0,
        innerHeight - height - (viewport?.offsetTop ?? 0),
      );
      hub.style.setProperty("--available", height + "px");
      hub.style.setProperty("--keyboard", keyboard + "px");
      hub.style.setProperty("--bar", bar.offsetHeight + "px");
      html.style.setProperty(
        "--dock-offset",
        Math.ceil(innerHeight - hub.getBoundingClientRect().top + 20) + "px",
      );
    }
    function resize() {
      measure();
      revealFocused();
    }
    document.addEventListener("focusin", revealFocused);
    window.addEventListener("resize", resize);
    const observer = new ResizeObserver(measure);
    observer.observe(hub);
    observer.observe(bar);
    measure();
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("focusin", revealFocused);
      window.removeEventListener("resize", resize);
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", measure);
      html.style.removeProperty("--dock-offset");
    };
  }, []);
  useLayoutEffect(() => {
    if (panel) {
      const node = sheet.current!;
      const focus = node.querySelector("input") ?? node.querySelector("button");
      focus?.focus({ preventScroll: true });
    }
  }, [panel]);
  useEffect(() => {
    function external(e: Event) {
      const button = document.activeElement as HTMLElement;
      open(
        e.type === "kosh-filter" ? "filter" : "search",
        button === document.body
          ? tray.current!.querySelector("button")!
          : button,
      );
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape" && panel) {
        e.preventDefault();
        close();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        external(e);
      }
    }
    function outside(e: Event) {
      if (panel && !root.current?.contains(e.target as Node)) close(false);
    }
    window.addEventListener("keydown", key);
    window.addEventListener("kosh-search", external);
    window.addEventListener("kosh-filter", external);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("kosh-search", external);
      window.removeEventListener("kosh-filter", external);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  });
  function change(key: string, value: string) {
    const next = new URLSearchParams(draft);
    if (value) next.set(key, value);
    else next.delete(key);
    setDraft(next);
  }
  function apply() {
    close(false);
    const target = href("/" + (draft.size ? "?" + draft : "") + "#templates");
    if (route === "/") {
      history.replaceState(null, "", target);
      requestAnimationFrame(() =>
        document.getElementById("templates")?.scrollIntoView(),
      );
    } else router.push(target);
  }
  function tool(name: Panel, Icon: LucideIcon, label: string, wide = false) {
    return (
      <button
        className={wide ? s.switcher : undefined}
        aria-label={label}
        title={label}
        aria-expanded={panel === name}
        aria-controls="kosh-panel"
        onClick={(e) => open(name, e.currentTarget)}
      >
        <Icon />
        <span>{label}</span>
        {wide && <ChevronUp size={14} />}
      </button>
    );
  }
  function link(index: number) {
    const { path, label, icon: Icon } = pages[index];
    return (
      <Link href={destination(path)} title={label} aria-label={label}>
        <Icon />
        <span>{label}</span>
      </Link>
    );
  }
  const results =
    panel === "search" || panel === "filter" ? matches(draft) : [];
  const q = draft.get("q") || "";
  const list = params.get("view") === "list";
  return (
    <div className={s.hub} ref={root}>
      {detail && detail.status !== "idle" && (
        <div role="status" className={s.toast}>
          {detail.status === "done" ? "Copied" : "Copy failed. Try Download."}
        </div>
      )}
      <div
        className={s.panel}
        ref={sheet}
        id="kosh-panel"
        inert={!panel}
        role="region"
        aria-label={panel ? titles[panel] : undefined}
        onClick={(e) => {
          if ((e.target as Element).closest("a")) close(false);
        }}
      >
        {panel && (
          <>
            <header>
              <div>
                <small>Kosh</small>
                <h2>{titles[panel]}</h2>
              </div>
              <button aria-label="Close panel" onClick={() => close()}>
                <X />
              </button>
            </header>
            {panel === "search" && (
              <input
                aria-label="Search Kosh"
                placeholder="Find a template or collection"
                type="search"
                maxLength={200}
                value={q}
                onChange={(e) => change("q", e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") apply();
                }}
              />
            )}
            <div className={s.body} key={panel}>
              {panel === "menu" && (
                <div className={s.tiles}>
                  {pages.map((p) => (
                    <Link
                      href={destination(p.path)}
                      key={p.path}
                      aria-current={current === p ? "page" : undefined}
                    >
                      <p.icon />
                      {p.label}
                    </Link>
                  ))}
                </div>
              )}
              {panel === "contents" && detail && (
                <>
                  <p>
                    {kindLabels[detail.item.kind]} · {detail.item.category} · v
                    {RESOURCE_VERSION} · {detail.item.created}
                  </p>
                  <a href="https://creativecommons.org/licenses/by/4.0/">
                    CC BY 4.0
                  </a>
                  {detail.sections
                    .filter((t) => t.id !== "related")
                    .map((t) => (
                      <a
                        key={t.id}
                        href={"#" + t.id}
                        onClick={
                          t.id === "make-it-yours" ? detail.edit : undefined
                        }
                      >
                        {t.label}
                      </a>
                    ))}
                  <Link href={destination("/create/")}>
                    <PenLine />
                    Build from this template
                  </Link>
                  <small>Related templates</small>
                  {detail.related.map((i) => (
                    <Link key={i.id} href={href("/" + i.id + "/")}>
                      {i.title}
                    </Link>
                  ))}
                </>
              )}
              {panel === "search" && (
                <>
                  {q &&
                    koshCollections
                      .filter((c) =>
                        c.title.toLowerCase().includes(q.toLowerCase()),
                      )
                      .map((c) => (
                        <Link
                          key={c.slug}
                          href={href("/collections/" + c.slug + "/")}
                        >
                          <FolderKanban />
                          {c.title}
                        </Link>
                      ))}
                  {results.slice(0, 8).map((i) => (
                    <Link key={i.id} href={href("/" + i.id + "/")}>
                      <BookOpen />
                      {i.title}
                    </Link>
                  ))}
                  {!results.length && <p>No matching templates</p>}
                </>
              )}
              {panel === "filter" &&
                groups.map((g) => (
                  <fieldset key={g.name}>
                    <legend>{g.label}</legend>
                    <div className={s.options}>
                      {(g.name === "sort"
                        ? g.options
                        : [{ value: "", label: "All" }, ...g.options]
                      ).map((o) => (
                        <button
                          key={o.value}
                          aria-pressed={
                            (draft.get(g.name) ??
                              (g.name === "sort" ? "newest" : "")) === o.value
                          }
                          onClick={() =>
                            change(g.name, o.value === "newest" ? "" : o.value)
                          }
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                ))}
            </div>
            {(panel === "search" || panel === "filter") && (
              <footer>
                <button onClick={() => setDraft(new URLSearchParams())}>
                  Reset
                </button>
                <button
                  onClick={
                    panel === "search" ? () => setPanel("filter") : apply
                  }
                >
                  {panel === "search" ? "Filters" : "Show " + results.length}
                </button>
                {panel === "search" && (
                  <button onClick={apply}>Show {results.length}</button>
                )}
              </footer>
            )}
          </>
        )}
      </div>
      <nav
        aria-label="Kosh"
        className={s.dock}
        ref={tray}
        onClick={(e) => {
          if ((e.target as Element).closest("a,button:not([aria-expanded])"))
            close(false);
        }}
      >
        {detail ? (
          <>
            {link(0)}
            {tool("contents", ListTree, "Contents")}
            <button title="Copy" aria-label="Copy" onClick={detail.copy}>
              <Copy />
              <span>Copy</span>
            </button>
            <a
              href={href(detail.item.download)}
              download={detail.item.id + ".md"}
              title="Download"
              aria-label="Download"
            >
              <Download />
              <span>Download</span>
            </a>
            <button onClick={detail.edit} aria-label="Edit" title="Edit">
              <PenLine />
              <span>Edit</span>
            </button>
            {link(3)}
          </>
        ) : (
          <>
            {tool("menu", current.icon, current.label, true)}
            {route === "/" ? (
              <>
                {tool("search", Search, "Search")}
                <div className={s.segment}>
                  {[LayoutGrid, List].map((Icon, i) => (
                    <button
                      key={i}
                      aria-label={i ? "List view" : "Grid view"}
                      aria-pressed={list === Boolean(i)}
                      onClick={() => updateCatalogue("view", i ? "list" : "")}
                    >
                      <Icon />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              link(0)
            )}
            {current === pages[1] && tool("search", Search, "Search")}
            {current === pages[1] &&
              tool("filter", SlidersHorizontal, "Filters")}
            {current === pages[3] ? link(2) : link(3)}
            {route !== "/" &&
              current !== pages[1] &&
              current !== pages[4] &&
              link(4)}
            {current === pages[4] && link(2)}
          </>
        )}
      </nav>
    </div>
  );
}
