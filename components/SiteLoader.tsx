"use client";

import { useEffect, useState } from "react";

const LOADER_SEEN_KEY = "bashdemy-loader-seen";
const HANDLE = "@bashdemy";
const CHAR_INTERVAL_MS = 62;

export function SiteLoader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "hidden">("hidden");
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    try {
      if (sessionStorage.getItem(LOADER_SEEN_KEY) === "1") {
        return undefined;
      }
      sessionStorage.setItem(LOADER_SEEN_KEY, "1");
    } catch {
      // Ignore storage access failures in private browsing
    }

    setPhase("visible");
    setTypedCount(0);

    let cancelled = false;
    let charIndex = 0;
    let fadeTimer = 0;
    let removeTimer = 0;

    const typingDone = new Promise<void>(resolve => {
      const interval = window.setInterval(() => {
        if (cancelled) {
          window.clearInterval(interval);
          resolve();
          return;
        }
        charIndex += 1;
        setTypedCount(charIndex);
        if (charIndex >= HANDLE.length) {
          window.clearInterval(interval);
          resolve();
        }
      }, CHAR_INTERVAL_MS);
    });

    const fontsReady =
      typeof document !== "undefined" && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    const safetyTimeout = new Promise<void>(resolve => {
      window.setTimeout(resolve, 1100);
    });

    Promise.all([typingDone, Promise.race([fontsReady, safetyTimeout])]).then(
      () => {
        if (cancelled) return;
        fadeTimer = window.setTimeout(() => {
          if (cancelled) return;
          setPhase("fading");
          removeTimer = window.setTimeout(() => {
            if (!cancelled) setPhase("hidden");
          }, 420);
        }, 260);
      }
    );

    return () => {
      cancelled = true;
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-theme-background transition-all duration-400 ease-out ${
        phase === "fading"
          ? "opacity-0 -translate-y-2 scale-[1.01]"
          : "opacity-100 translate-y-0 scale-100"
      }`}
    >
      <div className="flex flex-col items-center gap-3.5">
        <div className="inline-flex min-h-[2.5rem] items-center font-mono text-2xl sm:text-3xl font-semibold tracking-tight">
          <span className="shimmer-text-accent shimmer-phase-a">
            {HANDLE.slice(0, typedCount)}
          </span>
          <span className="loader-caret ml-0.5 inline-block h-[1.1em] w-[2.5px] rounded-full bg-theme-primary align-middle" />
        </div>
        <div className="relative h-0.5 w-28 overflow-hidden rounded-full bg-theme-border/60">
          <span className="site-loader-bar absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-theme-primary to-transparent" />
        </div>
      </div>
    </div>
  );
}
