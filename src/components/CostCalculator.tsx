"use client";

import { useMemo, useState } from "react";
import { Calculator, Clock, DollarSign, TrendingDown } from "lucide-react";
import { AFFILIATE_TOOLS } from "@/lib/site-config";
import { AffButton } from "./AffButton";

const MODEL_COST_PER_VIDEO_HOUR: Record<string, { label: string; usdPerHour: number }> = {
  gemini: { label: "Gemini 2.5 Flash (Cheapest)", usdPerHour: 0.06 },
  openai: { label: "OpenAI GPT-4o-mini", usdPerHour: 0.09 },
  claude: { label: "Claude Sonnet (Best Hook Quality)", usdPerHour: 0.32 },
  ollama: { label: "Ollama Local Model ($0 API)", usdPerHour: 0 },
};

export function CostCalculator() {
  const [hoursPerMonth, setHoursPerMonth] = useState(12);
  const [modelKey, setModelKey] = useState("gemini");
  const [hourlyRate, setHourlyRate] = useState(30);

  const metrics = useMemo(() => {
    const unitCost = MODEL_COST_PER_VIDEO_HOUR[modelKey].usdPerHour;
    const peakCutApiCost = +(hoursPerMonth * unitCost).toFixed(2);
    // Realistic avg time spent installing/updating FFmpeg, yt-dlp, cookies (~1.5h/mo amortized)
    const maintenanceHours = 1.5;
    const effectiveSelfHostCost = +(peakCutApiCost + maintenanceHours * hourlyRate).toFixed(0);

    // Commercial SaaS estimates based on ~60 mins per hour of source footage
    const klapMonthly = hoursPerMonth <= 10 ? 29 : 79;
    const opusMonthly = hoursPerMonth <= 5 ? 15 : hoursPerMonth <= 15 ? 29 : 59;
    const vizardMonthly = hoursPerMonth <= 10 ? 16 : 32;

    const pureCashSavings = Math.max(0, +(opusMonthly - peakCutApiCost).toFixed(2));
    const recommendCloud = effectiveSelfHostCost > opusMonthly && hoursPerMonth <= 20;

    return {
      peakCutApiCost,
      effectiveSelfHostCost,
      klapMonthly,
      opusMonthly,
      vizardMonthly,
      pureCashSavings,
      recommendCloud,
    };
  }, [hoursPerMonth, modelKey, hourlyRate]);

  return (
    <div
      id="cost-calculator"
      className="rounded-2xl border border-zinc-800 bg-[#0e1218] p-6 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-400">
            <Calculator className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-white">
              PeakCut BYOK Cost vs Cloud SaaS Calculator
            </h2>
            <p className="text-xs text-zinc-400">
              Compare raw API spend vs time-adjusted ROI against Opus Clip, Klap &amp; Vizard
            </p>
          </div>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            metrics.recommendCloud
              ? "bg-amber-400/15 border border-amber-400/40 text-amber-300"
              : "bg-emerald-400/15 border border-emerald-400/40 text-emerald-300"
          }`}
        >
          {metrics.recommendCloud
            ? "Verdict: Cloud SaaS saves more time-value"
            : "Verdict: Self-Hosting PeakCut maximizes savings"}
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <div className="space-y-5 lg:col-span-5">
          <div>
            <div className="flex justify-between text-xs font-medium text-zinc-300">
              <span>Long-form Video Processed / Month</span>
              <span className="font-mono text-emerald-400">{hoursPerMonth} hours</span>
            </div>
            <input
              type="range"
              min={2}
              max={80}
              step={2}
              value={hoursPerMonth}
              onChange={(e) => setHoursPerMonth(Number(e.target.value))}
              className="mt-2 w-full accent-emerald-400"
            />
            <div className="mt-1 flex justify-between text-[11px] text-zinc-500">
              <span>2h (Casual)</span>
              <span>20h (Weekly Podcaster)</span>
              <span>80h (Streamer)</span>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              BYOK AI Highlight Model
            </label>
            <select
              value={modelKey}
              onChange={(e) => setModelKey(e.target.value)}
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-emerald-400"
            >
              {Object.entries(MODEL_COST_PER_VIDEO_HOUR).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label} (~${v.usdPerHour.toFixed(2)}/hr)
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs font-medium text-zinc-300">
              <span>Your Time Value (for setup &amp; yt-dlp upkeep)</span>
              <span className="font-mono text-amber-300">${hourlyRate}/hr</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="mt-2 w-full accent-amber-400"
            />
            <p className="mt-1 text-[11px] text-zinc-500">
              Set to $0 if you enjoy tinkering with Python, Docker &amp; FFmpeg.
            </p>
          </div>
        </div>

        {/* Results */}
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          <div className="rounded-xl border border-emerald-400/30 bg-emerald-950/20 p-4">
            <div className="flex items-center justify-between text-xs text-emerald-300">
              <span className="font-semibold">PeakCut (Self-Hosted BYOK)</span>
              <TrendingDown className="h-4 w-4" />
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="text-3xl font-bold text-white">${metrics.peakCutApiCost}</span>
              <span className="text-xs text-zinc-400">/mo raw API</span>
            </div>
            <p className="mt-2 text-xs text-zinc-400">
              Time-adjusted cost (~1.5h/mo upkeep):{" "}
              <strong className="text-zinc-200">${metrics.effectiveSelfHostCost}/mo</strong>
            </p>
            <p className="mt-2 text-[11px] text-emerald-300/90">
              Saves ~${metrics.pureCashSavings}/mo in pure subscription cash vs Opus Clip.
            </p>
          </div>

          <div className="rounded-xl border border-amber-400/30 bg-amber-950/15 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-amber-300">
                <span className="font-semibold">No-Setup Cloud Clippers</span>
                <Clock className="h-4 w-4" />
              </div>
              <div className="mt-2 space-y-1.5 text-xs">
                <div className="flex justify-between text-zinc-200">
                  <span>Opus Clip (Est. plan)</span>
                  <span className="font-mono font-semibold text-white">
                    ${metrics.opusMonthly}/mo
                  </span>
                </div>
                <div className="flex justify-between text-zinc-200">
                  <span>Vizard.ai (Est. plan)</span>
                  <span className="font-mono font-semibold text-white">
                    ${metrics.vizardMonthly}/mo
                  </span>
                </div>
                <div className="flex justify-between text-zinc-200">
                  <span>Klap (Est. plan)</span>
                  <span className="font-mono font-semibold text-white">
                    ${metrics.klapMonthly}/mo
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <AffButton
                href={AFFILIATE_TOOLS[0].url}
                label="Try Klap"
                toolId="klap"
                placement="cost_calculator"
                variant="amber"
                className="flex-1 py-2 text-xs"
              />
              <AffButton
                href={AFFILIATE_TOOLS[1].url}
                label="Opus Clip"
                toolId="opusclip"
                placement="cost_calculator"
                variant="outline"
                className="flex-1 py-2 text-xs"
              />
            </div>
          </div>

          <div className="sm:col-span-2 flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3.5 py-2.5 text-xs text-zinc-400">
            <DollarSign className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>
              <strong className="text-zinc-200">Rule of thumb:</strong> Clipping{" "}
              <strong>20+ hrs/mo</strong> of Twitch/Kick VODs? Self-host PeakCut. Clipping{" "}
              <strong>2–15 hrs/mo</strong> for YouTube Shorts/TikTok? Cloud SaaS pays for itself
              in saved setup time.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
