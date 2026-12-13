import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Khmer } from "next/font/google";
import type { ReactNode } from "react";
import { AppShell } from "@/components/AppShell.tsx";
import { currentLang } from "@/lib/i18n/server.ts";
import "./globals.css";

/** Self-hosted at build time, so both scripts render correctly even on a projector laptop without these fonts. */
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const khmer = Noto_Sans_Khmer({ subsets: ["khmer", "latin"], variable: "--font-khmer" });

export const metadata: Metadata = {
  title: "Tomnuk70 · product trust check",
  description: "Check whether a product is real, safe and where it came from, using CamDX ministry data.",
};
/** Colours the phone's browser bar. Keep it equal to --cream in globals.css. */
export const viewport: Viewport = { themeColor: "#f7e6c4" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = await currentLang();
  return (
    <html lang={lang} className={`${inter.variable} ${khmer.variable}`}>
      <body><AppShell lang={lang}>{children}</AppShell></body>
    </html>
  );
}
