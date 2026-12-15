"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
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

      {/* Desktop horizontal expanding accordion / Mobile vertical expanding accordion */}
      <div className="flex flex-col gap-2.5 lg:h-[490px] lg:flex-row">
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
                flexGrow: isActive ? 5.6 : 1,
                flexBasis: "0%",
                transition:
                  "flex-grow 580ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, box-shadow 300ms ease",
              }}
              className={`group relative overflow-hidden rounded-2xl border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary ${
                isActive
                  ? "organic-shimmer border-theme-primary/55 bg-white shadow-xl shadow-theme-primary/10 min-h-[360px] lg:min-h-0"
                  : "border-theme-border/80 bg-white/80 shadow-xs hover:border-theme-primary/40 min-h-[72px] lg:min-h-0 lg:min-w-[58px]"
              }`}
            >
              {/* Background Image / Logo Stage */}
              <div
                className={`absolute inset-0 transition-all duration-500 ${
                  logo
                    ? "bg-gradient-to-br from-[#fbf7f5] via-[#f5eaee] to-[#e9dce2]"
                    : "bg-[#241b20]"
                }`}
              >
                <Image
                  src={src}
                  alt={app.imageAlt || `${titleText} preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`transition-all duration-700 ${
                    logo
                      ? `object-contain ${
                          isActive
                            ? "p-12 pb-52 opacity-95 scale-100"
                            : "p-3 opacity-35 scale-90"
                        }`
                      : `object-cover ${
                          isActive
                            ? "scale-105 opacity-95"
                            : "scale-100 opacity-75 group-hover:opacity-90"
                        }`
                  }`}
                />

                {/* Scrim overlay for readability */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? logo
                        ? "bg-gradient-to-t from-[#fffdfc] via-[#fffdfc]/92 to-transparent"
                        : "bg-gradient-to-t from-[#1f151b]/95 via-[#1f151b]/65 to-[#1f151b]/10"
                      : "bg-gradient-to-t from-[#241b20]/85 via-[#241b20]/35 to-[#241b20]/20"
                  }`}
                />
              </div>

              {/* Collapsed Label Strip */}
              <div
                aria-hidden={isActive}
                className={`relative z-10 flex h-full w-full items-center justify-between px-4 py-3 lg:flex-col lg:items-center lg:justify-between lg:px-2 lg:py-5 transition-opacity duration-300 ${
                  isActive
                    ? "pointer-events-none opacity-0 absolute inset-0"
                    : "opacity-100"
                }`}
              >
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs font-heading">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold tracking-wide text-white font-heading lg:[writing-mode:vertical-rl] lg:rotate-180 truncate max-w-[72vw] lg:max-h-[320px]">
                  {titleText}
                </span>
              </div>

              {/* Expanded Panel Details */}
              <div
                className={`relative z-10 flex h-full flex-col justify-end p-5 sm:p-6 transition-all duration-500 ${
                  isActive
                    ? "opacity-100 translate-y-0"
                    : "pointer-events-none opacity-0 translate-y-4 absolute inset-0"
                }`}
              >
                <div
                  className={`space-y-3.5 ${
                    logo ? "text-theme-primary" : "text-white"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold font-heading ${
                        logo
                          ? "bg-theme-primary/12 text-theme-accent"
                          : "bg-white/20 text-white backdrop-blur-xs"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {statuses.map(s => (
                      <StatusBadge key={s} status={s} label={statusLabel(s)} />
                    ))}
                    {app.yc && (
                      <a
                        href={app.yc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        className="inline-flex min-h-7 items-center rounded-full border border-theme-border bg-white/90 px-2.5 py-0.5 text-xs font-medium text-theme-primary hover:text-theme-accent font-heading"
                      >
                        {app.yc.label}
                      </a>
                    )}
                  </div>

                  <div>
                    <h3
                      className={`text-2xl font-bold font-heading ${
                        logo ? "text-theme-primary" : "text-white"
                      }`}
                    >
                      {titleText}
                    </h3>
                    <p
                      className={`mt-1.5 max-w-2xl text-sm leading-relaxed font-body ${
                        logo ? "text-theme-secondary" : "text-white/90"
                      }`}
                    >
                      {app.description}
                    </p>
                  </div>

                  {/* Action links + Tech Stack */}
                  <div className="flex flex-col gap-3 pt-1">
                    {app.extraLinks && app.extraLinks.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        {app.extraLinks.map((link, idx) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={e => e.stopPropagation()}
                            className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary ${
                              idx === 0
                                ? "bg-theme-primary text-white hover:opacity-90 shadow-xs"
                                : "border border-white/40 bg-white/90 text-theme-primary hover:bg-white"
                            }`}
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        ))}
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <span
                        className={`block text-[10px] font-semibold uppercase tracking-wider font-heading ${
                          logo ? "text-theme-muted" : "text-white/70"
                        }`}
                      >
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
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ImageAccordionGallery;
