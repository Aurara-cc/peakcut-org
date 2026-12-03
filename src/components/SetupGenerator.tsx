"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Download, Terminal, Sparkles, Server, Cpu } from "lucide-react";
import { AFFILIATE_TOOLS } from "@/lib/site-config";
import { AffButton } from "./AffButton";

type OsTarget = "windows" | "macos" | "linux" | "docker";
type LlmProvider = "gemini" | "openai" | "anthropic" | "grok" | "groq" | "openrouter" | "ollama";
type OutputTab = "install" | "env" | "admin";

const PROVIDER_META: Record<
  LlmProvider,
  { label: string; defaultModel: string; placeholder: string }
> = {
  gemini: {
    label: "Google Gemini (Best Value)",
    defaultModel: "gemini-2.5-flash",
    placeholder: "AIzaSy-your-gemini-key",
  },
  openai: {
    label: "OpenAI",
    defaultModel: "gpt-4o-mini",
    placeholder: "sk-proj-your-openai-key",
  },
  anthropic: {
    label: "Anthropic Claude",
    defaultModel: "claude-sonnet-4-20250514",
    placeholder: "sk-ant-your-claude-key",
  },
  grok: {
    label: "xAI Grok",
    defaultModel: "grok-3-mini",
    placeholder: "xai-your-grok-key",
  },
  groq: {
    label: "Groq (Ultra-Fast)",
    defaultModel: "llama-3.3-70b-versatile",
    placeholder: "gsk_your-groq-key",
  },
  openrouter: {
    label: "OpenRouter",
    defaultModel: "google/gemini-2.5-flash",
    placeholder: "sk-or-v1-your-openrouter-key",
  },
  ollama: {
    label: "Ollama (100% Local Free)",
    defaultModel: "qwen2.5:14b",
    placeholder: "leave_blank_for_local_ollama",
  },
};

export function SetupGenerator() {
  const [os, setOs] = useState<OsTarget>("windows");
  const [provider, setProvider] = useState<LlmProvider>("gemini");
  const [enableAccounts, setEnableAccounts] = useState(false);
  const [enableOwnHttps, setEnableOwnHttps] = useState(true);
  const [domain, setDomain] = useState("clip.yourdomain.com");
  const [port, setPort] = useState("8765");
  const [activeTab, setActiveTab] = useState<OutputTab>("install");
  const [copied, setCopied] = useState(false);

  const installScript = useMemo(() => {
    const p = PROVIDER_META[provider];
    if (os === "docker") {
      return `# 1. Clone official PeakCut repo (ships with official docker-compose.yml & .env.example)
git clone https://github.com/haziqahmedqasmi/PeakCut.git ~/peakcut
cd ~/peakcut

# 2. Initialize .env from the official template, then paste the config from the ".env Config" tab
cp .env.example .env

# 3. Build and start PeakCut + PostgreSQL${enableOwnHttps ? " + built-in Caddy HTTPS" : ""}
docker compose up -d --build

# 4. Watch logs (first boot downloads ~480MB sherpa-onnx English speech model)
docker compose logs -f app

# 5. Open PeakCut Studio:
#    ${enableOwnHttps ? `https://${domain}` : `http://your-server-ip:${port}`}`;
    }

    const cloneDir = os === "windows" ? "C:\\peakcut" : "~/peakcut";
    const prereqBlock =
      os === "windows"
        ? `# 1. Install FFmpeg (Windows PowerShell — restart terminal after install!)
winget install Gyan.FFmpeg
python --version   # Must be Python 3.10+
ffmpeg -version

# 2. Clone into a SHORT path (C:\\peakcut avoids Windows path-length errors with speech libs)
git clone https://github.com/haziqahmedqasmi/PeakCut.git ${cloneDir}
cd ${cloneDir}`
        : os === "macos"
          ? `# 1. Install FFmpeg & Python 3.10+ via Homebrew
brew install ffmpeg python@3.11
ffmpeg -version

# 2. Clone official PeakCut repo
git clone https://github.com/haziqahmedqasmi/PeakCut.git ${cloneDir}
cd ${cloneDir}`
          : `# 1. Install FFmpeg & Python 3.10+ on Ubuntu/Debian
sudo apt update && sudo apt install -y ffmpeg python3 python3-venv python3-pip git

# 2. Clone official PeakCut repo
git clone https://github.com/haziqahmedqasmi/PeakCut.git ${cloneDir}
cd ${cloneDir}`;

    const venvBlock =
      os === "windows"
        ? `python -m venv .venv
.venv\\Scripts\\activate`
        : `python3 -m venv .venv
source .venv/bin/activate`;

    const portLine =
      port !== "8765"
        ? os === "windows"
          ? `$env:PEAKCUT_PORT="${port}"\n`
          : `export PEAKCUT_PORT=${port}\n`
        : "";

    const ollamaNote =
      provider === "ollama"
        ? `\n# Pull your local Ollama model before starting PeakCut\nollama pull ${p.defaultModel}\n`
        : "";

    return `${prereqBlock}

# 3. Create virtual environment & install dependencies (FastAPI, yt-dlp, sherpa-onnx)
${venvBlock}
pip install -r requirements.txt

# 4. Optional: Copy .env.example -> .env (or configure your API key in Web UI -> Settings > AI)
${os === "windows" ? "copy .env.example .env" : "cp .env.example .env"}
${ollamaNote}
# 5. Launch PeakCut Studio (first run downloads ~480MB local speech model automatically)
${portLine}python -m studio.server

# 6. Open dashboard in browser: http://127.0.0.1:${port}`;
  }, [os, provider, enableOwnHttps, domain, port]);

  const envFile = useMemo(() => {
    const p = PROVIDER_META[provider];
    const dockerLines =
      os === "docker"
        ? `
# Docker / Production Server Settings
PEAKCUT_DOMAIN=${domain}
POSTGRES_PASSWORD=replace_with_strong_password
PEAKCUT_ACCOUNTS=${enableAccounts ? "1" : "0"}${
            enableOwnHttps ? "\nCOMPOSE_PROFILES=own-https" : ""
          }`
        : enableAccounts
          ? `\n# Multi-user Authentication\nPEAKCUT_ACCOUNTS=1`
          : "";

    return `# Official PeakCut .env Configuration (haziqahmedqasmi/PeakCut)
# Copy .env.example -> .env and set the values below
# Tip: For local installs, you can also enter your AI key in Dashboard -> Settings > AI

PEAKCUT_AI_PROVIDER=${provider}
PEAKCUT_AI_MODELS=${p.defaultModel}
${provider === "ollama" ? "# Ollama runs locally; no cloud API key needed" : `PEAKCUT_AI_KEY=${p.placeholder}`}

# Server & Storage
PEAKCUT_PORT=${port}
PEAKCUT_DATA=./data${dockerLines}`;
  }, [os, provider, domain, enableAccounts, enableOwnHttps, port]);

  const adminCommands = useMemo(() => {
    return `# Official PeakCut Post-Deploy & Admin Commands
# (Needed when PEAKCUT_ACCOUNTS=1 on Docker/VPS multi-user deployments)

# 1. Sign up first at ${os === "docker" && enableOwnHttps ? `https://${domain}` : `http://127.0.0.1:${port}`}

# 2. Grant admin privileges to your account:
${
  os === "docker"
    ? "docker compose exec app python -m studio.admin grant you@example.com"
    : "python -m studio.admin grant you@example.com"
}

# 3. Access the Admin Dashboard:
#    ${os === "docker" && enableOwnHttps ? `https://${domain}/admin` : `http://127.0.0.1:${port}/admin`}

# 4. Update PeakCut & yt-dlp later:
git pull
${os === "docker" ? "docker compose up -d --build" : "pip install -U -r requirements.txt yt-dlp"}`;
  }, [os, domain, enableOwnHttps, port]);

  const activeContent =
    activeTab === "install"
      ? installScript
      : activeTab === "env"
        ? envFile
        : adminCommands;

  const activeFilename =
    activeTab === "install"
      ? os === "windows"
        ? "install-peakcut.ps1"
        : "install-peakcut.sh"
      : activeTab === "env"
        ? ".env"
        : "peakcut-admin.sh";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([activeContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = activeFilename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      id="setup-generator"
      className="rounded-2xl border border-zinc-800 bg-[#0e1218] shadow-2xl shadow-black/50 overflow-hidden"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/70 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-emerald-400" />
          <span className="text-sm font-semibold text-white">
            PeakCut 1-Click Setup &amp; .env Generator
          </span>
          <span className="rounded-full bg-emerald-400/10 border border-emerald-400/30 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
            Verified vs Official Repo
          </span>
        </div>
        <span className="text-xs text-zinc-400">
          Synced with <code className="text-zinc-200">haziqahmedqasmi/PeakCut</code>
        </span>
      </div>

      {/* Controls */}
      <div className="grid gap-6 p-5 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          {/* OS Picker */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              1. Target Environment
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: "windows", label: "Windows (winget)" },
                  { id: "macos", label: "macOS (Homebrew)" },
                  { id: "linux", label: "Ubuntu / Linux" },
                  { id: "docker", label: "Docker Compose" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setOs(item.id);
                    if (item.id === "docker") setEnableAccounts(true);
                  }}
                  className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-all ${
                    os === item.id
                      ? "border-emerald-400/70 bg-emerald-400/10 text-emerald-300"
                      : "border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-700"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* LLM Provider */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              2. BYOK AI Provider (PEAKCUT_AI_PROVIDER)
            </label>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value as LlmProvider)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-emerald-400"
            >
              {Object.entries(PROVIDER_META).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.label} — {meta.defaultModel}
                </option>
              ))}
            </select>
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              3. Server &amp; Auth Options
            </label>
            <label className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-xs text-zinc-200 cursor-pointer">
              <span>Enable Multi-User Login (PEAKCUT_ACCOUNTS=1)</span>
              <input
                type="checkbox"
                checked={enableAccounts}
                onChange={(e) => setEnableAccounts(e.target.checked)}
                className="h-4 w-4 accent-emerald-400"
              />
            </label>
            {os === "docker" ? (
              <>
                <label className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-xs text-zinc-200 cursor-pointer">
                  <span>Built-in Caddy Auto-HTTPS (own-https)</span>
                  <input
                    type="checkbox"
                    checked={enableOwnHttps}
                    onChange={(e) => setEnableOwnHttps(e.target.checked)}
                    className="h-4 w-4 accent-emerald-400"
                  />
                </label>
                <div className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-xs text-zinc-200">
                  <span className="shrink-0">PEAKCUT_DOMAIN</span>
                  <input
                    type="text"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value.replace(/^https?:\/\//, ""))}
                    className="w-44 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-right font-mono text-xs text-emerald-300 outline-none focus:border-emerald-400"
                  />
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-2 text-xs text-zinc-200">
                <span>PEAKCUT_PORT</span>
                <input
                  type="text"
                  value={port}
                  onChange={(e) => setPort(e.target.value.replace(/[^0-9]/g, "") || "8765")}
                  className="w-20 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 text-right font-mono text-xs text-emerald-300 outline-none focus:border-emerald-400"
                />
              </div>
            )}
          </div>

          {/* Quick Hardware Fact */}
          <div className="flex items-start gap-2.5 rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-3 text-xs text-zinc-400">
            <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <p>
              <strong className="text-zinc-200">No GPU needed:</strong>{" "}
              <code className="text-zinc-300">sherpa-onnx</code> runs speech-to-text locally on
              CPU (~480MB auto-download on first boot) and FFmpeg renders 9:16 shorts locally.
            </p>
          </div>
        </div>

        {/* Code Output Panel */}
        <div className="flex flex-col lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-2.5">
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: "install", label: "Install Commands" },
                  { id: "env", label: ".env Config" },
                  { id: "admin", label: "Admin & Update" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-zinc-800 text-emerald-300"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-emerald-400/60 hover:text-emerald-300 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-zinc-500 transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>

          <pre className="mt-3 flex-1 overflow-x-auto rounded-xl border border-zinc-800 bg-[#07090d] p-4 font-mono text-xs leading-relaxed text-emerald-200/95">
            <code>{activeContent}</code>
          </pre>

          {/* Pain-Point Conversion Bridge */}
          <div className="mt-4 rounded-xl border border-amber-400/30 bg-gradient-to-r from-amber-500/10 via-zinc-900/90 to-emerald-500/10 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Skip Python 3.10, FFmpeg PATH &amp; yt-dlp Errors?</span>
                </div>
                <p className="text-xs text-zinc-300">
                  Paste any YouTube link and export 9:16 captioned shorts in{" "}
                  <strong className="text-white">30 seconds</strong> directly in your browser.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <AffButton
                  href={AFFILIATE_TOOLS[0].url}
                  label="Try Klap"
                  toolId="klap"
                  placement="hero_generator_bridge"
                  variant="amber"
                  className="px-3.5 py-2 text-xs"
                />
                <AffButton
                  href={AFFILIATE_TOOLS[1].url}
                  label="Opus Clip Free"
                  toolId="opusclip"
                  placement="hero_generator_bridge"
                  variant="outline"
                  className="px-3.5 py-2 text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800/80 bg-zinc-950/60 px-5 py-2.5 text-[11px] text-zinc-400">
        <div className="flex items-center gap-1.5">
          <Server className="h-3.5 w-3.5 text-zinc-500" />
          <span>Runs locally at 127.0.0.1:{port} · Zero watermark · Official docker-compose.yml ready</span>
        </div>
        <a
          href="https://github.com/haziqahmedqasmi/PeakCut"
          target="_blank"
          rel="noopener noreferrer"
          className="text-emerald-400 hover:underline"
        >
          View Official GitHub Repo ↗
        </a>
      </div>
    </div>
  );
}
