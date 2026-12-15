"use client";

import Link from "next/link";
import { ArrowLeft, Compass, Mail } from "lucide-react";
import CursorSpotlight from "@/components/CursorSpotlight";
import PetalBackground from "@/components/PetalBackground";
import Card from "@/components/ui/Card";
import MagneticButton from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <PetalBackground />
      <CursorSpotlight />

      <main className="section-padding relative z-10 flex min-h-screen items-center justify-center">
        <Card className="organic-shimmer organic-shimmer-subtle organic-phase-1 w-full max-w-xl border-theme-border/80 bg-[#fffdfc]/90 p-8 text-center shadow-lg sm:p-10">
          <div className="mx-auto mb-5 inline-flex h-12 min-w-14 items-center justify-center rounded-xl border border-theme-primary/25 bg-white/85 px-3.5 text-sm font-bold tracking-[0.2em] text-theme-accent shadow-xs font-heading">
            BD
          </div>

          <p className="font-heading text-7xl font-bold tracking-tight sm:text-8xl shimmer-text shimmer-phase-a">
            404
          </p>

          <h1 className="mt-3 font-heading text-2xl font-bold text-theme-primary sm:text-3xl">
            This page wandered off.
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-theme-secondary font-body sm:text-base">
            Either the link is old or Sushi walked across the keyboard. The rest
            of the portfolio is still right here.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <MagneticButton
              as={Link}
              href="/"
              sheen
              className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-theme-primary px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:opacity-95 sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/50"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Back home</span>
            </MagneticButton>

            <MagneticButton
              as={Link}
              href="/#apps"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-theme-border bg-white/90 px-4 py-3 text-sm font-semibold text-theme-primary transition hover:border-theme-primary/50 hover:bg-theme-accent/10 sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/50"
            >
              <Compass
                className="h-4 w-4 text-theme-accent"
                aria-hidden="true"
              />
              <span>Projects</span>
            </MagneticButton>

            <MagneticButton
              as={Link}
              href="/#contact"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-theme-border bg-white/90 px-4 py-3 text-sm font-semibold text-theme-primary transition hover:border-theme-primary/50 hover:bg-theme-accent/10 sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/50"
            >
              <Mail className="h-4 w-4 text-theme-accent" aria-hidden="true" />
              <span>Contact</span>
            </MagneticButton>
          </div>
        </Card>
      </main>
    </div>
  );
}
