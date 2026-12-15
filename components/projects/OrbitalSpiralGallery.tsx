"use client";

import {
  PointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import StatusBadge from "@/components/ui/StatusBadge";
import Tag from "@/components/ui/Tag";
import { TextStateSwap } from "@/components/ui/TextStateSwap";
import { LOCALE_COPY, Locale } from "@/constants/locale";
import { AppData, getPrimaryImage, isLogoImage } from "./types";

interface OrbitalSpiralGalleryProps {
  apps: AppData[];
  locale: Locale;
  selectedTech: string | null;
  onSelectTech: (tech: string) => void;
}

const TWO_PI = Math.PI * 2;
const AUTO_ORBIT_SPEED = 0.2; // radians per second

function shortestAngleDiff(target: number, current: number): number {
  let diff = (target - current) % TWO_PI;
  if (diff > Math.PI) diff -= TWO_PI;
  if (diff < -Math.PI) diff += TWO_PI;
  return diff;
}

function OrbitalSpiralGallery({
  apps,
  locale,
  selectedTech,
  onSelectTech,
}: OrbitalSpiralGalleryProps) {
  const copy = LOCALE_COPY[locale];
  const appCopy = copy.apps;
  const commonCopy = copy.common;

  const stageRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(960);

  const angleRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartAngleRef = useRef(0);
  const dragMovedRef = useRef(false);

  const [renderAngle, setRenderAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [subImageIndex, setSubImageIndex] = useState(0);

  const count = apps.length;

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(media.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;

    const updateSize = () => {
      setStageWidth(el.clientWidth || 960);
    };
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    angleRef.current = 0;
    targetAngleRef.current = 0;
    setRenderAngle(0);
    setSubImageIndex(0);
  }, [apps]);

  useEffect(() => {
    if (count <= 1) return undefined;

    let frameId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      let changed = false;

      if (targetAngleRef.current !== null && !isDraggingRef.current) {
        const diff = shortestAngleDiff(
          targetAngleRef.current,
          angleRef.current
        );
        if (Math.abs(diff) < 0.002) {
          angleRef.current = targetAngleRef.current;
          targetAngleRef.current = null;
        } else {
          angleRef.current += diff * Math.min(1, dt * 7.5);
        }
        changed = true;
      } else if (
        !isPaused &&
        !isHoveredRef.current &&
        !isDraggingRef.current &&
        !reducedMotion
      ) {
        angleRef.current += AUTO_ORBIT_SPEED * dt;
        changed = true;
      }

      if (changed) {
        setRenderAngle(angleRef.current);
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [count, isPaused, reducedMotion]);

  const activeIndex = useMemo(() => {
    if (count <= 1) return 0;
    let bestIdx = 0;
    let bestCos = -Infinity;
    for (let i = 0; i < count; i += 1) {
      const theta = (TWO_PI * i) / count + renderAngle;
      const c = Math.cos(theta);
      if (c > bestCos) {
        bestCos = c;
        bestIdx = i;
      }
    }
    return bestIdx;
  }, [count, renderAngle]);

  const activeApp = apps[activeIndex] || apps[0];

  useEffect(() => {
    setSubImageIndex(0);
  }, [activeApp?.id]);

  const focusIndex = useCallback(
    (index: number) => {
      if (count <= 1) return;
      const wrapped = ((index % count) + count) % count;
      const desiredBase = -((TWO_PI * wrapped) / count);
      const diff = shortestAngleDiff(desiredBase, angleRef.current);
      targetAngleRef.current = angleRef.current + diff;
    },
    [count]
  );

  const handleStep = useCallback(
    (delta: number) => {
      focusIndex(activeIndex + delta);
    },
    [activeIndex, focusIndex]
  );

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (count <= 1) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartAngleRef.current = angleRef.current;
    targetAngleRef.current = null;
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || count <= 1) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      dragMovedRef.current = true;
    }
    const sensitivity = stageWidth < 640 ? 0.0075 : 0.0045;
    angleRef.current = dragStartAngleRef.current + dx * sensitivity;
    setRenderAngle(angleRef.current);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (dragMovedRef.current && count > 1) {
      let nearestIdx = 0;
      let bestCos = -Infinity;
      for (let i = 0; i < count; i += 1) {
        const theta = (TWO_PI * i) / count + angleRef.current;
        const c = Math.cos(theta);
        if (c > bestCos) {
          bestCos = c;
          nearestIdx = i;
        }
      }
      focusIndex(nearestIdx);
    }
  };

  const radiusX = Math.min(370, Math.max(132, stageWidth * 0.37));
  const radiusZ = stageWidth < 640 ? 120 : 220;
  const spiralLiftY = stageWidth < 640 ? 26 : 44;
  const cardWidth = stageWidth < 640 ? 210 : 272;
  const cardHeight = stageWidth < 640 ? 142 : 178;

  if (!activeApp) return null;

  const activeTitle = activeApp.title.replace("(YC W22)", "").trim();
  const activeLinkTarget = activeApp.href || activeApp.extraLinks?.[0]?.href;
  const activeStatuses = Array.isArray(activeApp.statuses)
    ? activeApp.statuses
    : activeApp.status
      ? [activeApp.status]
      : [];
  const statusLabel = (status: string) =>
    appCopy.statuses[status as keyof typeof appCopy.statuses] || status;
  const activeMediaList =
    activeApp.imageSrcs && activeApp.imageSrcs.length > 0
      ? activeApp.imageSrcs
      : [getPrimaryImage(activeApp)];

  return (
    <div className="space-y-4">
      {/* Open, Unboxed 3D Orbiting Spiral Stage */}
      <div
        ref={stageRef}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          handlePointerUp();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={e => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            handleStep(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            handleStep(-1);
          }
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={appCopy.section.title}
        className="relative select-none overflow-visible py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/40 rounded-xl cursor-grab active:cursor-grabbing"
      >
        {/* Subtle ambient atmospheric wash — no rectangular container */}
        <div
          aria-hidden="true"
          className="organic-shimmer organic-phase-1 pointer-events-none absolute inset-x-8 inset-y-4 rounded-full opacity-45 blur-3xl"
        />

        {/* Delicate Orbital Path Trace */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 320"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="orbitPathGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#9f4f67" stopOpacity="0.06" />
              <stop offset="50%" stopColor="#9f4f67" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#897293" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <ellipse
            cx="450"
            cy="166"
            rx="385"
            ry="74"
            fill="none"
            stroke="url(#orbitPathGrad)"
            strokeWidth="1.15"
            strokeDasharray="4 7"
            transform="rotate(-7 450 166)"
          />
        </svg>

        {/* Floating Frameless Orbiting Prints */}
        <div
          className="orbit-stage relative mx-auto flex items-center justify-center"
          style={{ height: stageWidth < 640 ? "265px" : "335px" }}
        >
          {apps.map((app, index) => {
            const theta =
              count === 1 ? 0 : (TWO_PI * index) / count + renderAngle;
            const sinT = Math.sin(theta);
            const cosT = Math.cos(theta);
            const depthNorm = (cosT + 1) / 2;

            const x = count === 1 ? 0 : sinT * radiusX;
            const z = count === 1 ? 0 : cosT * radiusZ;
            const y = count === 1 ? 0 : sinT * spiralLiftY - (1 - cosT) * 18;
            const scale = count === 1 ? 1.08 : 0.62 + depthNorm * 0.48;
            const opacity = count === 1 ? 1 : 0.28 + depthNorm * 0.72;
            const rotateY = count === 1 ? 0 : sinT * -26;
            const zIndex = Math.round(depthNorm * 100);
            const isFront = index === activeIndex;

            const mediaList =
              app.imageSrcs && app.imageSrcs.length > 0
                ? app.imageSrcs
                : [getPrimaryImage(app)];
            const src = isFront
              ? mediaList[subImageIndex % mediaList.length]
              : mediaList[0];
            const logo = isLogoImage(src);
            const shortTitle = app.title.replace("(YC W22)", "").trim();

            return (
              <button
                key={app.id}
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  if (dragMovedRef.current) return;
                  focusIndex(index);
                }}
                aria-label={shortTitle}
                aria-current={isFront ? "true" : undefined}
                className={`orbit-card group absolute left-1/2 top-1/2 overflow-hidden rounded-xl text-left transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary cursor-pointer ${
                  logo ? "bg-[#fffdfc]" : "bg-[#f6efec]"
                } ${
                  isFront
                    ? "shadow-[0_24px_48px_-16px_rgba(79,57,77,0.34)]"
                    : "shadow-[0_12px_28px_-14px_rgba(83,68,92,0.2)]"
                }`}
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  marginLeft: `${-cardWidth / 2}px`,
                  marginTop: `${-cardHeight / 2}px`,
                  transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                  opacity: Number(opacity.toFixed(3)),
                  zIndex,
                  filter: isFront
                    ? "none"
                    : `blur(${((1 - depthNorm) * 1.1).toFixed(2)}px)`,
                }}
              >
                <Image
                  src={src}
                  alt={app.imageAlt || `${shortTitle} preview`}
                  fill
                  sizes="280px"
                  draggable={false}
                  className={`transition-transform duration-500 ${
                    logo
                      ? "object-contain p-7"
                      : "object-cover object-center group-hover:scale-105"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Minimal Floating Orbit Controls */}
        <div className="relative z-20 mt-1 flex items-center justify-center gap-3">
          {count > 1 && (
            <>
              <MagneticButton
                type="button"
                strength={0.35}
                maxOffset={6}
                onClick={() => handleStep(-1)}
                aria-label={appCopy.prevProject}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-theme-border/75 bg-white/75 text-theme-primary shadow-2xs backdrop-blur-xs transition-colors hover:border-theme-primary/50 hover:bg-white hover:text-theme-accent cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton
                type="button"
                strength={0.35}
                maxOffset={6}
                onClick={() => setIsPaused(p => !p)}
                aria-label={isPaused ? appCopy.resumeOrbit : appCopy.pauseOrbit}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-theme-border/75 bg-white/75 text-theme-primary shadow-2xs backdrop-blur-xs transition-colors hover:border-theme-primary/50 hover:bg-white hover:text-theme-accent cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary"
              >
                {isPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </MagneticButton>
              <MagneticButton
                type="button"
                strength={0.35}
                maxOffset={6}
                onClick={() => handleStep(1)}
                aria-label={appCopy.nextProject}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-theme-border/75 bg-white/75 text-theme-primary shadow-2xs backdrop-blur-xs transition-colors hover:border-theme-primary/50 hover:bg-white hover:text-theme-accent cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>
            </>
          )}

          {activeMediaList.length > 1 && (
            <div className="ml-2 flex items-center gap-1.5">
              {activeMediaList.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setSubImageIndex(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === subImageIndex % activeMediaList.length
                      ? "w-5 bg-theme-primary"
                      : "w-2 bg-theme-border hover:bg-theme-primary/50"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Open, Frameless Editorial Details Block (no boxed card or duplicate thumbnail) */}
      <div className="mx-auto max-w-3xl border-t border-theme-border/60 pt-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-2xl sm:text-3xl font-bold text-theme-primary font-heading">
              {activeLinkTarget ? (
                <a
                  href={activeLinkTarget}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-theme-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/40 rounded-xs"
                >
                  <TextStateSwap text={activeTitle} />
                  <ArrowUpRight
                    className="h-4 w-4 text-theme-accent shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <TextStateSwap text={activeTitle} />
              )}
            </h3>

            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {activeStatuses.map(s => (
                <StatusBadge key={s} status={s} label={statusLabel(s)} />
              ))}
              {activeApp.yc && (
                <a
                  href={activeApp.yc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded border border-theme-border bg-theme-background-alt px-2 py-0.5 text-[11px] font-medium font-heading text-theme-primary transition hover:border-theme-primary hover:text-theme-accent"
                >
                  {activeApp.yc.label}
                </a>
              )}
            </div>
          </div>

          {activeApp.extraLinks && activeApp.extraLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {activeApp.extraLinks.map((link, idx) => (
                <MagneticButton
                  key={link.href}
                  as="a"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  strength={0.26}
                  maxOffset={6}
                  sheen={idx === 0}
                  className={`group inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/40 ${
                    idx === 0
                      ? "bg-theme-primary text-white hover:opacity-95 shadow-2xs"
                      : "border border-theme-border bg-white/80 text-theme-primary hover:bg-theme-accent/12"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </MagneticButton>
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 text-base leading-relaxed text-theme-secondary font-body">
          <TextStateSwap text={activeApp.description} />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-theme-muted font-heading">
            {activeApp.chipsLabel || commonCopy.techStack}
          </span>
          {activeApp.stack.map(tech => {
            const isSelected =
              selectedTech?.toLowerCase() === tech.toLowerCase();
            return (
              <button
                key={tech}
                type="button"
                onClick={() => onSelectTech(tech)}
                title={`Filter by ${tech}`}
                className="cursor-pointer transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/50 rounded"
              >
                <Tag
                  tone={isSelected ? "primary" : "accent"}
                  variant="solid"
                  className={`transition-all ${
                    isSelected ? "font-semibold" : ""
                  }`}
                >
                  {tech}
                </Tag>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default OrbitalSpiralGallery;
