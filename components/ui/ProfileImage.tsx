"use client";

import { PointerEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";

const MAX_TILT_DEG = 11;

function ProfileImage() {
  const [hasError, setHasError] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  const targetRef = useRef({ rx: 0, ry: 0, gx: 50, gy: 50, active: 0 });
  const currentRef = useRef({ rx: 0, ry: 0, gx: 50, gy: 50, active: 0 });
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = media.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    media.addEventListener("change", onChange);

    return () => {
      media.removeEventListener("change", onChange);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const applyFrame = () => {
    const c = currentRef.current;
    const card = cardRef.current;
    const glare = glareRef.current;
    const halo = haloRef.current;

    if (card) {
      const scale = 1 + c.active * 0.022;
      const shadowX = -c.ry * 1.25;
      const shadowY = 16 + c.rx * 1.05;
      card.style.transform = `rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
      card.style.boxShadow =
        c.active > 0.01
          ? `${shadowX.toFixed(1)}px ${shadowY.toFixed(1)}px 38px -12px rgba(79, 57, 77, ${(0.2 + c.active * 0.12).toFixed(3)}), 0 8px 20px -8px rgba(159, 79, 103, ${(c.active * 0.16).toFixed(3)})`
          : "0 16px 32px -14px rgba(79, 57, 77, 0.2)";
    }

    if (glare) {
      glare.style.opacity = (c.active * 0.75).toFixed(3);
      glare.style.background = `radial-gradient(circle 250px at ${c.gx.toFixed(1)}% ${c.gy.toFixed(1)}%, rgba(255, 252, 249, 0.34) 0%, rgba(229, 179, 195, 0.12) 40%, transparent 72%)`;
    }

    if (halo) {
      const hx = -c.ry * 0.85;
      const hy = c.rx * 0.85;
      const hScale = 1 + c.active * 0.04;
      halo.style.transform = `translate3d(${hx.toFixed(1)}px, ${hy.toFixed(1)}px, 0) scale(${hScale.toFixed(3)})`;
    }
  };

  const startLoop = () => {
    if (rafRef.current !== null) return;
    lastTimeRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      const t = targetRef.current;
      const c = currentRef.current;
      const ease = 1 - Math.exp(-11 * dt);

      c.rx += (t.rx - c.rx) * ease;
      c.ry += (t.ry - c.ry) * ease;
      c.gx += (t.gx - c.gx) * ease;
      c.gy += (t.gy - c.gy) * ease;
      c.active += (t.active - c.active) * ease;

      applyFrame();

      const settled =
        Math.abs(t.rx - c.rx) < 0.02 &&
        Math.abs(t.ry - c.ry) < 0.02 &&
        Math.abs(t.active - c.active) < 0.005 &&
        Math.abs(t.gx - c.gx) < 0.1 &&
        Math.abs(t.gy - c.gy) < 0.1;

      if (settled) {
        c.rx = t.rx;
        c.ry = t.ry;
        c.gx = t.gx;
        c.gy = t.gy;
        c.active = t.active;
        applyFrame();
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  // Pointer listeners sit on the STATIONARY outer container so 3D rotation
  // never moves the hit target out from under the cursor.
  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reducedMotionRef.current || e.pointerType === "touch") return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    targetRef.current = {
      rx: (0.5 - py) * 2 * MAX_TILT_DEG,
      ry: (px - 0.5) * 2 * MAX_TILT_DEG,
      gx: px * 100,
      gy: py * 100,
      active: 1,
    };
    startLoop();
  };

  const handlePointerLeave = () => {
    targetRef.current = {
      rx: 0,
      ry: 0,
      gx: 50,
      gy: 50,
      active: 0,
    };
    startLoop();
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="tilt-perspective relative mx-auto w-full max-w-[20rem] sm:max-w-[28rem] py-1"
    >
      {/* Organic ambient pearlescent halo behind the 3D portrait */}
      <div
        ref={haloRef}
        aria-hidden="true"
        className="organic-shimmer organic-phase-2 pointer-events-none absolute -inset-4 rounded-2xl opacity-70 blur-xl"
      />

      <div
        ref={cardRef}
        className="tilt-card-3d relative rounded-xl"
        style={{
          boxShadow: "0 16px 32px -14px rgba(79, 57, 77, 0.2)",
        }}
      >
        <div className="relative overflow-hidden rounded-xl border border-white/90 bg-theme-background-alt">
          {!hasError ? (
            <Image
              src="/profile-picture.JPG"
              alt="Maria (Bazhena) Dementyeva"
              width={448}
              height={448}
              className="profile-picture !border-0 !shadow-none !rounded-none !transform-none"
              priority
              onError={() => setHasError(true)}
            />
          ) : (
            <div className="profile-picture !border-0 !shadow-none !rounded-none !transform-none bg-gradient-to-br from-theme-accent to-theme-primary flex items-center justify-center text-white text-4xl font-bold font-heading">
              MD
            </div>
          )}

          {/* Smooth specular glare without compositor-flickering blend modes */}
          <div
            ref={glareRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0"
          />

          {/* Subtle pearlescent rim sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/50"
          />
        </div>
      </div>
    </div>
  );
}

export default ProfileImage;
