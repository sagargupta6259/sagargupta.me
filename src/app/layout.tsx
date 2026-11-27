import type { Metadata } from "next";
import {
  Cinzel,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { portfolioConfig } from "@/data/portfolio";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${portfolioConfig.profile.name} — Full Stack Developer & Software Engineer`,
  description: portfolioConfig.profile.heroSummary,
  keywords: [
    portfolioConfig.profile.name,
    "Full Stack Developer",
    "Software Engineer",
    "Open Source Contributor",
    "Next.js",
    "TypeScript",
    "React",
    "C++",
    "Developer Portfolio",
  ],
  authors: [{ name: portfolioConfig.profile.name }],
  openGraph: {
    title: `${portfolioConfig.profile.name} — Developer Portfolio`,
    description: portfolioConfig.profile.heroSummary,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioConfig.profile.name} — Developer Portfolio`,
    description: portfolioConfig.profile.heroSummary,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${cinzel.variable} ${jetbrainsMono.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#04050a] text-slate-100 selection:bg-cyan-400/25 selection:text-white">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
