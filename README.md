# PeakCut.org — Unofficial PeakCut Setup Generator & AI Clipper Hub

Zero-compute Next.js (App Router) static site for **https://peakcut.org** featuring:

- **1-Click Setup & `.env` Generator** synced with `haziqahmedqasmi/PeakCut`
- **BYOK Cost vs Cloud SaaS Calculator**
- **Interactive Troubleshooting Wizard** (FFmpeg, `yt-dlp`, `sherpa-onnx`, Python 3.10, Docker/Ollama)
- **SEO Comparison & Guide Pages**:
  - `/`
  - `/peakcut-vs-openshorts-vs-supoclip`
  - `/peakcut-vs-opus-clip`
  - `/cloud-alternatives`
  - `/install/docker`
  - `/troubleshooting`

## Environment Variables (Vercel / Cloudflare Pages)

Copy `.env.example` or set these in Vercel **Settings -> Environment Variables**:

```env
NEXT_PUBLIC_SITE_URL=https://peakcut.org
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_AFF_KLAP=https://klap.app/?via=your_id
NEXT_PUBLIC_AFF_OPUSCLIP=https://www.opus.pro/?via=your_id
NEXT_PUBLIC_AFF_VIZARD=https://vizard.ai/?via=your_id
NEXT_PUBLIC_AFF_RAILWAY=https://railway.com/?referralCode=your_id
NEXT_PUBLIC_AFF_HETZNER=https://www.hetzner.com/cloud
```

## Local Development

```bash
npm install
npm run dev
```
