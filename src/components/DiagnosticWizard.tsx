"use client";

import { useState } from "react";
import { AlertTriangle, Check, Copy, Wrench } from "lucide-react";
import { AFFILIATE_TOOLS } from "@/lib/site-config";
import { AffButton } from "./AffButton";

interface IssueItem {
  id: string;
  title: string;
  symptom: string;
  cause: string;
  fixCommands: string;
  extraTip: string;
}

const ISSUES: IssueItem[] = [
  {
    id: "ffmpeg",
    title: "FFmpeg not found / FileNotFoundError",
    symptom: "FileNotFoundError: [WinError 2] or 'ffmpeg' is not recognized as an internal command",
    cause:
      "PeakCut invokes FFmpeg directly from your system PATH for 9:16 cropping and caption burn-in. Even after installing FFmpeg, an already-open terminal will not see the updated PATH.",
    fixCommands: `# Windows (PowerShell - restart terminal after running!)
winget install Gyan.FFmpeg
ffmpeg -version

# macOS
brew install ffmpeg && which ffmpeg

# Ubuntu / Debian
sudo apt update && sudo apt install -y ffmpeg`,
    extraTip:
      "On Windows, always close and reopen PowerShell or VS Code completely after winget finishes.",
  },
  {
    id: "ytdlp",
    title: "yt-dlp HTTP 403 / Sign in to confirm you're not a bot",
    symptom: "ERROR: [youtube] Sign in to confirm you're not a bot / HTTP Error 403 Forbidden",
    cause:
      "YouTube aggressively blocks datacenter IPs (VPS/cloud hosts) and outdated yt-dlp versions.",
    fixCommands: `# 1. Upgrade yt-dlp to the latest nightly build inside your PeakCut venv
pip install -U yt-dlp

# 2. If running on a VPS, export cookies.txt from a residential browser
#    and pass --cookies cookies.txt (or run PeakCut locally on your home IP)`,
    extraTip:
      "If you don't want to maintain residential proxies and cookies.txt every week, browser-based clippers like Klap or Opus Clip handle YouTube ingestion natively.",
  },
  {
    id: "sherpa",
    title: "sherpa-onnx 480MB model download stuck or Windows path error",
    symptom: "First boot hangs downloading sherpa-onnx (~480MB) or fails on long Windows paths",
    cause:
      "PeakCut auto-downloads a ~480MB local ONNX speech model on first launch. On Windows, cloning into deeply nested user folders can also hit MAX_PATH limits in speech libraries.",
    fixCommands: `# 1. On Windows, always clone PeakCut into a short path like C:\\peakcut
git clone https://github.com/haziqahmedqasmi/PeakCut.git C:\\peakcut

# 2. Restart server to retry model download cleanly
python -m studio.server`,
    extraTip:
      "Wait 2–5 minutes on first launch depending on connection speed; subsequent runs load locally in seconds.",
  },
  {
    id: "python",
    title: "Python version mismatch / pip build failure",
    symptom: "SyntaxError or Requires-Python >= 3.10 when running pip install -r requirements.txt",
    cause:
      "PeakCut requires Python 3.10 or newer. Older system Python 3.8/3.9 installations fail on modern FastAPI/typing syntax.",
    fixCommands: `# Check active Python version
python3 --version

# Create a clean Python 3.11 virtual environment
python3.11 -m venv .venv
source .venv/bin/activate  # Windows: .venv\\Scripts\\activate
pip install --upgrade pip
pip install -r requirements.txt`,
    extraTip: "Use Python 3.11 or 3.12 for the highest pre-built wheel compatibility with onnxruntime.",
  },
  {
    id: "port",
    title: "Address already in use (Port 8765)",
    symptom: "OSError: [Errno 98] Address already in use on 127.0.0.1:8765",
    cause: "An older PeakCut server instance or another FastAPI service is already bound to port 8765.",
    fixCommands: `# Set PEAKCUT_PORT to an alternate port before starting
# Linux / macOS:
PEAKCUT_PORT=8766 python -m studio.server

# Windows PowerShell:
$env:PEAKCUT_PORT="8766"; python -m studio.server`,
    extraTip: "You can also set PEAKCUT_PORT=8766 permanently inside your .env file.",
  },
  {
    id: "ollama",
    title: "Ollama connection refused inside Docker",
    symptom: "ConnectionRefusedError: Cannot connect to http://127.0.0.1:11434",
    cause:
      "Inside a Docker container, 127.0.0.1 points to the container itself, not your host machine running Ollama.",
    fixCommands: `# In .env when PeakCut runs inside Docker and Ollama runs on your host:
OLLAMA_BASE_URL=http://host.docker.internal:11434

# On Linux Docker, add to docker-compose.yml under peakcut:
# extra_hosts:
#   - "host.docker.internal:host-gateway"`,
    extraTip: "Make sure Ollama is listening on 0.0.0.0 by setting OLLAMA_HOST=0.0.0.0 on the host.",
  },
];

export function DiagnosticWizard() {
  const [selectedId, setSelectedId] = useState<string>(ISSUES[0].id);
  const [copied, setCopied] = useState(false);
  const active = ISSUES.find((i) => i.id === selectedId) || ISSUES[0];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(active.fixCommands);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-[#0e1218] overflow-hidden">
      <div className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-900/70 px-5 py-3.5">
        <Wrench className="h-4 w-4 text-emerald-400" />
        <h2 className="text-sm font-semibold text-white">
          Interactive PeakCut Error Diagnostic Tool
        </h2>
      </div>

      <div className="grid lg:grid-cols-12">
        <div className="border-b border-zinc-800 lg:col-span-5 lg:border-b-0 lg:border-r p-4 space-y-2">
          <p className="px-2 pb-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Select Your Error Symptom
          </p>
          {ISSUES.map((issue) => (
            <button
              key={issue.id}
              type="button"
              onClick={() => setSelectedId(issue.id)}
              className={`w-full rounded-xl border p-3 text-left transition-all ${
                selectedId === issue.id
                  ? "border-emerald-400/60 bg-emerald-400/10"
                  : "border-zinc-800/80 bg-zinc-900/40 hover:border-zinc-700"
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <AlertTriangle
                  className={`h-3.5 w-3.5 shrink-0 ${
                    selectedId === issue.id ? "text-emerald-400" : "text-amber-400"
                  }`}
                />
                <span>{issue.title}</span>
              </div>
              <p className="mt-1 line-clamp-1 font-mono text-[11px] text-zinc-400">
                {issue.symptom}
              </p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-7 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                Root Cause
              </span>
              <h3 className="mt-1 text-lg font-bold text-white">{active.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">{active.cause}</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Verified Fix Commands
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-200 hover:text-emerald-300"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? "Copied" : "Copy Fix"}</span>
                </button>
              </div>
              <pre className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#07090d] p-4 font-mono text-xs leading-relaxed text-emerald-200">
                <code>{active.fixCommands}</code>
              </pre>
            </div>

            <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3 text-xs text-zinc-300">
              <strong className="text-white">Pro Tip:</strong> {active.extraTip}
            </div>
          </div>

          <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-zinc-200">
              <strong className="text-amber-300">Still stuck debugging dependencies?</strong> Skip
              local setup and clip your video in 30 seconds in the cloud.
            </div>
            <AffButton
              href={AFFILIATE_TOOLS[0].url}
              label="Try Klap Cloud"
              toolId="klap"
              placement="troubleshooting_escape"
              variant="amber"
              className="shrink-0 py-2 text-xs"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
