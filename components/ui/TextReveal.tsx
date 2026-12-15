"use client";

import { CSSProperties, ElementType, useEffect, useRef, useState } from "react";

interface TextRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  wordClassName?: string;
  delayMs?: number;
  staggerMs?: number;
  immediate?: boolean;
  shimmer?: "none" | "primary" | "accent";
  shimmerPhase?: "a" | "b" | "c";
}

function TextReveal({
  text,
  as: Component = "span",
  className = "",
  wordClassName = "",
  delayMs = 0,
  staggerMs = 45,
  immediate = false,
  shimmer = "none",
  shimmerPhase = "a",
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(immediate);
  const [revealSettled, setRevealSettled] = useState(false);

  const lines = text.split("\n");
  const totalWords = lines.reduce(
    (sum, line) => sum + line.split(" ").filter(Boolean).length,
    0
  );

  useEffect(() => {
    if (immediate) {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  // Once the masked word-by-word reveal finishes, switch to a single continuous
  // shimmer beam across the full phrase instead of per-word lockstep sweeps.
  useEffect(() => {
    if (!revealed || shimmer === "none") return undefined;
    const totalDuration = delayMs + totalWords * staggerMs + 640;
    const timer = window.setTimeout(
      () => setRevealSettled(true),
      totalDuration
    );
    return () => window.clearTimeout(timer);
  }, [revealed, shimmer, delayMs, totalWords, staggerMs]);

  const shimmerBase =
    shimmer === "primary"
      ? "shimmer-text"
      : shimmer === "accent"
        ? "shimmer-text-accent"
        : "";
  const phaseClass = shimmer !== "none" ? `shimmer-phase-${shimmerPhase}` : "";

  let wordCounter = 0;

  return (
    <Component ref={containerRef} className={className}>
      <span className="sr-only">{text}</span>

      {revealSettled && shimmer !== "none" ? (
        <span
          aria-hidden="true"
          className={`inline-block leading-[1.2] ${shimmerBase} ${phaseClass} ${wordClassName}`}
        >
          {lines.map((line, lineIndex) => (
            <span key={`${lineIndex}-${line}`}>
              {line}
              {lineIndex < lines.length - 1 ? <br /> : null}
            </span>
          ))}
        </span>
      ) : (
        <span aria-hidden="true">
          {lines.map((line, lineIndex) => {
            const words = line.split(" ").filter(Boolean);
            return (
              <span key={`${lineIndex}-${line}`}>
                {words.map((word, wordIndex) => {
                  const currentDelay = delayMs + wordCounter * staggerMs;
                  wordCounter += 1;
                  const style = {
                    "--reveal-delay": `${currentDelay}ms`,
                  } as CSSProperties;

                  return (
                    <span key={`${lineIndex}-${wordIndex}-${word}`}>
                      <span className="text-reveal-mask">
                        <span
                          className={`text-reveal-word ${wordClassName}`}
                          data-revealed={revealed ? "true" : "false"}
                          style={style}
                        >
                          {word}
                        </span>
                      </span>
                      {wordIndex < words.length - 1 ? " " : null}
                    </span>
                  );
                })}
                {lineIndex < lines.length - 1 ? <br /> : null}
              </span>
            );
          })}
        </span>
      )}
    </Component>
  );
}

export default TextReveal;
