import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldAlert, Zap } from "lucide-react";
import { CloudAlternativesStrip } from "@/components/CloudAlternativesStrip";

export const metadata: Metadata = {
  title: "Best No-Setup Cloud Alternatives to PeakCut (Klap vs Opus Clip vs Vizard)",
  description:
    "Looking for PeakCut online with no Python, FFmpeg, or Docker install? Compare the top 3 browser-based AI video clippers: Klap, Opus Clip, and Vizard.ai.",
  alternates: { canonical: "/cloud-alternatives" },
};

export default function CloudAlternativesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-emerald-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to PeakCut Setup Generator</span>
      </Link>

      <header className="mt-6 max-w-3xl">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
          <Zap className="h-3.5 w-3.5" />
          <span>PeakCut Online / Browser Alternatives</span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Want PeakCut Results Without Installing Python, FFmpeg, or Docker?
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Because PeakCut is strictly a self-hosted GitHub repo, there is no official hosted web
          app. If you hit FFmpeg PATH issues, YouTube <code className="text-zinc-200">yt-dlp</code>{" "}
          403 blocks, or simply want to export 9:16 shorts in 30 seconds, these three hosted cloud
          clippers deliver the fastest workflow.
        </p>
      </header>

      <div className="mt-10">
        <CloudAlternativesStrip placement="cloud_alternatives_page" />
      </div>

      <div className="mt-12 rounded-2xl border border-zinc-800 bg-[#0e1218] p-6">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div>
            <h2 className="text-base font-bold text-white">
              Why Hosting PeakCut Yourself Often Costs More Than Expected
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              While PeakCut&apos;s code is free, running <code className="text-zinc-200">yt-dlp</code>{" "}
              from cloud server IPs frequently triggers YouTube bot challenges requiring paid
              residential proxies, plus CPU hours for FFmpeg re-encoding and 480MB+ speech models.
              For creators publishing 3–15 shorts per week, a managed cloud clipper typically saves
              hours of maintenance every month.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
              <Link href="/#cost-calculator" className="text-emerald-400 hover:underline">
                Run the Exact ROI Calculator →
              </Link>
              <Link href="/install/docker" className="text-zinc-300 hover:text-white">
                Still prefer self-hosting on Docker? →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
