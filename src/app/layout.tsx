import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { resumeData } from "@/data/resume";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://aniketbhoyar.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${resumeData.profile.name} — Full-Stack Developer & B.Tech CSE`,
  description: resumeData.about.summary,
  keywords: [
    "Aniket Bhoyar",
    "Full-Stack Developer",
    "MERN Stack Developer",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "FastAPI",
    "PostgreSQL",
    "B.Tech CSE",
    "Amravati",
  ],
  authors: [{ name: resumeData.profile.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: `${resumeData.profile.name} — Full-Stack Developer`,
    description: resumeData.about.summary,
    siteName: `${resumeData.profile.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${resumeData.profile.name} — Full-Stack Developer`,
    description: resumeData.about.summary,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-cream text-ink selection:bg-peach selection:text-ink">
        {children}
      </body>
    </html>
  );
}
