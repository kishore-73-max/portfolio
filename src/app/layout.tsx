import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope, IBM_Plex_Mono } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-zeta-puce-nxn0iysngp.vercel.app"),
  title: {
    default: "Satya Kishore Gollapalli | Software & Cybersecurity Portfolio",
    template: "%s | Satya Kishore Gollapalli",
  },
  description:
    "Portfolio of Satya Kishore Gollapalli (Kishore) — B.Tech IT student at Vishnu Institute of Technology, exploring software development, cybersecurity, digital forensics, and AI automation.",
  keywords: [
    "Satya Kishore Gollapalli",
    "Kishore",
    "B.Tech IT",
    "Cybersecurity",
    "Digital Forensics",
    "Software Development",
    "AI Automation",
    "VOICERA AI",
    "LINKVYUH",
    "AEGIX",
    "Vedic Resonance",
    "Vishnu Institute of Technology",
  ],
  authors: [{ name: "Satya Kishore Gollapalli" }],
  creator: "Satya Kishore Gollapalli",
  openGraph: {
    title: "Satya Kishore Gollapalli | Software & Cybersecurity Portfolio",
    description:
      "I build useful software and explore how to make digital systems safer. B.Tech IT student at Vishnu Institute of Technology.",
    type: "website",
    locale: "en_US",
    siteName: "Satya Kishore Gollapalli",
  },
  twitter: {
    card: "summary_large_image",
    title: "Satya Kishore Gollapalli | Software & Cybersecurity Portfolio",
    description:
      "I build useful software and explore how to make digital systems safer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080D18",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${ibmPlexMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[#080D18] text-[#F5F7FC] font-sans antialiased selection:bg-[#648BFF] selection:text-[#080D18]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
