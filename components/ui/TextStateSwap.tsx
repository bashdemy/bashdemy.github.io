"use client";

import { useEffect, useRef, useState } from "react";

interface TextStateSwapProps {
  text: string;
  className?: string;
  textClassName?: string;
}

/**
 * Smooth vertical blur-slide transition whenever `text` changes.
 */
export function TextStateSwap({
  text,
  className = "",
  textClassName = "",
}: TextStateSwapProps) {
  const [current, setCurrent] = useState(text);
  const [previous, setPrevious] = useState<string | null>(null);
  const [swapKey, setSwapKey] = useState(0);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (text === current) return;
    window.clearTimeout(timeoutRef.current);
    setPrevious(current);
    setCurrent(text);
    setSwapKey(prev => prev + 1);

    timeoutRef.current = window.setTimeout(() => {
      setPrevious(null);
    }, 340);

    return () => window.clearTimeout(timeoutRef.current);
  }, [text, current]);

  return (
    <span
      className={`relative inline-grid overflow-hidden align-bottom ${className}`}
    >
      {previous !== null && (
        <span
          key={`out-${swapKey}`}
          aria-hidden="true"
          className={`col-start-1 row-start-1 text-swap-out pointer-events-none select-none ${textClassName}`}
        >
          {previous}
        </span>
      )}
      <span
        key={`in-${swapKey}`}
        className={`col-start-1 row-start-1 ${
          swapKey > 0 ? "text-swap-in" : ""
        } ${textClassName}`}
      >
        {current}
      </span>
    </span>
  );
}

interface HoverTextSwapProps {
  defaultText: string;
  hoverText: string;
  className?: string;
}

/**
 * Hover-triggered vertical roll text state swap for buttons and links.
 * Requires `group` on the parent interactive element.
 */
export function HoverTextSwap({
  defaultText,
  hoverText,
  className = "",
}: HoverTextSwapProps) {
  return (
    <span
      className={`relative inline-grid overflow-hidden leading-tight ${className}`}
    >
      <span className="col-start-1 row-start-1 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0 group-focus-visible:-translate-y-full group-focus-visible:opacity-0">
        {defaultText}
      </span>
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        {hoverText}
      </span>
    </span>
  );
}
