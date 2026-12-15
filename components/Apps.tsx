"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Columns3, Orbit, X } from "lucide-react";
import DissolveInput from "@/components/ui/DissolveInput";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionIntro from "@/components/ui/SectionIntro";
import { TextStateSwap } from "@/components/ui/TextStateSwap";
import { LOCALE_COPY, Locale } from "@/constants/locale";
import ImageAccordionGallery from "@/components/projects/ImageAccordionGallery";
import OrbitalSpiralGallery from "@/components/projects/OrbitalSpiralGallery";
import {
  APPS_DATA,
  getAppCategories,
  localizeApp,
} from "@/components/projects/types";

interface AppsProps {
  id: string;
  locale: Locale;
}

type GalleryView = "orbit" | "accordion";

const Apps = ({ id, locale }: AppsProps) => {
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | "work" | "client" | "education"
  >("all");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<GalleryView>("orbit");

  const copy = LOCALE_COPY[locale];
  const appCopy = copy.apps;

  const localizedApps = useMemo(
    () => APPS_DATA.map(app => localizeApp(app, locale)),
    [locale]
  );

  const categoryCounts = useMemo(() => {
    return {
      all: localizedApps.length,
      work: localizedApps.filter(a => getAppCategories(a).includes("work"))
        .length,
      client: localizedApps.filter(a => getAppCategories(a).includes("client"))
        .length,
      education: localizedApps.filter(a =>
        getAppCategories(a).includes("education")
      ).length,
    };
  }, [localizedApps]);

  const filteredApps = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return localizedApps.filter(app => {
      const appCats = getAppCategories(app);
      const matchesCategory =
        selectedCategory === "all" || appCats.includes(selectedCategory);
      const matchesTech =
        !selectedTech ||
        app.stack.some(t => t.toLowerCase() === selectedTech.toLowerCase());
      const matchesQuery =
        !normalizedQuery ||
        app.title.toLowerCase().includes(normalizedQuery) ||
        app.description.toLowerCase().includes(normalizedQuery) ||
        app.stack.some(t => t.toLowerCase().includes(normalizedQuery));
      return matchesCategory && matchesTech && matchesQuery;
    });
  }, [localizedApps, selectedCategory, selectedTech, searchQuery]);

  const categories = [
    {
      id: "all" as const,
      label: appCopy.categories.all,
      count: categoryCounts.all,
    },
    {
      id: "work" as const,
      label: appCopy.categories.work,
      count: categoryCounts.work,
    },
    {
      id: "client" as const,
      label: appCopy.categories.client,
      count: categoryCounts.client,
    },
    {
      id: "education" as const,
      label: appCopy.categories.education,
      count: categoryCounts.education,
    },
  ];

  const handleSelectTech = (tech: string) => {
    if (selectedTech?.toLowerCase() === tech.toLowerCase()) {
      setSelectedTech(null);
    } else {
      setSelectedTech(tech);
    }
  };

  return (
    <section id={id} className="section-padding">
      <div className="container-custom">
        <SectionIntro
          title={appCopy.section.title}
          subtitle={appCopy.section.subtitle}
          shimmerTitle
        />

        {/* Filter, Search (with Dissolve Clear) & Gallery Mode Switcher */}
        <div className="mb-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Category Tabs */}
            <div className="inline-flex flex-wrap rounded-xl border border-theme-border bg-white/70 p-1 shadow-xs">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary cursor-pointer font-heading ${
                    selectedCategory === cat.id
                      ? "bg-theme-primary text-white shadow-xs"
                      : "text-theme-secondary hover:text-theme-primary hover:bg-theme-accent/10"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      selectedCategory === cat.id
                        ? "bg-white/25 text-white"
                        : "bg-theme-border/60 text-theme-muted"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Gallery View Mode Switcher: Orbit Spiral vs Image Accordion */}
            <div
              className="inline-flex rounded-xl border border-theme-border bg-white/75 p-1 shadow-xs"
              role="group"
              aria-label="Gallery layout"
            >
              <button
                type="button"
                onClick={() => setViewMode("orbit")}
                aria-pressed={viewMode === "orbit"}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer font-heading focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary ${
                  viewMode === "orbit"
                    ? "bg-theme-primary text-white shadow-xs"
                    : "text-theme-secondary hover:text-theme-primary hover:bg-theme-accent/10"
                }`}
              >
                <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{appCopy.views.orbit}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("accordion")}
                aria-pressed={viewMode === "accordion"}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer font-heading focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary ${
                  viewMode === "accordion"
                    ? "bg-theme-primary text-white shadow-xs"
                    : "text-theme-secondary hover:text-theme-primary hover:bg-theme-accent/10"
                }`}
              >
                <Columns3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{appCopy.views.accordion}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Search Input with Dissolve Clear */}
            <DissolveInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder={appCopy.searchPlaceholder}
              clearLabel={appCopy.clearSearch}
              className="w-full sm:max-w-sm"
            />

            {/* Active Tech Tag Filter Badge */}
            {selectedTech && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-theme-accent/15 border border-theme-accent/30 text-xs font-medium text-theme-primary">
                <span>
                  {appCopy.filterBy}:{" "}
                  <strong>
                    <TextStateSwap text={selectedTech} />
                  </strong>{" "}
                  ({filteredApps.length})
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedTech(null)}
                  className="inline-flex items-center justify-center p-0.5 rounded-full hover:bg-theme-accent/20 text-theme-accent hover:text-theme-primary cursor-pointer"
                  aria-label={appCopy.clearFilter}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Projects Gallery */}
        <ScrollReveal delayMs={60}>
          {filteredApps.length > 0 ? (
            viewMode === "orbit" ? (
              <OrbitalSpiralGallery
                apps={filteredApps}
                locale={locale}
                selectedTech={selectedTech}
                onSelectTech={handleSelectTech}
              />
            ) : (
              <ImageAccordionGallery
                apps={filteredApps}
                locale={locale}
                selectedTech={selectedTech}
                onSelectTech={handleSelectTech}
              />
            )
          ) : (
            <div className="text-center py-16 px-4 rounded-xl border border-dashed border-theme-border bg-theme-background-alt/60">
              <p className="text-theme-secondary mb-4 font-body">
                {appCopy.noResults}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedTech(null);
                  setSearchQuery("");
                }}
                className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-theme-primary text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                {appCopy.resetFilters}
              </button>
            </div>
          )}
        </ScrollReveal>

        {/* Quiet, optional project availability note */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-xl border border-theme-border/70 bg-white/60 px-5 py-3.5 text-center text-sm text-theme-secondary backdrop-blur-xs">
          <span className="font-body">{appCopy.projectInviteLead}</span>
          <a
            href="#contact"
            className="inline-flex items-center gap-1 font-semibold text-theme-accent transition-colors hover:text-theme-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/40 rounded-xs font-heading"
          >
            <span>{appCopy.projectInviteCta}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Apps;
