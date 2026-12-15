import { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  tone?: "accent" | "primary" | "muted" | "success" | "info";
  variant?: "soft" | "solid";
  className?: string;
}

function Tag({
  children,
  tone = "accent",
  variant = "soft",
  className = "",
}: TagProps) {
  const softToneClasses = {
    accent:
      "bg-theme-accent/12 text-theme-accent border border-theme-accent/20",
    primary: "bg-theme-primary text-white border border-theme-primary",
    muted:
      "bg-theme-background-alt text-theme-secondary border border-theme-border/80",
    success: "bg-green-700 text-white border border-green-700",
    info: "bg-blue-600 text-white border border-blue-600",
  };

  const solidToneClasses = {
    accent:
      "bg-white/70 text-theme-primary border border-theme-border/90 hover:border-theme-primary/45",
    primary: "bg-theme-primary text-white border border-theme-primary",
    muted:
      "bg-theme-background text-theme-secondary border border-theme-border/80",
    success: "bg-white text-green-800 border border-green-700/60",
    info: "bg-white text-blue-700 border border-blue-600/60",
  };

  const base =
    "inline-flex items-center justify-center px-2.5 py-0.5 rounded text-xs font-medium font-heading transition-colors duration-200";
  const toneClass =
    variant === "solid" ? solidToneClasses[tone] : softToneClasses[tone];

  const classes = [base, toneClass, className].filter(Boolean).join(" ");

  return <span className={classes}>{children}</span>;
}

export default Tag;
