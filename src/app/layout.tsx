import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "PeakCut GitHub Setup, Config Generator & Cloud Alternatives",
    template: "%s | PeakCut.org",
  },
  description:
    "Free PeakCut 1-click setup generator, Docker & FFmpeg install guide, and BYOK API cost calculator. Compare PeakCut vs OpenShorts, SupoClip, Opus Clip & Klap.",
  keywords: [
    "peakcut",
    "peakcut github",
    "peakcut ai video clipper",
    "peakcut install",
    "peakcut docker",
    "peakcut vs openshorts",
    "peakcut vs opus clip",
    "open source ai video clipper",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    title: "PeakCut GitHub Setup, Config Generator & Cloud Alternatives",
    description:
      "Generate copy-ready PeakCut install scripts, .env configs, Docker Compose files & compare BYOK costs vs Klap, Opus Clip and Vizard.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PeakCut.org — 1-Click Setup Generator & Alternatives",
    description:
      "Self-hosted PeakCut setup generator, BYOK cost calculator, and no-setup cloud AI clipper comparisons.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen font-sans antialiased bg-[#090b0f] text-zinc-100 selection:bg-emerald-400/30 selection:text-emerald-200">
        {SITE_CONFIG.gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${SITE_CONFIG.gaId}');`}
            </Script>
          </>
        ) : null}
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
