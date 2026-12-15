export default function Loading() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-theme-background px-6"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="organic-shimmer organic-phase-1 flex h-14 w-16 items-center justify-center rounded-xl border border-theme-primary/25 bg-[#fffdfc] shadow-sm">
          <span className="shimmer-text-accent shimmer-phase-a text-base font-bold tracking-[0.2em] font-heading">
            BD
          </span>
        </div>

        <div className="relative h-1 w-28 overflow-hidden rounded-full bg-theme-border/60">
          <span className="site-loader-bar absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-theme-primary to-transparent" />
        </div>
      </div>
    </div>
  );
}
