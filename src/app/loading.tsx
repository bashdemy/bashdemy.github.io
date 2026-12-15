export default function Loading() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-theme-background px-6"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="flex flex-col items-center gap-3.5">
        <div className="inline-flex min-h-[2.5rem] items-center font-mono text-2xl sm:text-3xl font-semibold tracking-tight">
          <span className="loader-typewriter shimmer-text-accent shimmer-phase-a">
            @bashdemy
          </span>
          <span
            aria-hidden="true"
            className="loader-caret ml-0.5 inline-block h-[1.1em] w-[2.5px] rounded-full bg-theme-primary align-middle"
          />
        </div>

        <div className="relative h-0.5 w-28 overflow-hidden rounded-full bg-theme-border/60">
          <span className="site-loader-bar absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-theme-primary to-transparent" />
        </div>
      </div>
    </div>
  );
}
