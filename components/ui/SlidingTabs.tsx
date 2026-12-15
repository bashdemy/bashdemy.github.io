"use client";

import { ReactNode, useCallback, useEffect, useRef, useState } from "react";

export interface SlidingTabItem<T extends string> {
  id: T;
  label: ReactNode;
  ariaLabel?: string;
}

interface SlidingTabsProps<T extends string> {
  items: SlidingTabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
  pillClassName?: string;
  size?: "sm" | "md";
  rounded?: "full" | "xl";
}

function SlidingTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  className = "",
  pillClassName = "",
  size = "md",
  rounded = "xl",
}: SlidingTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [indicator, setIndicator] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    ready: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const measure = useCallback(() => {
    const activeBtn = itemRefs.current[value];
    if (!activeBtn) return;
    setIndicator({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
      ready: true,
    });
  }, [value]);

  useEffect(() => {
    measure();
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure, items]);

  const containerRadius = rounded === "full" ? "rounded-full" : "rounded-xl";
  const pillRadius = rounded === "full" ? "rounded-full" : "rounded-lg";
  const btnPadding =
    size === "sm" ? "min-h-9 min-w-10 px-3 py-1" : "px-3 py-1.5";

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={ariaLabel}
      className={`relative inline-flex flex-wrap items-center border border-theme-border bg-white/75 p-1 shadow-xs backdrop-blur-xs ${containerRadius} ${className}`}
    >
      {/* Gliding spring-eased active pill */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 bg-theme-primary shadow-sm ${pillRadius} ${pillClassName}`}
        style={{
          width: `${indicator.width}px`,
          height: `${indicator.height}px`,
          transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
          opacity: indicator.ready ? 1 : 0,
          transition: indicator.ready
            ? "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), width 420ms cubic-bezier(0.22, 1, 0.36, 1), height 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease"
            : "none",
          willChange: "transform, width",
        }}
      />

      {items.map(item => {
        const isActive = item.id === value;
        return (
          <button
            key={item.id}
            ref={node => {
              itemRefs.current[item.id] = node;
            }}
            type="button"
            onClick={() => onChange(item.id)}
            aria-pressed={isActive}
            aria-label={item.ariaLabel}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 text-xs font-semibold transition-all duration-200 active:scale-[0.96] cursor-pointer font-heading focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary ${pillRadius} ${btnPadding} ${
              isActive
                ? "text-white"
                : "text-theme-secondary hover:text-theme-primary"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export default SlidingTabs;
