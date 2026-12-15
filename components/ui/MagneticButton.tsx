"use client";

import {
  ComponentPropsWithoutRef,
  ElementType,
  PointerEvent,
  ReactNode,
  useEffect,
  useState,
} from "react";

type MagneticButtonProps<T extends ElementType = "button"> = {
  as?: T;
  children: ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
  sheen?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

function MagneticButton<T extends ElementType = "button">({
  as,
  children,
  className = "",
  strength = 0.28,
  maxOffset = 10,
  sheen = false,
  onPointerMove,
  onPointerLeave,
  ...rest
}: MagneticButtonProps<T>) {
  const Component = (as || "button") as ElementType;
  const [offset, setOffset] = useState({ x: 0, y: 0, active: false });
  const [pressed, setPressed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    onPointerMove?.(e as never);
    if (reducedMotion || e.pointerType === "touch") return;

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);

    const x = Math.max(-maxOffset, Math.min(maxOffset, relX * strength));
    const y = Math.max(-maxOffset, Math.min(maxOffset, relY * strength));

    setOffset({ x, y, active: true });
  };

  const handlePointerLeave = (e: PointerEvent<HTMLElement>) => {
    onPointerLeave?.(e as never);
    setOffset({ x: 0, y: 0, active: false });
    setPressed(false);
  };

  const scale = pressed ? 0.965 : 1;

  return (
    <Component
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      className={`${sheen ? "btn-glide-sheen" : ""} ${className}`.trim()}
      style={{
        transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0) scale(${scale})`,
        transition: offset.active
          ? "transform 110ms cubic-bezier(0.2, 0.8, 0.2, 1)"
          : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform",
      }}
      {...rest}
    >
      <span
        className="inline-flex items-center justify-center gap-2"
        style={{
          transform: `translate3d(${(offset.x * 0.24).toFixed(2)}px, ${(offset.y * 0.24).toFixed(2)}px, 0)`,
          transition: offset.active
            ? "transform 110ms cubic-bezier(0.2, 0.8, 0.2, 1)"
            : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {children}
      </span>
    </Component>
  );
}

export default MagneticButton;
