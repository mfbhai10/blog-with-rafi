import type { Metadata } from "next";
import {
  Hind_Siliguri,
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import AnimatedBackground from "@/components/AnimatedBackground";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";
import { GamificationProvider } from "@/components/GamificationProvider";
import { getSeriesEpisodes } from "@/lib/posts";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "600"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  variable: "--font-bengali",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://blog-with-rafi.vercel.app"),
  title: "Blog with Rafi | মুতাসিম ফুয়াদ রাফি-র Dev Log",
  description:
    "মুতাসিম ফুয়াদ রাফি-র personal dev log — Full-Stack Web Development, DevOps, এবং Generative AI / LLM Research নিয়ে বাংলায় নোট ও টিউটোরিয়াল।",
  icons: {
    icon: "/images/brand/logo.webp",
  },
  openGraph: {
    images: [
      {
        url: "/images/git-github-series/series-hero-git-github-bangla.webp",
        width: 1280,
        height: 720,
        alt: "সহজ বাংলায় গিট ও গিটহাব: রাহাদ ও সাইফুলের গল্পে গল্পে জিরো থেকে প্রো — blog-with-rafi × UIU Developer Hub",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const seriesEpisodes = getSeriesEpisodes();

  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${hindSiliguri.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="relative isolate overflow-x-clip bg-background font-body text-text-primary">
        <AnimatedBackground />
        <ThemeProvider>
          <GamificationProvider seriesEpisodes={seriesEpisodes}>
            <div className="relative z-10 flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </GamificationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
