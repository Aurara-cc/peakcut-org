import { CheckCircle2, Sparkles } from "lucide-react";
import { AFFILIATE_TOOLS } from "@/lib/site-config";
import { AffButton } from "./AffButton";

export function CloudAlternativesStrip({ placement }: { placement: string }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {AFFILIATE_TOOLS.map((tool, idx) => (
        <div
          key={tool.id}
          className={`flex flex-col justify-between rounded-2xl border p-6 transition-all ${
            idx === 0
              ? "border-amber-400/45 bg-gradient-to-b from-amber-500/10 via-[#0e1218] to-[#0e1218]"
              : "border-zinc-800 bg-[#0e1218] hover:border-zinc-700"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  idx === 0
                    ? "bg-amber-400/20 text-amber-300"
                    : "bg-emerald-400/15 text-emerald-300"
                }`}
              >
                <Sparkles className="h-3 w-3" />
                {tool.badge}
              </span>
              <span className="font-mono text-xs font-semibold text-zinc-300">
                {tool.startingPrice}
              </span>
            </div>

            <h3 className="mt-4 text-xl font-bold text-white">{tool.name}</h3>
            <p className="mt-1.5 text-sm text-zinc-400">{tool.tagline}</p>

            <div className="mt-4 rounded-lg border border-zinc-800/80 bg-zinc-950/60 px-3 py-2 text-xs text-zinc-300">
              <span className="text-zinc-500">Best for: </span>
              <strong className="text-zinc-100">{tool.bestFor}</strong>
            </div>

            <ul className="mt-4 space-y-2.5 text-xs text-zinc-300">
              {tool.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-800/80">
            <AffButton
              href={tool.url}
              label={tool.ctaText}
              toolId={tool.id}
              placement={placement}
              variant={idx === 0 ? "amber" : "primary"}
              className="w-full"
            />
            <p className="mt-2 text-center text-[11px] text-zinc-500">
              Setup time: {tool.setupTime}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
