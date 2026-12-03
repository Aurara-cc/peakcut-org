import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, X } from "lucide-react";
import { AffButton } from "@/components/AffButton";
import { CostCalculator } from "@/components/CostCalculator";
import { AFFILIATE_TOOLS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "PeakCut vs Klap (2026): Open-Source GitHub Clipper vs Cloud AI Shorts",
  description:
    "Detailed 2026 comparison of PeakCut (free self-hosted GitHub AI clipper) vs Klap ($29/mo cloud SaaS). Compare setup time, YouTube yt-dlp reliability, 9:16 face-tracking, captions, and monthly cost.",
  alternates: { canonical: "/peakcut-vs-klap" },
};

const VS_KLAP_FAQS = [
  {
    q: "Is PeakCut a free open-source alternative to Klap?",
    a: "Yes. PeakCut (haziqahmedqasmi/PeakCut) is an open-source, self-hosted FastAPI + FFmpeg + sherpa-onnx clipper that turns long YouTube, Twitch, or Kick videos into vertical 9:16 clips using your own LLM API key or local Ollama model.",
  },
  {
    q: "Why do many creators switch from self-hosted PeakCut to Klap?",
    a: "Self-hosting PeakCut requires installing Python 3.10+, configuring FFmpeg in PATH, and occasionally fixing YouTube yt-dlp 403/bot checks. Klap runs entirely in the browser with cloud GPUs, automatic face tracking, and polished dynamic captions in about 30 seconds.",
  },
  {
    q: "Which is cheaper: PeakCut BYOK or Klap?",
    a: "On pure API fees, PeakCut with Gemini Flash or GPT-4o-mini costs roughly $0.05–$0.25 per hour of video transcript, while Klap starts at $29/mo. However, if you value zero setup time or don't want to run FFmpeg on your local CPU, Klap often pays for itself in saved hours.",
  },
];

export default function PeakCutVsKlapPage() {
  const klap = AFFILIATE_TOOLS[0];
  const opus = AFFILIATE_TOOLS[1];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: VS_KLAP_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-emerald-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to PeakCut Hub</span>
      </Link>

      <header className="mt-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          2026 Head-to-Head Comparison
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          PeakCut vs Klap: Free Self-Hosted AI Clipper vs 1-Click Cloud Shorts
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Searching for a <strong className="text-zinc-200">free open-source Klap alternative</strong>{" "}
          often leads straight to <strong className="text-zinc-200">PeakCut on GitHub</strong>.
          Both tools turn long-form videos into vertical 9:16 TikToks, Reels, and YouTube Shorts
          with karaoke captions—but they optimize for completely different workflows.
        </p>
      </header>

      {/* Side-by-side Cards */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-400/35 bg-[#0e1218] p-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Self-Hosted · Open Source
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">PeakCut (GitHub BYOK)</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Run FastAPI, <code className="text-zinc-200">sherpa-onnx</code> CPU transcription, and
            FFmpeg on your own machine or VPS.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-zinc-200">
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>Zero subscription — pay only ~$0.06–$0.25/hr in API tokens (or $0 with Ollama)</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>Unique live-stream rolling buffer for Twitch, Kick &amp; YouTube Live</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>No export caps, no watermarks, full control over raw media files</span>
            </li>
            <li className="flex items-start gap-2 text-zinc-400">
              <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>15–30 min setup (Python 3.10+, FFmpeg PATH, Windows short-path rules)</span>
            </li>
            <li className="flex items-start gap-2 text-zinc-400">
              <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>YouTube yt-dlp rate limits on cloud VPS IPs require cookie maintenance</span>
            </li>
          </ul>
          <div className="mt-6 flex gap-2.5">
            <Link
              href="/#setup-generator"
              className="inline-flex flex-1 items-center justify-center rounded-lg border border-emerald-400/50 bg-emerald-400/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-400 hover:text-zinc-950 transition-colors"
            >
              Setup Generator
            </Link>
            <Link
              href="/install/windows"
              className="inline-flex items-center justify-center rounded-lg border border-zinc-700 px-3.5 py-2.5 text-sm font-medium text-zinc-300 hover:border-zinc-500 hover:text-white transition-colors"
            >
              Windows Guide
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-400/45 bg-gradient-to-b from-amber-500/15 via-[#0e1218] to-[#0e1218] p-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-300">
            Zero-Setup Cloud SaaS · Best Speed
          </div>
          <h2 className="mt-1 text-2xl font-bold text-white">Klap ($29/mo)</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Paste any YouTube URL in your browser. Cloud GPUs handle reframing, face tracking,
            viral hook scoring, and animated captions automatically.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-zinc-200">
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>Live in 30 seconds — zero Python, FFmpeg, Docker, or local disk bloat</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>Superior dynamic face-tracking &amp; creator-grade karaoke caption presets</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>Never breaks on YouTube yt-dlp 403 errors or home CPU bottlenecks</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>Built-in web editor to tweak crop framing, caption colors &amp; timing</span>
            </li>
            <li className="flex items-start gap-2 text-zinc-400">
              <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>Paid subscription ($29/mo) and no live-stream rolling buffer mode</span>
            </li>
          </ul>
          <div className="mt-6 flex gap-2.5">
            <AffButton
              href={klap.url}
              label="Try Klap in Browser"
              toolId="klap"
              placement="peakcut_vs_klap_card"
              variant="amber"
              className="flex-1"
            />
            <AffButton
              href={opus.url}
              label="Compare Opus Clip"
              toolId="opusclip"
              placement="peakcut_vs_klap_card"
              variant="outline"
              className="flex-1"
            />
          </div>
        </div>
      </div>

      {/* Quick Decision Matrix */}
      <section className="mt-10 rounded-2xl border border-zinc-800 bg-[#0e1218] p-6">
        <h2 className="text-lg font-bold text-white">Which One Should You Pick?</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-xs">
            <thead className="border-b border-zinc-800 text-zinc-400 uppercase">
              <tr>
                <th className="py-2.5 pr-4">Scenario</th>
                <th className="py-2.5 px-4">Best Choice</th>
                <th className="py-2.5 pl-4">Why</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70 text-zinc-300">
              <tr>
                <td className="py-3 pr-4 font-medium text-white">Twitch / Kick live streamer</td>
                <td className="py-3 px-4 text-emerald-300 font-semibold">PeakCut</td>
                <td className="py-3 pl-4">Rolling live-stream buffer catches clips while you are still live.</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-white">Solo TikTok / Reels / Shorts channel</td>
                <td className="py-3 px-4 text-amber-300 font-semibold">Klap</td>
                <td className="py-3 pl-4">Paste link → polished 9:16 clips in minutes with zero debugging.</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-white">Developer / homelab with Ollama</td>
                <td className="py-3 px-4 text-emerald-300 font-semibold">PeakCut + Ollama</td>
                <td className="py-3 pl-4">100% local, zero recurring fees, complete media privacy.</td>
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-white">Non-technical editor / agency</td>
                <td className="py-3 px-4 text-amber-300 font-semibold">Klap or Opus Clip</td>
                <td className="py-3 pl-4">Cloud GPU rendering + browser editor beats terminal maintenance.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ROI Calculator */}
      <div className="mt-12">
        <CostCalculator />
      </div>

      {/* FAQ */}
      <section className="mt-12 space-y-3">
        <h2 className="text-xl font-bold text-white">PeakCut vs Klap FAQ</h2>
        {VS_KLAP_FAQS.map((faq) => (
          <div key={faq.q} className="rounded-xl border border-zinc-800 bg-[#0e1218] p-5">
            <h3 className="text-sm font-semibold text-white">{faq.q}</h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">{faq.a}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
