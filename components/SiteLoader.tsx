"use client";

import { useEffect, useState } from "react";

const LOADER_SEEN_KEY = "bashdemy-loader-seen";

export function SiteLoader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "hidden">("hidden");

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

    let cancelled = false;
    let fadeTimer = 0;
    let removeTimer = 0;

    const finish = () => {
      if (cancelled) return;
      fadeTimer = window.setTimeout(() => {
        if (cancelled) return;
        setPhase("fading");
        removeTimer = window.setTimeout(() => {
          if (!cancelled) setPhase("hidden");
        }, 420);
      }, 360);
    };

    const fontsReady =
      typeof document !== "undefined" && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    const safetyTimeout = new Promise<void>(resolve => {
      window.setTimeout(resolve, 800);
    });

    Promise.race([fontsReady, safetyTimeout]).then(finish);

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
      <div className="flex flex-col items-center gap-4">
        <div className="organic-shimmer organic-phase-1 flex h-14 w-16 items-center justify-center rounded-xl border border-theme-primary/25 bg-[#fffdfc] shadow-sm">
          <span className="shimmer-text-accent shimmer-phase-a text-base font-bold tracking-[0.2em] font-heading">
            BD
          </span>
        </div>
        <div className="relative h-1 w-28 overflow-hidden rounded-full bg-theme-border/60">
          <span className="site-loader-bar absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-theme-primary to-transparent" />
        </div>
      </div>
    </div>
  );
}
