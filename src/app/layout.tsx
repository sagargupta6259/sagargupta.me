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
  title: `${portfolioConfig.profile.name} — Software Developer Intern | CSE (AI & ML)`,
  description: portfolioConfig.profile.heroSummary,
  keywords: [
    portfolioConfig.profile.name,
    "Software Developer Intern",
    "CSE AI ML",
    "Full Stack Developer",
    "Mirai School of Technology",
    "CodeChef",
    "Codeforces",
    "LeetCode",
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
      <body className="min-h-screen bg-[#071923] text-[#E6FAFF] selection:bg-[#22D3EE]/30 selection:text-[#E6FAFF]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
