import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Cpu, Lock, Zap } from "lucide-react";
import { AffButton } from "@/components/AffButton";
import { AFFILIATE_TOOLS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "PeakCut + Ollama Guide (2026): Run 100% Free Local AI Video Clipping",
  description:
    "How to connect PeakCut to Ollama for 100% free, private, offline AI video clipping with zero OpenAI or Gemini API costs. Includes Docker host.docker.internal config and best models.",
  alternates: { canonical: "/guides/ollama-local-llm" },
};

export default function OllamaLocalLlmPage() {
  const klap = AFFILIATE_TOOLS[0];
  const vizard = AFFILIATE_TOOLS[2];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-emerald-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to PeakCut Hub</span>
      </Link>

      <header className="mt-6 max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Zero-API-Cost Local Stack
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          PeakCut + Ollama: 100% Free Local AI Video Clipping Without API Keys
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Because PeakCut already runs <code className="text-zinc-200">sherpa-onnx</code> speech-to-text
          and <code className="text-zinc-200">FFmpeg</code> locally on your machine, pairing it with{" "}
          <strong className="text-white">Ollama</strong> removes the last cloud dependency—giving
          you a completely free, private AI video clipper with zero recurring token bills.
        </p>
      </header>

      {/* Benefits Strip */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-800 bg-[#0e1218] p-4">
          <Lock className="h-4 w-4 text-emerald-400" />
          <h2 className="mt-2 text-sm font-bold text-white">100% Private Transcripts</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Client footage, unreleased podcasts, and internal calls never leave your local network.
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-[#0e1218] p-4">
          <Cpu className="h-4 w-4 text-emerald-400" />
          <h2 className="mt-2 text-sm font-bold text-white">No API Key Billing</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Zero OpenAI, Anthropic, or Gemini spend—process 100+ hours of VODs for $0/month.
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-[#0e1218] p-4">
          <Zap className="h-4 w-4 text-amber-300" />
          <h2 className="mt-2 text-sm font-bold text-white">Honest Trade-Off</h2>
          <p className="mt-1 text-xs text-zinc-400">
            Needs 16GB+ RAM (or 8GB+ GPU VRAM) for fast long-transcript JSON highlight detection.
          </p>
        </div>
      </div>

      {/* Step-by-step Config */}
      <section className="mt-8 space-y-6">
        <div className="rounded-2xl border border-zinc-800 bg-[#0e1218] p-6 space-y-3">
          <h2 className="text-lg font-bold text-white">1. Pull a Strong JSON-Capable Model in Ollama</h2>
          <p className="text-xs leading-relaxed text-zinc-400">
            PeakCut asks the LLM to scan timestamped transcripts and return structured highlight
            ranges. Models with strong instruction following and long context windows perform far
            better than tiny 3B models:
          </p>
          <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#07090d] p-4 font-mono text-xs text-emerald-200">
            <code>{`# Recommended if you have 16GB+ unified RAM / 12GB VRAM:
ollama pull qwen2.5:14b

# Lighter fallback for 8GB VRAM / 16GB CPU-only machines:
ollama pull llama3.1:8b

# Verify Ollama is listening on port 11434:
ollama list`}</code>
          </pre>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#0e1218] p-6 space-y-3">
          <h2 className="text-lg font-bold text-white">2. Configure PeakCut&apos;s Official .env for Ollama</h2>
          <p className="text-xs leading-relaxed text-zinc-400">
            Add the official PeakCut provider variables to your <code className="text-zinc-200">.env</code>{" "}
            file (or select <strong>Ollama (100% Free Local)</strong> inside our{" "}
            <Link href="/#setup-generator" className="text-emerald-400 hover:underline">
              1-Click Setup Generator
            </Link>
            ):
          </p>
          <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#07090d] p-4 font-mono text-xs text-emerald-200">
            <code>{`PEAKCUT_AI_PROVIDER=ollama
PEAKCUT_AI_MODELS=qwen2.5:14b
PEAKCUT_PORT=8765`}</code>
          </pre>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#0e1218] p-6 space-y-3">
          <h2 className="text-lg font-bold text-white">3. Running PeakCut in Docker with Host Ollama?</h2>
          <p className="text-xs leading-relaxed text-zinc-400">
            Inside a Docker container, <code className="text-zinc-200">localhost:11434</code> points
            to the container itself—not your host machine. Make sure Ollama listens on all
            interfaces and map <code className="text-zinc-200">host.docker.internal</code> in{" "}
            <code className="text-zinc-200">docker-compose.yml</code>:
          </p>
          <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#07090d] p-4 font-mono text-xs text-emerald-200">
            <code>{`# On your host machine before starting Ollama:
export OLLAMA_HOST=0.0.0.0

# In PeakCut docker-compose.yml (under services.app):
extra_hosts:
  - "host.docker.internal:host-gateway"

# Test reachability from inside the PeakCut container:
docker compose exec app curl -s http://host.docker.internal:11434/api/tags`}</code>
          </pre>
        </div>
      </section>

      {/* Reality check + Cloud alternative */}
      <section className="mt-10 rounded-2xl border border-amber-400/35 bg-gradient-to-r from-amber-500/10 via-[#0e1218] to-[#0e1218] p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
            Hardware Reality Check
          </span>
          <h2 className="mt-1 text-lg font-bold text-white">
            Laptop Fan Spinning on 2-Hour Podcasts?
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
            Local 14B models + CPU FFmpeg rendering can take 10–25 minutes per long video on older
            laptops. If you want faster turnaround, either switch{" "}
            <code className="text-zinc-100">PEAKCUT_AI_PROVIDER=gemini</code> (~$0.05/hr) or offload
            everything to cloud GPUs with Klap or Vizard.ai.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <AffButton
            href={klap.url}
            label="Try Klap Cloud"
            toolId="klap"
            placement="ollama_guide_bridge"
            variant="amber"
          />
          <AffButton
            href={vizard.url}
            label="Try Vizard for Podcasts"
            toolId="vizard"
            placement="ollama_guide_bridge"
            variant="outline"
          />
        </div>
      </section>
    </div>
  );
}
