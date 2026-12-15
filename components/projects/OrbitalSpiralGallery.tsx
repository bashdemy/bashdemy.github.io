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
import Card from "@/components/ui/Card";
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

  // Angle state for smooth animation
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

  // Reset angle cleanly when filtered list changes
  useEffect(() => {
    angleRef.current = 0;
    targetAngleRef.current = 0;
    setRenderAngle(0);
    setSubImageIndex(0);
  }, [apps]);

  // Smooth RAF loop for continuous gentle orbit and target easing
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

  // Determine whichever project is currently front-most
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
      // Gently snap nearest card to front center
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

  const radiusX = Math.min(340, Math.max(128, stageWidth * 0.35));
  const radiusZ = stageWidth < 640 ? 120 : 210;
  const spiralLiftY = stageWidth < 640 ? 28 : 46;
  const cardWidth = stageWidth < 640 ? 196 : 244;
  const cardHeight = stageWidth < 640 ? 150 : 182;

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
  const currentSpotlightSrc =
    activeMediaList[subImageIndex % activeMediaList.length];
  const spotlightIsLogo = isLogoImage(currentSpotlightSrc);

  return (
    <div className="space-y-6">
      {/* 3D Orbiting Spiral Stage */}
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
        className="organic-shimmer organic-phase-1 relative select-none overflow-hidden rounded-2xl border border-theme-border/80 bg-white/55 px-4 py-6 shadow-sm backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/50 cursor-grab active:cursor-grabbing"
      >
        {/* Decorative Spiral Orbit Path Trace */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 320"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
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
              <stop offset="0%" stopColor="#9f4f67" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#9f4f67" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#897293" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <ellipse
            cx="450"
            cy="168"
            rx="375"
            ry="76"
            fill="none"
            stroke="url(#orbitPathGrad)"
            strokeWidth="1.25"
            strokeDasharray="5 7"
            transform="rotate(-7 450 168)"
          />
          <ellipse
            cx="450"
            cy="168"
            rx="275"
            ry="50"
            fill="none"
            stroke="url(#orbitPathGrad)"
            strokeWidth="0.9"
            strokeOpacity="0.55"
            transform="rotate(5 450 168)"
          />
        </svg>

        {/* Orbiting Cards Stage */}
        <div
          className="orbit-stage relative mx-auto flex items-center justify-center"
          style={{ height: stageWidth < 640 ? "270px" : "330px" }}
        >
          {apps.map((app, index) => {
            const theta =
              count === 1 ? 0 : (TWO_PI * index) / count + renderAngle;
            const sinT = Math.sin(theta);
            const cosT = Math.cos(theta);
            const depthNorm = (cosT + 1) / 2; // 0 (back) -> 1 (front)

            const x = count === 1 ? 0 : sinT * radiusX;
            const z = count === 1 ? 0 : cosT * radiusZ;
            // Spiral elevation: smooth helical diagonal sweep as cards orbit
            const y = count === 1 ? 0 : sinT * spiralLiftY - (1 - cosT) * 18;
            const scale = count === 1 ? 1.06 : 0.62 + depthNorm * 0.44;
            const opacity = count === 1 ? 1 : 0.28 + depthNorm * 0.72;
            const rotateY = count === 1 ? 0 : sinT * -26;
            const zIndex = Math.round(depthNorm * 100);
            const isFront = index === activeIndex;

            const src = getPrimaryImage(app);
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
                className={`orbit-card group absolute left-1/2 top-1/2 flex flex-col overflow-hidden rounded-xl border text-left transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary cursor-pointer bg-[#fffdfc] ${
                  isFront
                    ? "border-theme-primary/55 shadow-[0_18px_36px_-14px_rgba(159,79,103,0.28)] ring-1 ring-theme-primary/15"
                    : "border-theme-border/90 shadow-[0_10px_24px_-12px_rgba(83,68,92,0.18)]"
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
                <div
                  className={`relative min-h-0 flex-1 w-full overflow-hidden ${
                    logo ? "bg-[#fffdfc]" : "bg-[#f6efec]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={app.imageAlt || `${shortTitle} preview`}
                    fill
                    sizes="260px"
                    draggable={false}
                    className={`transition-transform duration-500 ${
                      logo
                        ? "object-contain p-5"
                        : "object-cover object-center group-hover:scale-105"
                    }`}
                  />
                </div>
                {/* Warm frosted cream-rose footer strip matching site theme */}
                <div className="flex shrink-0 items-center justify-between gap-2 border-t border-theme-border/65 bg-[#fffdfc]/95 px-3 py-2">
                  <span className="truncate text-xs font-semibold text-theme-primary font-heading">
                    {shortTitle}
                  </span>
                  <span className="shrink-0 rounded-full bg-theme-primary/12 px-1.5 py-0.5 text-[10px] font-semibold text-theme-accent font-heading">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Orbit Controls Bar */}
        <div className="relative z-20 mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-theme-border/60 pt-4">
          <p className="text-xs text-theme-muted font-body">
            {appCopy.orbitHint}
          </p>

          <div className="flex items-center gap-2">
            {count > 1 && (
              <>
                <MagneticButton
                  type="button"
                  strength={0.35}
                  maxOffset={6}
                  onClick={() => handleStep(-1)}
                  aria-label={appCopy.prevProject}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-theme-border bg-white/90 text-theme-primary shadow-2xs transition-colors hover:border-theme-primary hover:bg-theme-accent/10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
                <MagneticButton
                  type="button"
                  strength={0.35}
                  maxOffset={6}
                  onClick={() => setIsPaused(p => !p)}
                  aria-label={
                    isPaused ? appCopy.resumeOrbit : appCopy.pauseOrbit
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-theme-border bg-white/90 text-theme-primary shadow-2xs transition-colors hover:border-theme-primary hover:bg-theme-accent/10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary"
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
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-theme-border bg-white/90 text-theme-primary shadow-2xs transition-colors hover:border-theme-primary hover:bg-theme-accent/10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </MagneticButton>
              </>
            )}

            <span className="ml-1 min-w-[3.4rem] text-right text-xs font-semibold tabular-nums text-theme-muted font-heading">
              <TextStateSwap
                text={`${String(activeIndex + 1).padStart(2, "0")} / ${String(
                  count
                ).padStart(2, "0")}`}
              />
            </span>
          </div>
        </div>
      </div>

      {/* Active Orbit Spotlight Detail Card */}
      <Card className="organic-shimmer organic-shimmer-subtle organic-phase-2 border-theme-primary/25 shadow-md">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[17rem_1fr] lg:grid-cols-[20rem_1fr] items-center">
          {/* Spotlight Image / Multi-photo switcher */}
          <div className="relative overflow-hidden rounded-xl border border-theme-border/80 bg-[#fffdfc]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                key={currentSpotlightSrc}
                src={currentSpotlightSrc}
                alt={activeApp.imageAlt || `${activeTitle} preview`}
                fill
                sizes="(max-width: 768px) 100vw, 340px"
                className={`transition-opacity duration-300 ${
                  spotlightIsLogo
                    ? "object-contain p-6"
                    : "object-cover object-center"
                }`}
              />
            </div>

            {activeMediaList.length > 1 && (
              <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-full bg-white/85 px-2 py-1 shadow-xs backdrop-blur-xs">
                {activeMediaList.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setSubImageIndex(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === subImageIndex % activeMediaList.length
                        ? "w-4 bg-theme-primary"
                        : "w-2 bg-theme-border hover:bg-theme-primary/50"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Spotlight Content with smooth TextStateSwap */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-bold text-theme-primary font-heading">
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
                      className="inline-flex min-h-7 items-center justify-center rounded-full border border-theme-border bg-theme-background-alt px-2.5 py-0.5 text-xs font-medium font-heading text-theme-primary transition hover:border-theme-primary hover:text-theme-accent"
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
                          : "border border-theme-border bg-white text-theme-primary hover:bg-theme-accent/12"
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

            <div className="text-sm leading-relaxed text-theme-secondary font-body">
              <TextStateSwap text={activeApp.description} />
            </div>

            <div className="space-y-2 border-t border-theme-border/50 pt-3">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-theme-muted font-heading">
                {activeApp.chipsLabel || commonCopy.techStack}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeApp.stack.map(tech => {
                  const isSelected =
                    selectedTech?.toLowerCase() === tech.toLowerCase();
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => onSelectTech(tech)}
                      title={`Filter by ${tech}`}
                      className="cursor-pointer transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/50 rounded-full"
                    >
                      <Tag
                        tone={isSelected ? "primary" : "accent"}
                        variant="solid"
                        className={`px-2.5 py-0.5 rounded-full text-xs shadow-2xs transition-all ${
                          isSelected
                            ? "ring-2 ring-theme-primary ring-offset-1 font-bold"
                            : "hover:opacity-85"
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
        </div>
      </Card>
    </div>
  );
}

export default OrbitalSpiralGallery;
