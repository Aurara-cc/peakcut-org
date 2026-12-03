"use client";

import { ExternalLink } from "lucide-react";

interface AffButtonProps {
  href: string;
  label: string;
  toolId: string;
  placement: string;
  variant?: "primary" | "amber" | "outline";
  className?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function AffButton({
  href,
  label,
  toolId,
  placement,
  variant = "primary",
  className = "",
}: AffButtonProps) {
  const handleClick = () => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "affiliate_click", {
        tool_id: toolId,
        placement,
        destination: href,
      });
    }
  };

  const styles =
    variant === "amber"
      ? "bg-amber-400 text-zinc-950 hover:bg-amber-300 shadow-lg shadow-amber-500/15"
      : variant === "outline"
        ? "border border-zinc-700 bg-zinc-900/80 text-zinc-100 hover:border-emerald-400/60 hover:text-emerald-300"
        : "bg-emerald-400 text-zinc-950 hover:bg-emerald-300 shadow-lg shadow-emerald-500/15";

  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${styles} ${className}`}
    >
      <span>{label}</span>
      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
    </a>
  );
}
