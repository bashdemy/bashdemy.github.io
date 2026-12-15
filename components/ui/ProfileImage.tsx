"use client";

import { PointerEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";

interface TiltState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  isHovered: boolean;
}

const INITIAL_TILT: TiltState = {
  rotateX: 0,
  rotateY: 0,
  glareX: 50,
  glareY: 50,
  isHovered: false,
};

const MAX_TILT_DEG = 13;

function ProfileImage() {
  const [hasError, setHasError] = useState(false);
  const [tilt, setTilt] = useState<TiltState>(INITIAL_TILT);
  const [reducedMotion, setReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const clampedX = Math.max(0, Math.min(1, px));
    const clampedY = Math.max(0, Math.min(1, py));

    const rotateY = (clampedX - 0.5) * 2 * MAX_TILT_DEG;
    const rotateX = (0.5 - clampedY) * 2 * MAX_TILT_DEG;

    setTilt({
      rotateX,
      rotateY,
      glareX: clampedX * 100,
      glareY: clampedY * 100,
      isHovered: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt(INITIAL_TILT);
  };

  const shadowX = -tilt.rotateY * 1.4;
  const shadowY = 18 + tilt.rotateX * 1.1;

  return (
    <div className="tilt-perspective relative mx-auto w-full max-w-[20rem] sm:max-w-[28rem]">
      {/* Organic ambient pearlescent halo behind the 3D portrait */}
      <div
        aria-hidden="true"
        className="organic-shimmer pointer-events-none absolute -inset-4 rounded-2xl opacity-75 blur-xl transition-transform duration-300 ease-out"
        style={{
          transform: tilt.isHovered
            ? `translate3d(${-tilt.rotateY * 0.9}px, ${tilt.rotateX * 0.9}px, 0) scale(1.04)`
            : "translate3d(0, 0, 0) scale(1)",
        }}
      />

      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="tilt-card-3d relative rounded-xl"
        style={{
          transform: tilt.isHovered
            ? `rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025)`
            : "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
          transition: tilt.isHovered
            ? "transform 90ms cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 120ms ease-out"
            : "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 520ms ease-out",
          boxShadow: tilt.isHovered
            ? `${shadowX.toFixed(1)}px ${shadowY.toFixed(1)}px 40px -12px rgba(79, 57, 77, 0.32), 0 8px 20px -8px rgba(159, 79, 103, 0.18)`
            : "0 16px 32px -14px rgba(79, 57, 77, 0.2)",
        }}
      >
        <div className="relative overflow-hidden rounded-xl border border-white/90 bg-theme-background-alt">
          {!hasError ? (
            <Image
              src="/profile-picture.JPG"
              alt="Maria (Bazhena) Dementyeva"
              width={448}
              height={448}
              className="profile-picture !border-0 !shadow-none !rounded-none"
              priority
              onError={() => setHasError(true)}
            />
          ) : (
            <div className="profile-picture !border-0 !shadow-none !rounded-none bg-gradient-to-br from-theme-accent to-theme-primary flex items-center justify-center text-white text-4xl font-bold font-heading">
              MD
            </div>
          )}

          {/* Dynamic specular glare that follows pointer tilt */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.isHovered ? 1 : 0,
              background: `radial-gradient(circle 240px at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 252, 249, 0.38) 0%, rgba(229, 179, 195, 0.14) 38%, transparent 72%)`,
              mixBlendMode: "soft-light",
            }}
          />

          {/* Subtle pearlescent rim sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/50"
          />
        </div>

        {/* Floating subtle 3D depth accent frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 rounded-2xl border border-theme-primary/20 transition-opacity duration-300"
          style={{
            transform: "translateZ(20px)",
            opacity: tilt.isHovered ? 0.85 : 0,
          }}
        />
      </div>
    </div>
  );
}

export default ProfileImage;
