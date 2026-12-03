import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, AlertTriangle, Terminal, CheckCircle2 } from "lucide-react";
import { AffButton } from "@/components/AffButton";
import { SetupGenerator } from "@/components/SetupGenerator";
import { AFFILIATE_TOOLS } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "PeakCut Windows 10/11 Install Guide: Fix FFmpeg PATH & sherpa-onnx Errors",
  description:
    "Step-by-step Windows 10/11 PowerShell installation guide for PeakCut GitHub AI video clipper. Avoid MAX_PATH sherpa-onnx crashes, configure FFmpeg PATH, and launch on 127.0.0.1:8765.",
  alternates: { canonical: "/install/windows" },
};

export default function WindowsInstallPage() {
  const klap = AFFILIATE_TOOLS[0];
  const opus = AFFILIATE_TOOLS[1];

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
          Windows 10 / 11 Step-by-Step Guide
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          How to Install PeakCut on Windows (Without FFmpeg or sherpa-onnx Crashes)
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Windows is the #1 platform where first-time PeakCut users hit setup errors—almost always
          caused by spaces in folder paths (<code className="text-zinc-200">C:\Users\Your Name\...</code>)
          or a missing <code className="text-zinc-200">FFmpeg</code> system PATH entry. Follow this
          clean 5-minute PowerShell checklist to avoid both.
        </p>
      </header>

      {/* Critical Windows Gotcha Callout */}
      <div className="mt-8 rounded-2xl border border-amber-400/35 bg-amber-950/15 p-5 flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
        <div className="space-y-1">
          <h2 className="text-sm font-bold text-amber-200">
            Rule #1 on Windows: Clone into a short path like C:\peakcut
          </h2>
          <p className="text-xs leading-relaxed text-zinc-300">
            Do <strong>not</strong> clone PeakCut into OneDrive, Desktop, or a username folder with
            spaces or non-ASCII characters. The native{" "}
            <code className="text-amber-200">sherpa-onnx</code> C++ speech-to-text runtime and
            Windows 260-character path limits frequently break model loading unless both the repo
            and <code className="text-amber-200">PEAKCUT_DATA</code> live under a short path such as{" "}
            <code className="text-amber-200">C:\peakcut</code>.
          </p>
        </div>
      </div>

      {/* 4-Step PowerShell Guide */}
      <section className="mt-8 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-zinc-800 bg-[#0e1218] p-6 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span>Step 1: Install Python 3.11+, Git &amp; FFmpeg via winget</span>
          </div>
          <p className="text-xs text-zinc-400">
            Open Windows Terminal (PowerShell) and install the three required system dependencies.
            Close and reopen PowerShell afterward so Windows refreshes your PATH.
          </p>
          <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#07090d] p-4 font-mono text-xs text-emerald-200">
            <code>{`winget install -e --id Python.Python.3.11
winget install -e --id Git.Git
winget install -e --id Gyan.FFmpeg

# Close & reopen PowerShell, then verify:
python --version
ffmpeg -version`}</code>
          </pre>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-[#0e1218] p-6 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>Step 2: Clone to C:\peakcut, Create .venv &amp; Launch</span>
          </div>
          <p className="text-xs text-zinc-400">
            Create a clean virtual environment, install dependencies, and start the FastAPI web UI
            on <code className="text-zinc-200">http://127.0.0.1:8765</code>.
          </p>
          <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#07090d] p-4 font-mono text-xs text-emerald-200">
            <code>{`git clone https://github.com/haziqahmedqasmi/PeakCut.git C:\\peakcut
cd C:\\peakcut
python -m venv .venv
.venv\\Scripts\\Activate.ps1
pip install -r requirements.txt

# Launch PeakCut Studio (first run downloads ~480MB sherpa-onnx model):
python -m studio.server`}</code>
          </pre>
        </div>
      </section>

      {/* Interactive Setup Generator */}
      <div className="mt-10">
        <SetupGenerator />
      </div>

      {/* Common Windows Errors + Cloud Escape Hatch */}
      <section className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-zinc-800 bg-[#0e1218] p-6 space-y-4">
          <h2 className="text-lg font-bold text-white">Top 3 Windows Troubleshooting Fixes</h2>
          <div className="space-y-3 text-xs text-zinc-300">
            <div className="rounded-xl border border-zinc-800 bg-[#07090d] p-4">
              <div className="font-semibold text-white">1. &quot;Activate.ps1 cannot be loaded because running scripts is disabled&quot;</div>
              <p className="mt-1 text-zinc-400">
                Run once in PowerShell:{" "}
                <code className="text-emerald-300">Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</code>{" "}
                — or launch directly with <code className="text-emerald-300">.venv\Scripts\python.exe -m studio.server</code>.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-[#07090d] p-4">
              <div className="font-semibold text-white">2. &quot;ffmpeg is not recognized&quot; after winget install</div>
              <p className="mt-1 text-zinc-400">
                Restart your terminal window completely. If it still fails, check{" "}
                <code className="text-emerald-300">where.exe ffmpeg</code> or reboot once so Windows
                applies the updated system PATH.
              </p>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-[#07090d] p-4">
              <div className="font-semibold text-white">3. Slow first startup or sherpa-onnx download stall</div>
              <p className="mt-1 text-zinc-400">
                PeakCut downloads a ~480MB local speech-to-text model on first launch. Leave the
                terminal open until you see <code className="text-emerald-300">Uvicorn running on http://127.0.0.1:8765</code>.
                More fixes in our{" "}
                <Link href="/troubleshooting" className="text-emerald-400 hover:underline">
                  Diagnostic Wizard
                </Link>.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-amber-400/35 bg-gradient-to-b from-amber-500/10 to-[#0e1218] p-6 flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              Skip Windows Terminal Setup
            </span>
            <h2 className="mt-2 text-lg font-bold text-white">
              Need Clips Today Without Debugging Python &amp; FFmpeg?
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-300">
              If your Windows machine has a slower CPU or you just want vertical 9:16 clips from a
              YouTube link in 30 seconds, cloud clippers run GPU rendering in the browser with zero
              installation.
            </p>
          </div>
          <div className="mt-5 flex flex-col gap-2.5">
            <AffButton
              href={klap.url}
              label="Try Klap in Browser (30s Start)"
              toolId="klap"
              placement="windows_guide_bridge"
              variant="amber"
            />
            <AffButton
              href={opus.url}
              label="Start Free on Opus Clip"
              toolId="opusclip"
              placement="windows_guide_bridge"
              variant="outline"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
