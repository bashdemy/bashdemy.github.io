"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";

interface DissolveChar {
  id: string;
  char: string;
  dx: number;
  dy: number;
  rot: number;
  delay: number;
}

interface DissolveSpark {
  id: string;
  leftPct: number;
  topPct: number;
  size: number;
  sdx: number;
  sdy: number;
  delay: number;
  tone: string;
}

interface DissolveInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  clearLabel: string;
  ariaLabel?: string;
  className?: string;
}

function deterministicHash(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function DissolveInput({
  value,
  onChange,
  placeholder,
  clearLabel,
  ariaLabel,
  className = "",
}: DissolveInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const burstIdRef = useRef(0);

  const [dissolvingChars, setDissolvingChars] = useState<DissolveChar[]>([]);
  const [dissolvingSparks, setDissolvingSparks] = useState<DissolveSpark[]>([]);
  const [isClearingGlow, setIsClearingGlow] = useState(false);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const triggerDissolveClear = () => {
    if (!value) return;

    const snapshot = value.slice(0, 48);
    const burst = ++burstIdRef.current;

    const chars: DissolveChar[] = Array.from(snapshot).map((char, idx) => {
      const r1 = deterministicHash(burst * 97 + idx * 13 + 1);
      const r2 = deterministicHash(burst * 97 + idx * 13 + 2);
      const r3 = deterministicHash(burst * 97 + idx * 13 + 3);
      return {
        id: `${burst}-c-${idx}`,
        char,
        dx: Math.round((r1 - 0.35) * 28),
        dy: Math.round(-10 - r2 * 20),
        rot: Math.round((r3 - 0.5) * 24),
        delay: Math.min(idx * 16, 180),
      };
    });

    const sparkCount = Math.min(Math.max(snapshot.length * 2, 10), 26);
    const tones = ["#9f4f67", "#d48ea4", "#897293", "#c47d94"];
    const sparks: DissolveSpark[] = Array.from({ length: sparkCount }).map(
      (_, idx) => {
        const r1 = deterministicHash(burst * 53 + idx * 19 + 4);
        const r2 = deterministicHash(burst * 53 + idx * 19 + 5);
        const r3 = deterministicHash(burst * 53 + idx * 19 + 6);
        return {
          id: `${burst}-s-${idx}`,
          leftPct: Math.min(8 + (idx / sparkCount) * 72 + r1 * 8, 86),
          topPct: 28 + r2 * 44,
          size: 2.5 + r3 * 3,
          sdx: Math.round((r1 - 0.3) * 34),
          sdy: Math.round(-12 - r2 * 24),
          delay: Math.round(r3 * 130),
          tone: tones[idx % tones.length],
        };
      }
    );

    setDissolvingChars(chars);
    setDissolvingSparks(sparks);
    setIsClearingGlow(true);
    onChange("");
    inputRef.current?.focus();

    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setDissolvingChars([]);
      setDissolvingSparks([]);
      setIsClearingGlow(false);
    }, 680);
  };

  return (
    <div
      className={`relative flex items-center rounded-xl border transition-all duration-300 bg-white/80 backdrop-blur-sm shadow-xs ${
        isClearingGlow
          ? "border-theme-primary/60 ring-2 ring-theme-primary/15"
          : "border-theme-border focus-within:border-theme-primary/60 focus-within:ring-2 focus-within:ring-theme-primary/15"
      } ${className}`}
    >
      <Search
        className="pointer-events-none absolute left-3.5 h-4 w-4 text-theme-muted"
        aria-hidden="true"
      />

      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Escape" && value) {
            e.preventDefault();
            triggerDissolveClear();
          }
        }}
        placeholder={dissolvingChars.length > 0 ? "" : placeholder}
        aria-label={ariaLabel || placeholder}
        className="w-full bg-transparent py-2.5 pl-10 pr-10 text-sm text-theme-primary placeholder:text-theme-muted/75 focus:outline-none font-body"
      />

      {/* Dissolving text & shimmer dust overlay */}
      {dissolvingChars.length > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-10 right-10 flex items-center overflow-visible text-sm text-theme-primary font-body"
        >
          <span className="inline-flex items-center whitespace-pre">
            {dissolvingChars.map(item => (
              <span
                key={item.id}
                className="dissolve-char"
                style={
                  {
                    "--dx": `${item.dx}px`,
                    "--dy": `${item.dy}px`,
                    "--rot": `${item.rot}deg`,
                    "--dissolve-delay": `${item.delay}ms`,
                  } as CSSProperties
                }
              >
                {item.char}
              </span>
            ))}
          </span>

          {dissolvingSparks.map(spark => (
            <span
              key={spark.id}
              className="dissolve-spark"
              style={
                {
                  left: `${spark.leftPct}%`,
                  top: `${spark.topPct}%`,
                  width: `${spark.size}px`,
                  height: `${spark.size}px`,
                  backgroundColor: spark.tone,
                  "--sdx": `${spark.sdx}px`,
                  "--sdy": `${spark.sdy}px`,
                  "--spark-delay": `${spark.delay}ms`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Dissolve clear button */}
      <button
        type="button"
        onClick={triggerDissolveClear}
        aria-label={clearLabel}
        tabIndex={value ? 0 : -1}
        className={`absolute right-2 inline-flex h-7 w-7 items-center justify-center rounded-lg text-theme-muted transition-all duration-200 hover:bg-theme-accent/15 hover:text-theme-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary cursor-pointer ${
          value
            ? "scale-100 opacity-100 pointer-events-auto"
            : "scale-75 opacity-0 pointer-events-none"
        }`}
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

export default DissolveInput;
