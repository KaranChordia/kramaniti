"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { isKoshHost, koshPathPrefix } from "@/lib/kosh/href";
import styles from "./PwaRuntime.module.css";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);
const INSTALL_PROMPT_DISMISSED_KEY = "kramaniti-pwa-install-dismissed";
const BRAND_THEME_COLOR = "#C9A84C";

type BeforeInstallPromptChoice = {
  outcome: "accepted" | "dismissed";
  platform: string;
};

interface BeforeInstallPromptEvent extends Event {
  platforms: string[];
  userChoice: Promise<BeforeInstallPromptChoice>;
  prompt: () => Promise<BeforeInstallPromptChoice>;
}

const isStandaloneApp = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

const isMobileInstallSurface = () =>
  window.matchMedia("(max-width: 768px)").matches &&
  window.matchMedia("(pointer: coarse)").matches;

export function PwaRuntime() {
  const koshRoute = Boolean(koshPathPrefix(usePathname()));
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallVisible, setIsInstallVisible] = useState(false);

  useEffect(() => {
    const pinThemeColor = () => {
      const themeColorTags = Array.from(document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]'));
      const primaryThemeColor = themeColorTags[0] ?? document.createElement("meta");

      primaryThemeColor.setAttribute("name", "theme-color");
      primaryThemeColor.setAttribute("content", BRAND_THEME_COLOR);
      primaryThemeColor.removeAttribute("media");

      if (!primaryThemeColor.parentElement) {
        document.head.appendChild(primaryThemeColor);
      }

      themeColorTags.slice(1).forEach((tag) => tag.remove());
    };

    pinThemeColor();
    document.addEventListener("visibilitychange", pinThemeColor);

    return () => {
      document.removeEventListener("visibilitychange", pinThemeColor);
    };
  }, []);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    const isLocalDevelopment = LOCAL_HOSTS.has(window.location.hostname);

    if (isLocalDevelopment) {
      navigator.serviceWorker.getRegistrations()
        .then((registrations) =>
          Promise.all(
            registrations
              .filter((registration) => registration.active?.scriptURL.endsWith("/sw.js"))
              .map((registration) => registration.unregister())
          )
        )
        .catch(() => {});

      if ("caches" in window) {
        caches.keys()
          .then((keys) =>
            Promise.all(
              keys
                .filter((key) => key.startsWith("kramaniti-app-shell"))
                .map((key) => caches.delete(key))
            )
          )
          .catch(() => {});
      }

      return;
    }

    const registerServiceWorker = async () => {
      try {
        await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
          updateViaCache: "none",
        });
      } catch {
        // PWA support should never interrupt the public website experience.
      }
    };

    if (document.readyState === "complete") {
      registerServiceWorker();
      return;
    }

    window.addEventListener("load", registerServiceWorker, { once: true });

    return () => {
      window.removeEventListener("load", registerServiceWorker);
    };
  }, []);

  useEffect(() => {
    if (koshRoute || isKoshHost(location.host) || isStandaloneApp() || !isMobileInstallSurface()) {
      return;
    }

    const hasDismissedInstallPrompt = sessionStorage.getItem(INSTALL_PROMPT_DISMISSED_KEY) === "true";
    if (hasDismissedInstallPrompt) {
      return;
    }

    const handleBeforeInstallPrompt = (event: Event) => {
      if (!isMobileInstallSurface()) {
        return;
      }

      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
      window.setTimeout(() => setIsInstallVisible(true), 900);
    };

    const handleAppInstalled = () => {
      setInstallPrompt(null);
      setIsInstallVisible(false);
      sessionStorage.setItem(INSTALL_PROMPT_DISMISSED_KEY, "true");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, [koshRoute]);

  const dismissInstallPrompt = () => {
    setIsInstallVisible(false);
    sessionStorage.setItem(INSTALL_PROMPT_DISMISSED_KEY, "true");
  };

  const installApp = async () => {
    if (!installPrompt) return;

    setIsInstallVisible(false);
    const choice = await installPrompt.prompt();
    setInstallPrompt(null);

    if (choice.outcome !== "accepted") {
      sessionStorage.setItem(INSTALL_PROMPT_DISMISSED_KEY, "true");
    }
  };

  if (koshRoute || !installPrompt || !isInstallVisible) {
    return null;
  }

  return (
    <aside className={styles.installPrompt} aria-label="Install Kramaniti app">
      <div className={styles.mark} aria-hidden="true">K</div>
      <div className={styles.copy}>
        <span>Install Kramaniti</span>
        <small>Open faster from your home screen.</small>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.installButton} onClick={installApp}>
          Install
        </button>
        <button type="button" className={styles.dismissButton} onClick={dismissInstallPrompt} aria-label="Dismiss install prompt">
          ×
        </button>
      </div>
    </aside>
  );
}
