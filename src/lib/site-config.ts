export const SITE_CONFIG = {
  name: "PeakCut.org",
  shortName: "PeakCut Guide",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://peakcut.org",
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
  githubRepo: "https://github.com/haziqahmedqasmi/PeakCut",
  openshortsRepo: "https://github.com/mutonby/openshorts",
  supoclipRepo: "https://github.com/FujiwaraChoki/supoclip",
  disclaimer:
    "Unofficial independent community guide, setup generator & comparison hub for the open-source PeakCut project (haziqahmedqasmi/PeakCut). Not affiliated with or endorsed by the PeakCut author.",
};

export interface AffiliateTool {
  id: "klap" | "opusclip" | "vizard";
  name: string;
  tagline: string;
  bestFor: string;
  startingPrice: string;
  monthlyBaseUsd: number;
  setupTime: string;
  url: string;
  badge: string;
  highlights: string[];
  ctaText: string;
}

export const AFFILIATE_TOOLS: AffiliateTool[] = [
  {
    id: "klap",
    name: "Klap",
    tagline: "Fastest 1-click YouTube to TikTok / Reels / Shorts AI clipper",
    bestFor: "Solo creators & TikTok/Reels channels",
    startingPrice: "$29/mo",
    monthlyBaseUsd: 29,
    setupTime: "30 seconds (browser)",
    url: process.env.NEXT_PUBLIC_AFF_KLAP || "https://klap.app/",
    badge: "Best Overall No-Setup",
    highlights: [
      "Paste any YouTube link — no yt-dlp blocks or IP bans",
      "Auto 9:16 face-tracking + dynamic karaoke captions",
      "Zero Python, FFmpeg, or local disk space required",
    ],
    ctaText: "Try Klap in Browser",
  },
  {
    id: "opusclip",
    name: "Opus Clip",
    tagline: "Industry-leading Virality Score + AI B-Roll & team workflow",
    bestFor: "Agencies, podcasts & high-volume YouTubers",
    startingPrice: "$15/mo",
    monthlyBaseUsd: 15,
    setupTime: "30 seconds (browser)",
    url: process.env.NEXT_PUBLIC_AFF_OPUSCLIP || "https://www.opus.pro/",
    badge: "Most Popular Alternative",
    highlights: [
      "AI Virality Score ranks hooks before you publish",
      "Built-in AI B-Roll, brand templates & auto-reframe",
      "Direct scheduler for YouTube Shorts, TikTok & IG",
    ],
    ctaText: "Start Free on Opus Clip",
  },
  {
    id: "vizard",
    name: "Vizard.ai",
    tagline: "Best web timeline editor + multi-language AI clipping",
    bestFor: "Podcasts, interviews & webinars",
    startingPrice: "$16/mo",
    monthlyBaseUsd: 16,
    setupTime: "1 minute (browser)",
    url: process.env.NEXT_PUBLIC_AFF_VIZARD || "https://vizard.ai/",
    badge: "Best for Podcasts",
    highlights: [
      "Full browser timeline editor to fine-tune every cut",
      "Accurate multi-speaker layout & 30+ subtitle languages",
      "No local CPU spikes or FFmpeg rendering waits",
    ],
    ctaText: "Try Vizard.ai Free",
  },
];

export const VPS_AFFILIATES = {
  railway: {
    name: "Railway",
    url: process.env.NEXT_PUBLIC_AFF_RAILWAY || "https://railway.com/",
    note: "Fastest Docker Compose deploy from GitHub",
  },
  hetzner: {
    name: "Hetzner Cloud",
    url: process.env.NEXT_PUBLIC_AFF_HETZNER || "https://www.hetzner.com/cloud",
    note: "Cheapest multi-core CPU VPS for FFmpeg (~$5-$10/mo)",
  },
};

export interface ComparisonRow {
  tool: string;
  type: "Open-Source" | "Cloud SaaS";
  cost: string;
  setupDifficulty: string;
  liveStreamClip: string;
  captionsAndCrop: string;
  bestFor: string;
  link: string;
  isAffiliate?: boolean;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    tool: "PeakCut",
    type: "Open-Source",
    cost: "Free + BYOK API (~$0.10/hr)",
    setupDifficulty: "Medium (Python 3.10 + FFmpeg)",
    liveStreamClip: "Yes (Twitch/Kick/YT rolling buffer)",
    captionsAndCrop: "sherpa-onnx local STT + 9:16 + karaoke",
    bestFor: "Streamers & devs who want zero monthly SaaS fees",
    link: SITE_CONFIG.githubRepo,
  },
  {
    tool: "OpenShorts",
    type: "Open-Source",
    cost: "Free + Gemini API (MIT)",
    setupDifficulty: "Medium (Docker / Railway)",
    liveStreamClip: "No (VOD / upload focus)",
    captionsAndCrop: "faster-whisper + face tracking + timeline editor",
    bestFor: "Creators who want a built-in web timeline editor",
    link: SITE_CONFIG.openshortsRepo,
  },
  {
    tool: "SupoClip",
    type: "Open-Source",
    cost: "Free + BYOK / Ollama (AGPL-3.0)",
    setupDifficulty: "Harder (Next.js + FastAPI + Redis + PG)",
    liveStreamClip: "No (VOD + MCP Agent triggers)",
    captionsAndCrop: "Whisper/AssemblyAI + Pexels B-roll + Virality score",
    bestFor: "Power users wanting Claude/Cursor MCP automation",
    link: SITE_CONFIG.supoclipRepo,
  },
  {
    tool: "Klap",
    type: "Cloud SaaS",
    cost: "From $29/mo",
    setupDifficulty: "Zero (30s in browser)",
    liveStreamClip: "VOD links (YouTube/uploads)",
    captionsAndCrop: "Auto face crop + viral dynamic captions",
    bestFor: "Creators who value time over terminal debugging",
    link: AFFILIATE_TOOLS[0].url,
    isAffiliate: true,
  },
  {
    tool: "Opus Clip",
    type: "Cloud SaaS",
    cost: "From $15/mo (free tier)",
    setupDifficulty: "Zero (30s in browser)",
    liveStreamClip: "VOD + Twitch/YT links",
    captionsAndCrop: "Virality score + AI B-roll + brand kits",
    bestFor: "High-volume Shorts channels & agencies",
    link: AFFILIATE_TOOLS[1].url,
    isAffiliate: true,
  },
  {
    tool: "Vizard.ai",
    type: "Cloud SaaS",
    cost: "From $16/mo (free tier)",
    setupDifficulty: "Zero (browser)",
    liveStreamClip: "VOD / webinar uploads",
    captionsAndCrop: "Multi-speaker layouts + 30+ languages",
    bestFor: "Podcasters & interview channels",
    link: AFFILIATE_TOOLS[2].url,
    isAffiliate: true,
  },
];

export const HOME_FAQS = [
  {
    q: "What is PeakCut on GitHub?",
    a: "PeakCut (haziqahmedqasmi/PeakCut) is a free, open-source, self-hosted AI video clipping tool built with FastAPI, yt-dlp, sherpa-onnx, and FFmpeg. It automatically finds high-retention moments in YouTube, Twitch, or Kick videos and live streams, crops them to 9:16 vertical format, adds word-by-word karaoke captions, and can queue posts to social platforms.",
  },
  {
    q: "Does PeakCut require a GPU or expensive server?",
    a: "No GPU is required. PeakCut uses sherpa-onnx (~480MB model downloaded on first launch) for fast local speech-to-text on CPU and delegates highlight detection to your chosen LLM API (OpenAI, Gemini, Claude, Grok, OpenRouter) or a local Ollama model. FFmpeg rendering runs on your CPU.",
  },
  {
    q: "How much does PeakCut cost to run with BYOK (Bring Your Own Key)?",
    a: "PeakCut itself is free open-source software. Using a budget LLM like Gemini Flash or GPT-4o-mini via your own API key typically costs around $0.05 to $0.25 per hour of long-form video transcript—dramatically cheaper than $15–$29/month SaaS plans if you already have a machine set up.",
  },
  {
    q: "Why do I get yt-dlp or FFmpeg errors when running PeakCut?",
    a: "The two most common issues are: (1) FFmpeg is not added to your system PATH after installation, or (2) hosting PeakCut on a datacenter VPS triggers YouTube bot-detection against yt-dlp. Run PeakCut locally on your home IP, pass browser cookies to yt-dlp, or switch to a no-setup cloud clipper like Klap or Opus Clip.",
  },
  {
    q: "How does PeakCut compare to OpenShorts and SupoClip?",
    a: "PeakCut stands out for its live-stream rolling buffer mode (clipping Twitch/Kick/YouTube streams while live) and lightweight FastAPI + sherpa-onnx setup. OpenShorts offers a built-in React timeline editor with Gemini + faster-whisper, while SupoClip adds Virality scoring, Pexels B-roll, and an MCP server for AI agents.",
  },
  {
    q: "Is there an online hosted version of PeakCut with no installation?",
    a: "PeakCut is strictly self-hosted via Python or Docker on GitHub. If you want an instant browser-based workflow with zero Python, FFmpeg, or API key setup, commercial alternatives like Klap, Opus Clip, and Vizard.ai handle downloading, GPU rendering, and captions automatically in the cloud.",
  },
];
