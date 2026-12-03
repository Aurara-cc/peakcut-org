import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  KeyRound,
  Layers,
  Radio,
  Scissors,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { AffButton } from "@/components/AffButton";
import { CloudAlternativesStrip } from "@/components/CloudAlternativesStrip";
import { CostCalculator } from "@/components/CostCalculator";
import { SetupGenerator } from "@/components/SetupGenerator";
import {
  COMPARISON_ROWS,
  HOME_FAQS,
  SITE_CONFIG,
} from "@/lib/site-config";

const FEATURES = [
  {
    icon: Radio,
    title: "Live Stream Rolling Buffer",
    desc: "Clip highlights from live Twitch, Kick, and YouTube broadcasts while the stream is still running—no waiting for VOD processing.",
  },
  {
    icon: KeyRound,
    title: "Bring Your Own Key (BYOK)",
    desc: "Connect OpenAI, Gemini, Claude, Grok, OpenRouter, or local Ollama models. Pay raw API pennies instead of recurring SaaS tiers.",
  },
  {
    icon: ShieldCheck,
    title: "Local sherpa-onnx Speech-to-Text",
    desc: "Transcribes audio directly on your own CPU (~480MB model downloaded on first start) so raw recordings never leave your hardware.",
  },
  {
    icon: Scissors,
    title: "Auto 9:16 Vertical & Karaoke Captions",
    desc: "FFmpeg crops horizontal streams to vertical 9:16 shorts, writes an opening hook, and burns word-by-word karaoke subtitles.",
  },
  {
    icon: Layers,
    title: "Multi-Platform Ingestion & Auto-Post",
    desc: "Paste YouTube, Twitch, or Kick links via yt-dlp or upload local MP4s, then queue finished vertical clips straight to social feeds.",
  },
  {
    icon: Cpu,
    title: "Zero GPU Requirement",
    desc: "Built on FastAPI + Python 3.10 + FFmpeg + Docker Compose (optional PostgreSQL & Caddy). Runs smoothly on standard laptops or $5 CPU VPS.",
  },
];

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "PeakCut Setup & BYOK Cost Calculator",
    url: SITE_CONFIG.url,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "Free browser-based setup generator, Docker Compose builder, and BYOK API cost calculator for the open-source PeakCut AI video clipper.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />

      {/* HERO + PRIMARY INTERACTIVE TOOL */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 studio-grid">
        <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-72 max-w-3xl rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
              <Terminal className="h-3.5 w-3.5" />
              <span>Unofficial Community Tooling for haziqahmedqasmi/PeakCut</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.12]">
              PeakCut AI Video Clipper:{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
                1-Click Setup Generator
              </span>{" "}
              &amp; Alternatives
            </h1>

            <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
              Generate copy-ready <strong className="text-zinc-200">PeakCut GitHub</strong> install
              commands, <code className="text-emerald-300">.env</code> BYOK keys, and{" "}
              <code className="text-emerald-300">docker-compose.yml</code> in seconds—or compare
              self-hosting costs against instant browser clippers like Klap &amp; Opus Clip.
            </p>
          </div>

          <div className="mt-10">
            <SetupGenerator />
          </div>
        </div>
      </section>

      {/* COST CALCULATOR */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <CostCalculator />
      </section>

      {/* WHAT IS PEAKCUT + 6 CORE FEATURES */}
      <section className="border-y border-zinc-800/80 bg-[#0b0e14]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              What is PeakCut?
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              An Open-Source, Self-Hosted AI Video Clipper Built for Streamers &amp; Creators
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              <strong className="text-zinc-200">PeakCut</strong> (open-sourced on GitHub as{" "}
              <code className="text-zinc-200">haziqahmedqasmi/PeakCut</code>) turns long-form
              YouTube videos, Twitch streams, and Kick broadcasts into vertical 9:16 TikToks, Reels,
              and YouTube Shorts. Instead of locking you into monthly SaaS credits, PeakCut runs a
              local FastAPI dashboard on <code className="text-zinc-200">127.0.0.1:8765</code> using{" "}
              <code className="text-zinc-200">yt-dlp</code>, local{" "}
              <code className="text-zinc-200">sherpa-onnx</code> transcription, FFmpeg, and your own
              LLM API key (BYOK).
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="rounded-2xl border border-zinc-800/90 bg-[#0e1218] p-5 hover:border-emerald-400/30 transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 border border-emerald-400/20 text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE: PEAKCUT VS OPENSHORTS VS SUPOCLIP VS CLOUD SAAS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              2026 Landscape Comparison
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              PeakCut vs OpenShorts vs SupoClip vs Cloud AI Clippers
            </h2>
          </div>
          <Link
            href="/peakcut-vs-openshorts-vs-supoclip"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
          >
            <span>Read Full 3-Way Open-Source Breakdown</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-zinc-800 bg-[#0e1218]">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/70 text-xs uppercase tracking-wider text-zinc-400">
                <th className="px-4 py-3.5">Tool</th>
                <th className="px-4 py-3.5">Pricing Model</th>
                <th className="px-4 py-3.5">Setup Effort</th>
                <th className="px-4 py-3.5">Live Stream Clipping</th>
                <th className="px-4 py-3.5">Captions &amp; Framing</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80 text-xs">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.tool} className="hover:bg-zinc-900/40 transition-colors">
                  <td className="px-4 py-4">
                    <div className="font-bold text-white text-sm">{row.tool}</div>
                    <span
                      className={`mt-1 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                        row.type === "Open-Source"
                          ? "bg-emerald-400/15 text-emerald-300"
                          : "bg-amber-400/15 text-amber-300"
                      }`}
                    >
                      {row.type}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-zinc-200">{row.cost}</td>
                  <td className="px-4 py-4 text-zinc-300">{row.setupDifficulty}</td>
                  <td className="px-4 py-4 text-zinc-300">{row.liveStreamClip}</td>
                  <td className="px-4 py-4 text-zinc-400 max-w-xs">{row.captionsAndCrop}</td>
                  <td className="px-4 py-4 text-right">
                    {row.isAffiliate ? (
                      <AffButton
                        href={row.link}
                        label="Try Cloud"
                        toolId={row.tool.toLowerCase().replace(/[^a-z]/g, "")}
                        placement="home_comparison_table"
                        variant="amber"
                        className="px-3 py-1.5 text-xs"
                      />
                    ) : (
                      <a
                        href={row.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-lg border border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-emerald-400/60 hover:text-emerald-300"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* NO-SETUP CLOUD ALTERNATIVES */}
      <section className="border-y border-zinc-800/80 bg-[#0b0e14]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              No Python · No FFmpeg · No yt-dlp Bans
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Best Hosted Alternatives When You Just Want Clips Fast
            </h2>
            <p className="mt-3 text-sm text-zinc-400 sm:text-base">
              Self-hosting PeakCut is unbeatable for developers and live streamers, but if you want
              instant browser rendering with zero maintenance, these three cloud clippers lead in
              2026:
            </p>
          </div>

          <div className="mt-10">
            <CloudAlternativesStrip placement="home_cloud_strip" />
          </div>
        </div>
      </section>

      {/* INTERNAL LINKS HUB + FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Deep-Dive Guides
            </span>
            <h2 className="text-2xl font-bold text-white">Explore PeakCut Resources</h2>
            <p className="text-sm text-zinc-400">
              Dedicated step-by-step guides covering Docker VPS hosting, FFmpeg troubleshooting, and
              head-to-head comparisons.
            </p>
            <div className="space-y-3 pt-2">
              {[
                {
                  href: "/peakcut-vs-openshorts-vs-supoclip",
                  title: "PeakCut vs OpenShorts vs SupoClip",
                  desc: "Compare the top 3 GitHub open-source AI video clippers side-by-side.",
                },
                {
                  href: "/peakcut-vs-opus-clip",
                  title: "PeakCut vs Opus Clip (2026)",
                  desc: "Should you pay $15–$29/mo or self-host BYOK with FFmpeg?",
                },
                {
                  href: "/peakcut-vs-klap",
                  title: "PeakCut vs Klap (2026)",
                  desc: "Open-source GitHub AI clipper vs 30-second cloud Shorts.",
                },
                {
                  href: "/install/windows",
                  title: "PeakCut Windows 10/11 Install Guide",
                  desc: "Avoid MAX_PATH sherpa-onnx crashes and configure FFmpeg PATH cleanly.",
                },
                {
                  href: "/install/docker",
                  title: "PeakCut Docker & VPS Deploy Guide",
                  desc: "Run PeakCut + PostgreSQL + Caddy HTTPS on a $5–$10/mo CPU server.",
                },
                {
                  href: "/guides/ollama-local-llm",
                  title: "PeakCut + Ollama 100% Free Local LLM",
                  desc: "Run completely offline AI clipping with Qwen 2.5 or Llama 3.1 ($0 API).",
                },
                {
                  href: "/troubleshooting",
                  title: "Fix FFmpeg, yt-dlp 403 & sherpa-onnx Errors",
                  desc: "Interactive diagnostic tool with copy-paste fixes for common crashes.",
                },
              ].map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="block rounded-xl border border-zinc-800 bg-[#0e1218] p-4 hover:border-emerald-400/40 transition-colors"
                >
                  <div className="flex items-center justify-between text-sm font-semibold text-white">
                    <span>{card.title}</span>
                    <ArrowRight className="h-4 w-4 text-emerald-400" />
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">{card.desc}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Frequently Asked Questions
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white">PeakCut FAQ</h2>
            <div className="mt-6 space-y-4">
              {HOME_FAQS.map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-zinc-800/90 bg-[#0e1218] p-5"
                >
                  <h3 className="text-sm font-bold text-white">{item.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
