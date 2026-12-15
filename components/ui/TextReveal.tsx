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
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(immediate);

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

  const shimmerClass =
    shimmer === "primary"
      ? "shimmer-text"
      : shimmer === "accent"
        ? "shimmer-text-accent"
        : "";

  const lines = text.split("\n");
  let wordCounter = 0;

  return (
    <Component ref={containerRef} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className={shimmerClass}>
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
                        className={`text-reveal-word ${shimmerClass} ${wordClassName}`}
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
    </Component>
  );
}

export default TextReveal;
