"use client";

import { useEffect, useRef, useState } from "react";

function CursorSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (reducedMotion || !finePointer) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let visible = false;
    let frameId = 0;

    const updateElement = () => {
      const el = spotRef.current;
      if (!el) return;
      el.style.opacity = visible ? "1" : "0";
      el.style.background = `radial-gradient(520px circle at ${currentX.toFixed(1)}px ${currentY.toFixed(1)}px, rgba(159, 79, 103, 0.095), rgba(137, 114, 147, 0.045) 36%, transparent 72%), radial-gradient(190px circle at ${currentX.toFixed(1)}px ${currentY.toFixed(1)}px, rgba(235, 190, 204, 0.14), transparent 70%)`;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      updateElement();
      frameId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
      }
    };

    const handleMouseLeave = () => {
      visible = false;
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("mouseleave", handleMouseLeave);
    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] opacity-0 transition-opacity duration-500"
    />
  );
}

export default CursorSpotlight;
