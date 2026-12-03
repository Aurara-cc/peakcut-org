import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { CloudAlternativesStrip } from "@/components/CloudAlternativesStrip";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "PeakCut vs OpenShorts vs SupoClip (2026 Open-Source Comparison)",
  description:
    "Detailed technical comparison of PeakCut, OpenShorts, and SupoClip—the top 3 open-source self-hosted AI video clippers on GitHub. Stack, licenses, live clipping & setup.",
  alternates: { canonical: "/peakcut-vs-openshorts-vs-supoclip" },
};

const MATRIX = [
  {
    feature: "GitHub Repository",
    peakcut: "haziqahmedqasmi/PeakCut",
    openshorts: "mutonby/openshorts",
    supoclip: "FujiwaraChoki/supoclip",
  },
  {
    feature: "Tech Stack",
    peakcut: "FastAPI + Vanilla HTML/JS + FFmpeg",
    openshorts: "FastAPI + React/Vite + FFmpeg + Docker",
    supoclip: "Next.js + FastAPI + Postgres + Redis + ARQ",
  },
  {
    feature: "License",
    peakcut: "Open-Source Self-Hosted",
    openshorts: "MIT (core app)",
    supoclip: "AGPL-3.0",
  },
  {
    feature: "Speech-to-Text Engine",
    peakcut: "sherpa-onnx (~480MB local CPU)",
    openshorts: "faster-whisper (local)",
    supoclip: "Local Whisper or AssemblyAI",
  },
  {
    feature: "LLM Providers (BYOK)",
    peakcut: "OpenAI, Gemini, Claude, Grok, OpenRouter, Ollama",
    openshorts: "Google Gemini focus",
    supoclip: "OpenAI, Claude, Gemini, OpenRouter, Ollama",
  },
  {
    feature: "Live Stream Clipping",
    peakcut: "Yes — Rolling buffer (Twitch/Kick/YT)",
    openshorts: "No (VOD / Upload only)",
    supoclip: "No (VOD + Agent trigger)",
  },
  {
    feature: "Killer Unique Feature",
    peakcut: "Live stream capture + zero-bloat CPU setup",
    openshorts: "Built-in React timeline editor + dubbing",
    supoclip: "Virality score + Pexels B-Roll + MCP Server",
  },
  {
    feature: "Setup Complexity",
    peakcut: "Low–Medium (Python + FFmpeg or Docker)",
    openshorts: "Medium (Docker Compose / Railway)",
    supoclip: "Higher (Multi-service Postgres + Redis stack)",
  },
];

export default function OpenSourceComparisonPage() {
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
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Open-Source AI Video Clipper Showdown
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          PeakCut vs OpenShorts vs SupoClip: Which GitHub AI Clipper Should You Self-Host?
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          All three projects let you replace paid Opus Clip subscriptions with your own hardware and
          BYOK API keys—but they are architected for very different workflows. Here is the exact
          engineering breakdown.
        </p>
      </header>

      <div className="mt-10 overflow-x-auto rounded-2xl border border-zinc-800 bg-[#0e1218]">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/80 text-xs uppercase tracking-wider text-zinc-400">
              <th className="px-4 py-3.5">Criteria</th>
              <th className="px-4 py-3.5 text-emerald-300">PeakCut</th>
              <th className="px-4 py-3.5 text-sky-300">OpenShorts</th>
              <th className="px-4 py-3.5 text-purple-300">SupoClip</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/80 text-xs">
            {MATRIX.map((r) => (
              <tr key={r.feature} className="hover:bg-zinc-900/40">
                <td className="px-4 py-3.5 font-semibold text-zinc-200">{r.feature}</td>
                <td className="px-4 py-3.5 text-zinc-300">{r.peakcut}</td>
                <td className="px-4 py-3.5 text-zinc-300">{r.openshorts}</td>
                <td className="px-4 py-3.5 text-zinc-300">{r.supoclip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Verdict Cards */}
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-emerald-400/35 bg-[#0e1218] p-6">
          <h2 className="text-lg font-bold text-white">Choose PeakCut if…</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>You stream on Twitch, Kick, or YouTube and want live rolling-buffer clips.</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>You want a lightweight Python + sherpa-onnx setup without Redis/workers.</span>
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3 text-xs font-semibold">
            <Link href="/#setup-generator" className="text-emerald-400 hover:underline">
              Generate PeakCut Config →
            </Link>
            <a
              href={SITE_CONFIG.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-zinc-400 hover:text-white"
            >
              GitHub <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#0e1218] p-6">
          <h2 className="text-lg font-bold text-white">Choose OpenShorts if…</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <span>You want an interactive React timeline editor to tweak cuts and subtitles.</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
              <span>You need MIT licensing, face tracking, and built-in translation/dubbing.</span>
            </li>
          </ul>
          <a
            href={SITE_CONFIG.openshortsRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-sky-400 hover:underline"
          >
            View mutonby/openshorts <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#0e1218] p-6">
          <h2 className="text-lg font-bold text-white">Choose SupoClip if…</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
              <span>You want Claude/Cursor AI agents to trigger clips via an MCP server.</span>
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
              <span>You want Virality scoring + automated Pexels B-roll insertion.</span>
            </li>
          </ul>
          <a
            href={SITE_CONFIG.supoclipRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-purple-400 hover:underline"
          >
            View FujiwaraChoki/supoclip <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Cloud Escape Hatch */}
      <section className="mt-16 border-t border-zinc-800 pt-12">
        <h2 className="text-2xl font-bold text-white">
          Don&apos;t Want to Maintain Docker, FFmpeg, or yt-dlp Cookies?
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          Every open-source clipper above requires local compute or VPS upkeep. If you prefer a
          30-second browser workflow, compare the top cloud clippers:
        </p>
        <div className="mt-8">
          <CloudAlternativesStrip placement="vs_openshorts_page" />
        </div>
      </section>
    </div>
  );
}
