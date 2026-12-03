import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Server } from "lucide-react";
import { AffButton } from "@/components/AffButton";
import { SetupGenerator } from "@/components/SetupGenerator";
import { VPS_AFFILIATES } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "PeakCut Docker Compose & VPS Self-Hosting Guide (2026)",
  description:
    "Step-by-step guide to deploy PeakCut AI video clipper with Docker Compose, PostgreSQL, and Caddy HTTPS on a budget CPU VPS (Hetzner / Railway).",
  alternates: { canonical: "/install/docker" },
};

export default function DockerInstallPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-emerald-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to PeakCut Hub</span>
      </Link>

      <header className="mt-6 max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Self-Hosted Deployment Guide
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          How to Deploy PeakCut with Docker Compose &amp; Caddy HTTPS
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          PeakCut bundles a Docker Compose stack combining the FastAPI studio app, PostgreSQL, and
          an optional Caddy reverse proxy for automatic TLS certificates. Because{" "}
          <code className="text-zinc-200">sherpa-onnx</code> and FFmpeg run on CPU, you do{" "}
          <strong className="text-white">not</strong> need an expensive GPU server.
        </p>
      </header>

      {/* Recommended VPS Hardware */}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-zinc-800 bg-[#0e1218] p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Server className="h-4 w-4 text-emerald-400" />
            <span>Recommended Minimum Specs</span>
          </div>
          <ul className="mt-3 space-y-2 text-xs text-zinc-300">
            <li>• <strong>CPU:</strong> 4 vCPUs (speeds up FFmpeg 9:16 burn-in significantly)</li>
            <li>• <strong>RAM:</strong> 4 GB minimum (8 GB recommended for long 2h+ streams)</li>
            <li>• <strong>Disk:</strong> 40 GB+ NVMe SSD (stores temporary VODs &amp; 480MB STT model)</li>
            <li>• <strong>GPU:</strong> None required (CPU-only works out of the box)</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-emerald-400/30 bg-emerald-950/15 p-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Budget CPU Hosting Options
            </span>
            <p className="mt-2 text-xs leading-relaxed text-zinc-300">
              Need an always-on server for live stream rolling-buffer clipping? Deploy via Railway
              for zero-ops Docker or Hetzner Cloud for the lowest cost per vCPU.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <AffButton
              href={VPS_AFFILIATES.hetzner.url}
              label="Hetzner Cloud (~$5-$10/mo)"
              toolId="hetzner"
              placement="docker_guide_vps"
              variant="primary"
              className="text-xs py-2"
            />
            <AffButton
              href={VPS_AFFILIATES.railway.url}
              label="Deploy on Railway"
              toolId="railway"
              placement="docker_guide_vps"
              variant="outline"
              className="text-xs py-2"
            />
          </div>
        </div>
      </div>

      <div className="mt-10">
        <SetupGenerator />
      </div>

      <div className="mt-10 rounded-2xl border border-zinc-800 bg-[#0e1218] p-6 space-y-3">
        <h2 className="text-lg font-bold text-white">Enabling Built-In Caddy Auto-HTTPS &amp; Admin Access</h2>
        <p className="text-xs text-zinc-400">
          PeakCut&apos;s official <code>docker-compose.yml</code> already includes PostgreSQL and
          Caddy. Point an A-record for your domain to your VPS IP, enable the{" "}
          <code>own-https</code> profile in <code>.env</code>, and grant yourself admin access:
        </p>
        <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#07090d] p-4 font-mono text-xs text-emerald-200">
          <code>{`# In ~/peakcut/.env
PEAKCUT_DOMAIN=clip.yourdomain.com
POSTGRES_PASSWORD=your_strong_password
PEAKCUT_ACCOUNTS=1
COMPOSE_PROFILES=own-https

# Start stack, sign up at https://clip.yourdomain.com, then grant admin:
docker compose up -d --build
docker compose exec app python -m studio.admin grant you@example.com`}</code>
        </pre>
      </div>
    </div>
  );
}
