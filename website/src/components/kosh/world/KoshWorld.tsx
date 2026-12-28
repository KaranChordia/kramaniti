"use client";
import {
  createContext,
  useEffect,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { StudioMemory } from "./session";
import type { DiscoveryTurn } from "@/lib/kosh/discovery";
import { KOSH_URL, SITE_URL } from "@/lib/seo";
import { koshHrefForHost, koshRoutePath } from "@/lib/kosh/href";
import { KoshCommand } from "./KoshCommand";
import { KoshDock } from "./KoshDock";
import { KoshHostContext, useKoshHref } from "./useKoshHref";
import styles from "./world.module.css";

type Discovery = { href: string; scroll: number };
const Journey = createContext<{
  discovery: Discovery;
  requestReturn: () => void;
  restoreExplore: () => void;
  readStudio: (key: string) => StudioMemory | undefined;
  writeStudio: (key: string, value: StudioMemory) => void;
  readGuide: () => DiscoveryTurn[];
  writeGuide: (turns: DiscoveryTurn[]) => void;
  remember: () => void;
} | null>(null);
export function useKoshJourney() {
  return useContext(Journey);
}
export function BackToExplore({
  children = "Explore",
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  const journey = useKoshJourney();
  const pathname = usePathname();
  const hrefFor = useKoshHref();
  const route = koshRoutePath(pathname);
  return (
    <Link
      href={
        route === "/"
          ? hrefFor("/#catalogue")
          : (journey?.discovery.href ?? hrefFor("/#catalogue"))
      }
      scroll={route === "/"}
      className={className}
      aria-current={route === "/" ? "page" : undefined}
      onNavigate={(event) => {
        if (route === "/") {
          event.preventDefault();
          document.getElementById("catalogue")?.scrollIntoView({
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          });
        } else journey?.requestReturn();
      }}
    >
      {children}
    </Link>
  );
}
export function KoshWorld({
  children,
  host,
}: {
  children: ReactNode;
  host: string;
}) {
  const pathname = usePathname();
  const hrefFor = (path = "/") => koshHrefForHost(host, path);
  const [discovery, setDiscovery] = useState<Discovery>({
    href: hrefFor("/#catalogue"),
    scroll: 0,
  });
  const [commandOpen, setCommandOpen] = useState(false);
  const returning = useRef(false);
  const memory = useRef<Record<string, StudioMemory>>({});
  const guide = useRef<DiscoveryTurn[]>([]);
  const readGuide = useCallback(() => guide.current, []);
  const writeGuide = useCallback((turns: DiscoveryTurn[]) => { guide.current = turns; }, []);
  useEffect(() => {
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
      if (Object.values(memory.current).some((session) => session.draft)) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    const guardLeavingKosh = (event: MouseEvent) => {
      const link = (event.target as Element).closest("a");
      if (
        !link ||
        event.defaultPrevented ||
        link.hasAttribute("download") ||
        link.target === "_blank" ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !Object.values(memory.current).some((session) => session.draft)
      )
        return;
      const destination = new URL(link.href);
      const onKoshHost =
        location.hostname === "kosh.kramaniti.com" ||
        location.hostname === "kosh.localhost";
      if (
        destination.origin === new URL(KOSH_URL).origin ||
        destination.hostname === "kosh.localhost" ||
        (destination.origin === location.origin &&
          (onKoshHost ||
            destination.pathname === "/kosh" ||
            destination.pathname.startsWith("/kosh/")))
      )
        return;
      if (
        !window.confirm(
          "Your skill drafts live only in this tab. Leave Kosh without exporting?",
        )
      )
        event.preventDefault();
    };
    window.addEventListener("beforeunload", warnBeforeLeaving);
    document.addEventListener("click", guardLeavingKosh, true);
    return () => {
      window.removeEventListener("beforeunload", warnBeforeLeaving);
      document.removeEventListener("click", guardLeavingKosh, true);
    };
  }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      setCommandOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commandOpen]);
  const readStudio = useCallback((key: string) => memory.current[key], []);
  const writeStudio = useCallback((key: string, value: StudioMemory) => {
    memory.current[key] = value;
  }, []);
  const requestReturn = useCallback(() => {
    returning.current = true;
  }, []);
  const restoreExplore = useCallback(() => {
    if (returning.current) {
      returning.current = false;
      const y = discovery.scroll;
      requestAnimationFrame(() =>
        window.scrollTo({ top: y, behavior: "instant" }),
      );
    }
  }, [discovery.scroll]);
  function remember() {
    const route = koshRoutePath(window.location.pathname);
    if (route === "/")
      setDiscovery({
        href: `${hrefFor("/")}${window.location.search}#catalogue`,
        scroll: window.scrollY,
      });
  }
  const closeCommand = useCallback(() => setCommandOpen(false), []);
  return (
    <KoshHostContext.Provider value={host}>
    <Journey.Provider
      value={{
        discovery,
        requestReturn,
        restoreExplore,
        readStudio,
        writeStudio,
        readGuide,
        writeGuide,
        remember,
      }}
    >
      <div
        className={styles.world}
        data-kosh-world=""
        onClickCapture={(event) => {
          const link = (event.target as Element).closest("a");
          if (!event.defaultPrevented && link) remember();
        }}
      >
        <a
          className={styles.skipLink}
          href="#kosh-content"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById("kosh-content")?.focus();
          }}
        >
          Skip to content
        </a>
        <header className={styles.topbar}>
          <Link className={styles.brand} href={hrefFor("/")}>
            <Image
              src="/assets/brand/kramaniti-kosh-mark.png"
              width={32}
              height={32}
              alt=""
            />
            <span>
              Kramaniti <b>Kosh</b>
            </span>
          </Link>
          <div className={styles.topbarActions}>
            <button
              type="button"
              className={styles.topSearch}
              onClick={() => setCommandOpen(true)}
            >
              Search
              <kbd>⌘K</kbd>
            </button>
            <Link href={SITE_URL} className={styles.home}>
              Kramaniti
            </Link>
          </div>
        </header>
        <div
          id="kosh-content"
          tabIndex={-1}
          key={pathname}
          className={styles.scene}
        >
          {children}
        </div>
        <KoshDock pathname={pathname} onSearch={() => setCommandOpen(true)} />
        {commandOpen ? <KoshCommand open onClose={closeCommand} /> : null}
      </div>
    </Journey.Provider>
    </KoshHostContext.Provider>
  );
}
