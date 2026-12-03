import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DiagnosticWizard } from "@/components/DiagnosticWizard";

export const metadata: Metadata = {
  title: "PeakCut Troubleshooting: Fix FFmpeg, yt-dlp 403 & sherpa-onnx Errors",
  description:
    "Interactive PeakCut error diagnostic wizard. Instant copy-paste fixes for FFmpeg PATH not found, yt-dlp bot detection, Python 3.10 issues, and Docker Ollama networking.",
  alternates: { canonical: "/troubleshooting" },
};

export default function TroubleshootingPage() {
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
          Setup &amp; Runtime Fixes
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          PeakCut Troubleshooting: Fix Common FFmpeg, yt-dlp &amp; Python Errors
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Click the error message you&apos;re hitting below to get verified copy-paste terminal
          commands for Windows, macOS, Linux, and Docker.
        </p>
      </header>

      <div className="mt-10">
        <DiagnosticWizard />
      </div>
    </div>
  );
}
