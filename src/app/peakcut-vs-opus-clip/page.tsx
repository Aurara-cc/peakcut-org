import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, X } from "lucide-react";
import { AffButton } from "@/components/AffButton";
import { CostCalculator } from "@/components/CostCalculator";
import { AFFILIATE_TOOLS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "PeakCut vs Opus Clip (2026): Free Self-Hosted BYOK vs Cloud AI",
  description:
    "Honest comparison of PeakCut (open-source GitHub AI clipper) vs Opus Clip. Compare cost per hour, setup friction, YouTube yt-dlp limits, captions & B-Roll quality.",
  alternates: { canonical: "/peakcut-vs-opus-clip" },
};

export default function PeakCutVsOpusClipPage() {
  const opus = AFFILIATE_TOOLS[1];
  const klap = AFFILIATE_TOOLS[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-emerald-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to PeakCut Hub</span>
      </Link>

      <header className="mt-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Open-Source Alternative Guide
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          PeakCut vs Opus Clip: Is Self-Hosting Worth Skipping $15–$29/mo?
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Many creators discover <strong className="text-zinc-200">PeakCut on GitHub</strong> while
          searching for a free open-source alternative to Opus Clip. Here is the unfiltered trade-off
          between owning your stack vs paying for cloud speed.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-400/35 bg-[#0e1218] p-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Self-Hosted Open Source
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">PeakCut (BYOK)</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Free software. You supply your computer (or VPS) + OpenAI / Gemini / Claude / Ollama key.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-zinc-200">
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>~$0.06–$0.30/hr API cost — no monthly credit caps or watermarks</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>Live stream rolling buffer for Twitch, Kick &amp; YouTube Live</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>100% local privacy with sherpa-onnx CPU transcription</span>
            </li>
            <li className="flex items-start gap-2 text-zinc-400">
              <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>Requires Python 3.10+, FFmpeg PATH setup &amp; occasional yt-dlp fixes</span>
            </li>
            <li className="flex items-start gap-2 text-zinc-400">
              <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>No built-in stock AI B-Roll library or team cloud workspace</span>
            </li>
          </ul>
          <div className="mt-6">
            <Link
              href="/#setup-generator"
              className="inline-flex w-full items-center justify-center rounded-lg border border-emerald-400/50 bg-emerald-400/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-400 hover:text-zinc-950 transition-colors"
            >
              Generate PeakCut Setup Script
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-400/40 bg-gradient-to-b from-amber-500/10 via-[#0e1218] to-[#0e1218] p-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-300">
            Zero-Setup Cloud SaaS
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">Opus Clip (or Klap)</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Browser-based cloud GPU rendering. Paste a link and export polished viral clips in minutes.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-zinc-200">
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>30-second start — zero terminal, Docker, Python, or FFmpeg install</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>Virality Score, AI B-Roll, brand templates &amp; multi-speaker face tracking</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>Never deal with YouTube bot-checks or VPS bandwidth limits</span>
            </li>
            <li className="flex items-start gap-2 text-zinc-400">
              <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>Monthly subscription ($15–$29/mo) &amp; credit limits on heavy channels</span>
            </li>
          </ul>
          <div className="mt-6 flex gap-2.5">
            <AffButton
              href={opus.url}
              label="Try Opus Clip Free"
              toolId="opusclip"
              placement="peakcut_vs_opus_card"
              variant="amber"
              className="flex-1"
            />
            <AffButton
              href={klap.url}
              label="Compare Klap"
              toolId="klap"
              placement="peakcut_vs_opus_card"
              variant="outline"
              className="flex-1"
            />
          </div>
        </div>
      </div>

      <div className="mt-12">
        <CostCalculator />
      </div>
    </div>
  );
}
