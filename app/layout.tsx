import type { Metadata, Viewport } from "next";
import { pageSeoMetadata } from '@/lib/seoMetadata'
import { Orbitron, Poppins, Roboto } from "next/font/google";

import SiteChrome from "@/app/components/layout/SiteChrome";

import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400"],
  preload: true,
  display: "swap",
  adjustFontFallback: true,
  fallback: ["system-ui", "sans-serif"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-logo",
  weight: ["700"],
  preload: true,
  display: "swap",
  adjustFontFallback: true,
  fallback: ["system-ui", "sans-serif"],
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-digital",
  weight: ["600", "700"],
  preload: true,
  display: "swap",
  fallback: ["monospace"],
});

const GTM_ID =
  process.env._NEXT_PUBLIC_GTM_ID ||
  process.env._NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID ||
  "GTM-WG58R78F";
const GOOGLE_ADS_ID =
  process.env._NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-18572658321";
const GA_MEASUREMENT_ID =
  process.env._NEXT_PUBLIC_GOOGLE_ANALYTICS_ID ||
  process.env._NEXT_PUBLIC_GA_MEASUREMENT_ID ||
  process.env._NEXT_PUBLIC_GA_STREAM_ID;
export const metadata: Metadata = pageSeoMetadata.siteRoot;

export const viewport: Viewport = {
  themeColor: "#052e1e",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} ${poppins.variable} ${orbitron.variable} bg-white text-gray-900 transition-colors duration-150`}
      >
        {/* Keep the body free of the dark class while dark mode is temporarily paused. */}
        <SiteChrome
          gtmId={GTM_ID}
          googleAdsId={GOOGLE_ADS_ID}
          gaMeasurementId={GA_MEASUREMENT_ID}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
