"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Columns3, Orbit, X } from "lucide-react";
import DissolveInput from "@/components/ui/DissolveInput";
import MagneticButton from "@/components/ui/MagneticButton";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionIntro from "@/components/ui/SectionIntro";
import SlidingTabs from "@/components/ui/SlidingTabs";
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

type CategoryFilter = "all" | "work" | "client" | "education";
type GalleryView = "orbit" | "accordion";

const Apps = ({ id, locale }: AppsProps) => {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");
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

  const categoryTabItems = useMemo(() => {
    const defs: Array<{ id: CategoryFilter; label: string; count: number }> = [
      { id: "all", label: appCopy.categories.all, count: categoryCounts.all },
      {
        id: "work",
        label: appCopy.categories.work,
        count: categoryCounts.work,
      },
      {
        id: "client",
        label: appCopy.categories.client,
        count: categoryCounts.client,
      },
      {
        id: "education",
        label: appCopy.categories.education,
        count: categoryCounts.education,
      },
    ];

    return defs.map(cat => {
      const isActive = selectedCategory === cat.id;
      return {
        id: cat.id,
        label: (
          <>
            <span>{cat.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full transition-colors duration-200 ${
                isActive
                  ? "bg-white/25 text-white"
                  : "bg-theme-border/60 text-theme-muted"
              }`}
            >
              {cat.count}
            </span>
          </>
        ),
      };
    });
  }, [appCopy.categories, categoryCounts, selectedCategory]);

  const viewTabItems = useMemo(
    () => [
      {
        id: "orbit" as GalleryView,
        label: (
          <>
            <Orbit className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{appCopy.views.orbit}</span>
          </>
        ),
      },
      {
        id: "accordion" as GalleryView,
        label: (
          <>
            <Columns3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{appCopy.views.accordion}</span>
          </>
        ),
      },
    ],
    [appCopy.views]
  );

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
          shimmerPhase="b"
        />

        {/* Filter, Search (with Dissolve Clear) & Gliding Gallery Mode Switcher */}
        <div className="mb-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SlidingTabs<CategoryFilter>
              items={categoryTabItems}
              value={selectedCategory}
              onChange={setSelectedCategory}
              ariaLabel="Filter projects by category"
            />

            <SlidingTabs<GalleryView>
              items={viewTabItems}
              value={viewMode}
              onChange={setViewMode}
              ariaLabel="Gallery layout"
            />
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
              <MagneticButton
                type="button"
                sheen
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedTech(null);
                  setSearchQuery("");
                }}
                className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-theme-primary text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer"
              >
                {appCopy.resetFilters}
              </MagneticButton>
            </div>
          )}
        </ScrollReveal>

        {/* Quiet, optional project availability note */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 rounded-xl border border-theme-border/70 bg-white/65 px-5 py-3.5 text-center text-sm text-theme-secondary backdrop-blur-xs">
          <span className="font-body">{appCopy.projectInviteLead}</span>
          <MagneticButton
            as="a"
            href="#contact"
            strength={0.25}
            maxOffset={6}
            className="group inline-flex items-center gap-1.5 rounded-full border border-theme-primary/25 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-theme-accent shadow-2xs transition-colors hover:border-theme-primary/50 hover:text-theme-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/40 font-heading"
          >
            <span>{appCopy.projectInviteCta}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

export default Apps;
