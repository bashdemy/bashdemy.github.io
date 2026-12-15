"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import StatusBadge from "@/components/ui/StatusBadge";
import Tag from "@/components/ui/Tag";
import { LOCALE_COPY, Locale } from "@/constants/locale";
import { AppData, getPrimaryImage, isLogoImage } from "./types";

interface ImageAccordionGalleryProps {
  apps: AppData[];
  locale: Locale;
  selectedTech: string | null;
  onSelectTech: (tech: string) => void;
}

function ImageAccordionGallery({
  apps,
  locale,
  selectedTech,
  onSelectTech,
}: ImageAccordionGalleryProps) {
  const copy = LOCALE_COPY[locale];
  const appCopy = copy.apps;
  const commonCopy = copy.common;

  const [activeId, setActiveId] = useState<number>(apps[0]?.id ?? 0);

  useEffect(() => {
    if (apps.length > 0 && !apps.some(app => app.id === activeId)) {
      setActiveId(apps[0].id);
    }
  }, [apps, activeId]);

  const statusLabel = (status: string) =>
    appCopy.statuses[status as keyof typeof appCopy.statuses] || status;

  return (
    <div className="space-y-3">
      <p className="text-xs text-theme-muted font-body">
        {appCopy.accordionHint}
      </p>

      {/* Warm blush-cream editorial accordion: horizontal on desktop, stacked on mobile */}
      <div className="flex flex-col gap-2.5 lg:h-[520px] lg:flex-row">
        {apps.map((app, index) => {
          const isActive = app.id === activeId;
          const src = getPrimaryImage(app);
          const logo = isLogoImage(src);
          const titleText = app.title.replace("(YC W22)", "").trim();
          const statuses = Array.isArray(app.statuses)
            ? app.statuses
            : app.status
              ? [app.status]
              : [];

          return (
            <div
              key={app.id}
              onMouseEnter={() => setActiveId(app.id)}
              onClick={() => setActiveId(app.id)}
              onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveId(app.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              aria-label={titleText}
              style={{
                flexGrow: isActive ? 6.2 : 1,
                flexBasis: "0%",
                transition:
                  "flex-grow 540ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, box-shadow 300ms ease",
              }}
              className={`group relative overflow-hidden rounded-2xl border bg-[#fffdfc] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary ${
                isActive
                  ? "organic-shimmer organic-shimmer-subtle organic-phase-3 border-theme-primary/50 shadow-lg shadow-[#9f4f67]/12"
                  : "border-theme-border/85 shadow-2xs hover:border-theme-primary/45 lg:min-w-[54px]"
              }`}
            >
              {/* Collapsed Strip View (warm rose-ivory veiled preview, zero black slabs) */}
              {!isActive && (
                <div className="relative flex h-16 w-full items-center justify-between overflow-hidden px-4 lg:h-full lg:flex-col lg:items-center lg:justify-between lg:px-2 lg:py-5">
                  <Image
                    src={src}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="120px"
                    className={`pointer-events-none opacity-25 transition-all duration-500 group-hover:opacity-40 group-hover:scale-105 ${
                      logo ? "object-contain p-3" : "object-cover"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#fbf7f5]/85 via-[#f6ecef]/75 to-[#efe1e6]/90"
                  />

                  <span className="relative z-10 rounded-full border border-theme-primary/20 bg-white/85 px-2 py-0.5 text-[11px] font-semibold text-theme-accent shadow-2xs font-heading">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="relative z-10 truncate text-sm font-semibold tracking-wide text-theme-primary transition-colors group-hover:text-theme-accent font-heading max-w-[70vw] lg:max-h-[340px] lg:[writing-mode:vertical-rl] lg:rotate-180">
                    {titleText}
                  </span>
                </div>
              )}

              {/* Expanded Split Editorial Card View */}
              {isActive && (
                <div className="flex h-full w-full flex-col">
                  {/* Top clean unobstructed preview area */}
                  <div
                    className={`relative h-48 sm:h-56 lg:h-[235px] w-full shrink-0 overflow-hidden border-b border-theme-border/65 ${
                      logo ? "bg-[#fffdfc]" : "bg-[#f6efec]"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={app.imageAlt || `${titleText} preview`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className={`transition-transform duration-700 ${
                        logo
                          ? "object-contain p-8"
                          : "object-cover object-center"
                      }`}
                    />
                    <span className="absolute left-3.5 top-3.5 z-10 rounded-full border border-theme-border/80 bg-[#fffdfc]/92 px-2.5 py-0.5 text-[11px] font-semibold text-theme-accent shadow-xs backdrop-blur-xs font-heading">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Bottom clean warm-ivory details tray */}
                  <div className="flex flex-1 flex-col justify-between gap-3.5 bg-[#fffdfc]/95 p-5 sm:p-6">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-xl sm:text-2xl font-bold text-theme-primary font-heading leading-tight">
                            {titleText}
                          </h3>
                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                            {statuses.map(s => (
                              <StatusBadge
                                key={s}
                                status={s}
                                label={statusLabel(s)}
                              />
                            ))}
                            {app.yc && (
                              <a
                                href={app.yc.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={e => e.stopPropagation()}
                                className="inline-flex min-h-7 items-center rounded-full border border-theme-border bg-theme-background-alt px-2.5 py-0.5 text-xs font-medium text-theme-primary hover:border-theme-primary hover:text-theme-accent font-heading"
                              >
                                {app.yc.label}
                              </a>
                            )}
                          </div>
                        </div>

                        {app.extraLinks && app.extraLinks.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {app.extraLinks.map((link, idx) => (
                              <MagneticButton
                                key={link.href}
                                as="a"
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                strength={0.26}
                                maxOffset={6}
                                sheen={idx === 0}
                                onClick={(e: React.MouseEvent) =>
                                  e.stopPropagation()
                                }
                                className={`group/cta inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary ${
                                  idx === 0
                                    ? "bg-theme-primary text-white hover:opacity-95 shadow-2xs"
                                    : "border border-theme-border bg-white text-theme-primary hover:bg-theme-accent/12"
                                }`}
                              >
                                <span>{link.label}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                                  aria-hidden="true"
                                />
                              </MagneticButton>
                            ))}
                          </div>
                        )}
                      </div>

                      <p className="text-sm leading-relaxed text-theme-secondary font-body line-clamp-3">
                        {app.description}
                      </p>
                    </div>

                    <div className="space-y-1.5 border-t border-theme-border/50 pt-3">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-theme-muted font-heading">
                        {app.chipsLabel || commonCopy.techStack}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {app.stack.map(tech => {
                          const isSelected =
                            selectedTech?.toLowerCase() === tech.toLowerCase();
                          return (
                            <button
                              key={tech}
                              type="button"
                              onClick={e => {
                                e.stopPropagation();
                                onSelectTech(tech);
                              }}
                              title={`Filter by ${tech}`}
                              className="cursor-pointer transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary rounded-full"
                            >
                              <Tag
                                tone={isSelected ? "primary" : "accent"}
                                variant="solid"
                                className={`px-2.5 py-0.5 rounded-full text-xs shadow-2xs transition-all ${
                                  isSelected
                                    ? "ring-2 ring-theme-primary ring-offset-1 font-bold"
                                    : "hover:opacity-90"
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
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ImageAccordionGallery;
