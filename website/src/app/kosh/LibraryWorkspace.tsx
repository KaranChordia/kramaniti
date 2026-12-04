"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { User } from "@supabase/supabase-js";
import { useKramanitiTheme } from "@/hooks/useKramanitiTheme";
import {
  getKoshSupabase,
  isKoshSupabaseConfigured,
  type KoshWorkingCopy,
} from "@/lib/kosh/supabase";
import { parseKoshContext, serializeKoshContext } from "@/lib/kosh/context";
import { libraryItems } from "@/lib/library/libraryData";
import { KoshAuth } from "./KoshAuth";
import { ResourceTile } from "./ResourceTile";
import styles from "./editorial.module.css";

type CopySummary = Pick<
  KoshWorkingCopy,
  "id" | "title" | "template_id" | "template_version" | "updated_at"
>;
export function LibraryWorkspace() {
  const { theme, toggleTheme } = useKramanitiTheme();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(isKoshSupabaseConfigured);
  const [view, setView] = useState<"Saved" | "Context">("Saved");
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [copies, setCopies] = useState<CopySummary[]>([]);
  const [context, setContext] = useState({ personal: "", professional: "" });
  const [profileReady, setProfileReady] = useState(false);
  const [message, setMessage] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const accountRef = useRef<string | null>(null);
  const userId = user?.id;
  useEffect(() => {
    let alive = true;
    const supabase = getKoshSupabase();
    if (!supabase) return;
    const update = (next: User | null) => {
      if (!alive) return;
      if (accountRef.current !== (next?.id ?? null)) {
        setBookmarks([]);
        setCopies([]);
        setContext({ personal: "", professional: "" });
        setProfileReady(false);
        setMessage("");
        setCopyMessage("");
      }
      accountRef.current = next?.id ?? null;
      setUser(next);
      setLoading(false);
    };
    supabase.auth
      .getSession()
      .then(({ data }) => {
        update(data.session?.user ?? null);
      })
      .catch(() => {
        if (alive) {
          setLoading(false);
          setMessage("Could not load your session. Sign in again.");
        }
      });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      update(session?.user ?? null);
    });
    return () => {
      alive = false;
      subscription.unsubscribe();
    };
  }, []);
  useEffect(() => {
    let alive = true;
    const supabase = getKoshSupabase();
    if (userId && supabase)
      Promise.all([
        supabase
          .from("profiles")
          .select("context")
          .eq("user_id", userId)
          .maybeSingle(),
        supabase
          .from("template_bookmarks")
          .select("template_id")
          .eq("user_id", userId),
        supabase
          .from("working_copies")
          .select("id,title,template_id,template_version,updated_at")
          .eq("user_id", userId)
          .order("updated_at", { ascending: false }),
      ])
        .then(([profile, saved, drafts]) => {
          if (!alive) return;
          if (profile.error || !profile.data)
            setMessage(
              "Profile unavailable. Reload before editing context.",
            );
          else {
            setContext(parseKoshContext(profile.data.context));
            setProfileReady(true);
          }
          if (saved.error)
            setMessage("Favourites unavailable. Reload to try again.");
          else setBookmarks((saved.data ?? []).map((row) => row.template_id));
          if (drafts.error)
            setCopyMessage(
              "Saved copies are unavailable here. Originals and downloads remain available.",
            );
          else setCopies(drafts.data ?? []);
        })
        .catch(() => {
          if (alive)
            setMessage("Could not connect to your library. Reload to try again.");
        });
    return () => {
      alive = false;
    };
  }, [userId]);
  async function saveContext(event: React.FormEvent) {
    event.preventDefault();
    const supabase = getKoshSupabase();
    if (!supabase || !user || !profileReady) return;
    setBusy(true);
    setMessage("");
    try {
      const { error, data } = await supabase
        .from("profiles")
        .update({
          context: serializeKoshContext(context),
          context_updated_at: new Date().toISOString(),
        })
        .eq("user_id", user.id)
        .select("context")
        .single();
      if (error || !data)
        throw new Error(
          "Context could not be saved. Your edits remain here.",
        );
      setMessage(
        "Context saved privately.",
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not save context.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function signOut() {
    const supabase = getKoshSupabase();
    if (!supabase) return;
    setBusy(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setView("Saved");
    } catch {
      setMessage("Sign out failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className={styles.page} data-disable-global-shockwave="true">
      <header className={styles.resourceHero}>
        <p className={styles.eyebrow}>My Kosh</p>
        <h1>{user ? "Your Kosh" : "Make Kosh yours."}</h1>
        <p>
          {user
            ? "Save templates, working copies and context."
            : "Sign in to save templates, working copies and context."}
        </p>
        {!user && (
          <Link className={styles.textLink} href="/kosh#catalogue">
          Browse without an account <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        )}
      </header>
      {loading ? (
        <p role="status">Checking your account…</p>
      ) : !user ? (
        <KoshAuth />
      ) : (
        <>
          <nav className={styles.actions} aria-label="Workspace views">
            {(["Saved", "Context"] as const).map((label) => (
              <button
                key={label}
                className={styles.secondary}
                aria-pressed={view === label}
                onClick={() => setView(label)}
              >
                {label}
              </button>
            ))}
          </nav>
          {view === "Saved" && (
            <section className={styles.section}>
              <h2>Favourites</h2>
              {bookmarks.length ? (
                <div className={styles.catalogue}>
                  {libraryItems
                    .filter((item) => bookmarks.includes(item.id))
                    .map((item) => (
                      <ResourceTile key={item.id} item={item} />
                    ))}
                </div>
              ) : (
                <p>
                  No favourites yet. Save a resource to see it here.
                </p>
              )}
              <h2 style={{ marginTop: 50 }}>Your working copies</h2>
              {copyMessage ? (
                <p role="status">{copyMessage}</p>
              ) : !copies.length ? (
                <p>
                  No saved copies yet. Save an edited resource to return to it here.
                </p>
              ) : (
                <ul className={styles.copyList}>
                  {copies.map((copy) => (
                    <li key={copy.id}>
                      <Link
                        href={`/kosh/${copy.template_id}?copy=${copy.id}#make-it-yours`}
                      >
                        {copy.title} <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                      <span className={styles.caption}>
                        Source v{copy.template_version}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}
          {view === "Context" && (
            <section className={styles.workbench}>
              <h2>Your context</h2>
              <p>Personal and professional profiles stay separate and are used only when you choose them.</p>
              <form className={styles.form} onSubmit={saveContext}>
                <label>
                  Personal context
                  <textarea
                    disabled={!profileReady || busy}
                    maxLength={4000}
                    value={context.personal}
                    onChange={(e) =>
                      setContext({ ...context, personal: e.target.value })
                    }
                    placeholder="Goals, preferences, personal projects and boundaries."
                  />
                </label>
                <label>
                  Professional context
                  <textarea
                    disabled={!profileReady || busy}
                    maxLength={4000}
                    value={context.professional}
                    onChange={(e) =>
                      setContext({ ...context, professional: e.target.value })
                    }
                    placeholder="Your work, audience, constraints and approval boundaries."
                  />
                </label>
                <p className={styles.caption}>
                  To remove a profile, clear its text and save. Only save
                  information you are authorised to share with the model when
                  you request an adaptation.
                </p>
                <button
                  disabled={busy || !profileReady}
                  className={styles.primary}
                >
                  {busy ? "Saving…" : "Save context"}
                </button>
              </form>
              <div className={styles.actions}>
                <button className={styles.secondary} onClick={toggleTheme}>
                  Use {theme === "dark" ? "light" : "dark"} appearance
                </button>
                <Link className={styles.secondary} href="/kosh/account">
                  Account recovery
                </Link>
                <button
                  disabled={busy}
                  className={styles.secondary}
                  onClick={() => void signOut()}
                >
                  Sign out
                </button>
              </div>
            </section>
          )}
        </>
      )}
      {message && (
        <p role="status" className={styles.notice}>
          {message}
        </p>
      )}
      <footer className={styles.footer}>
        <Link href="/kosh">Explore Kosh</Link>
        <Link href="/kosh/standards">Resource standards</Link>
      </footer>
    </main>
  );
}
