import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 bg-[#07090d] text-zinc-400">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="text-base font-bold text-white">{SITE_CONFIG.name}</div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-zinc-400">
              {SITE_CONFIG.disclaimer}
            </p>
            <p className="mt-3 text-xs text-zinc-500">
              Affiliate disclosure: Some links to cloud SaaS alternatives (such as Klap, Opus Clip,
              Vizard.ai, or VPS hosts) are affiliate links. If you subscribe through them, we may
              earn a commission at no extra cost to you.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Tools & Guides
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/#setup-generator" className="hover:text-emerald-400 transition-colors">
                  1-Click Setup Generator
                </Link>
              </li>
              <li>
                <Link href="/#cost-calculator" className="hover:text-emerald-400 transition-colors">
                  BYOK Cost Calculator
                </Link>
              </li>
              <li>
                <Link href="/install/windows" className="hover:text-emerald-400 transition-colors">
                  Windows 10/11 Install Guide
                </Link>
              </li>
              <li>
                <Link href="/install/docker" className="hover:text-emerald-400 transition-colors">
                  Docker & VPS Deploy
                </Link>
              </li>
              <li>
                <Link href="/guides/ollama-local-llm" className="hover:text-emerald-400 transition-colors">
                  Ollama 100% Free Local LLM
                </Link>
              </li>
              <li>
                <Link href="/troubleshooting" className="hover:text-emerald-400 transition-colors">
                  FFmpeg & yt-dlp Fixes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Comparisons
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/peakcut-vs-openshorts-vs-supoclip"
                  className="hover:text-emerald-400 transition-colors"
                >
                  PeakCut vs OpenShorts vs SupoClip
                </Link>
              </li>
              <li>
                <Link
                  href="/peakcut-vs-opus-clip"
                  className="hover:text-emerald-400 transition-colors"
                >
                  PeakCut vs Opus Clip
                </Link>
              </li>
              <li>
                <Link
                  href="/peakcut-vs-klap"
                  className="hover:text-emerald-400 transition-colors"
                >
                  PeakCut vs Klap
                </Link>
              </li>
              <li>
                <Link
                  href="/cloud-alternatives"
                  className="hover:text-emerald-400 transition-colors"
                >
                  No-Setup Cloud Clippers
                </Link>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Official PeakCut GitHub ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <span>© {new Date().getFullYear()} {SITE_CONFIG.name}. Independent Open-Source Tooling Guide.</span>
          <span>Zero server tracking · Client-side config generators</span>
        </div>
      </div>
    </footer>
  );
}
