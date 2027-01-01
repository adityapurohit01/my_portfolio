import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import CommandPalette from "@/components/CommandPalette";
import { MotionPreferenceProvider } from "@/components/MotionContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://adityapurohit.vercel.app"),
  title: "Aditya Purohit — AI Engineer & Systems Builder",
  description:
    "Aditya Purohit builds autonomous AI systems, multi-agent pipelines, multimodal video & RAG engines, and production developer tooling.",
  keywords: [
    "Aditya Purohit",
    "AI Engineer",
    "AI Systems",
    "AI Agents",
    "Clipu",
    "Multimodal AI",
    "RAG",
    "Developer Tools",
    "Machine Learning",
  ],
  authors: [{ name: "Aditya Purohit" }],
  creator: "Aditya Purohit",
  openGraph: {
    title: "Aditya Purohit — AI Engineer & Systems Builder",
    description:
      "Autonomous agents, AI developer tools, multimodal video & retrieval systems, and interactive 3D engineering workbench.",
    type: "website",
    locale: "en_US",
    siteName: "Aditya Purohit",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Purohit — AI Engineer & Systems Builder",
    description:
      "Autonomous agents, AI developer tools, multimodal video & retrieval systems, and interactive 3D engineering workbench.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${jetbrains.variable} bg-[#050507] text-zinc-100`}>
        <a
          href="#main-content"
          className="visually-hidden focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to main content
        </a>
        <MotionPreferenceProvider>
          {children}
          <CommandPalette />
        </MotionPreferenceProvider>
      </body>
    </html>
  );
}
