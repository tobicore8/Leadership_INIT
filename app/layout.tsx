import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Boot & Wasser",
  description: "A role-adaptive dilemma simulator for people moving into a leadership role.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
