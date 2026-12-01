// Self-hosted fonts (offline): woff2 subsets of the official Google Fonts files
// (github.com/google/fonts, ofl/fraunces and ofl/inter), licences in app/fonts/*-OFL.txt.
// Fraunces: SOFT/WONK pinned to 0, opsz 9–144 and wght 400–600 kept. Inter: wght 400–600.
// Subset: Latin, Latin Extended-A (Czech, German), punctuation, arrows.
import localFont from "next/font/local";

export const fraunces = localFont({
  src: [
    { path: "./fonts/Fraunces-Variable.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/Fraunces-Italic-Variable.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Charter", "Iowan Old Style", "Georgia", "serif"],
});

export const inter = localFont({
  src: [{ path: "./fonts/Inter-Variable.woff2", weight: "400 600", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
});
