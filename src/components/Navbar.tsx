import Link from "next/link";
import { Scissors, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#090b0f]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400/15 border border-emerald-400/30 text-emerald-400 group-hover:bg-emerald-400 group-hover:text-zinc-950 transition-colors">
            <Scissors className="h-4 w-4" />
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-white">
              {SITE_CONFIG.name}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-zinc-400">
              Unofficial PeakCut Tools
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-zinc-300 md:flex">
          <Link href="/#setup-generator" className="hover:text-white transition-colors">
            Setup Generator
          </Link>
          <Link href="/#cost-calculator" className="hover:text-white transition-colors">
            Cost Calculator
          </Link>
          <Link
            href="/peakcut-vs-openshorts-vs-supoclip"
            className="hover:text-white transition-colors"
          >
            vs OpenShorts
          </Link>
          <Link href="/install/docker" className="hover:text-white transition-colors">
            Docker Guide
          </Link>
          <Link href="/troubleshooting" className="hover:text-white transition-colors">
            Fixes
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/cloud-alternatives"
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400/15 border border-amber-400/40 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-400 hover:text-zinc-950 transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>No-Setup Cloud</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
