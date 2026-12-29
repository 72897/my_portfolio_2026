import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Chatbot } from "@/components/layout/chatbot";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Toaster } from "sonner";
import { siteConfig } from "@/lib/constants";
import {
  defaultDescription,
  defaultOgImage,
  defaultTitle,
  jsonLdScript,
  personJsonLd,
  siteName,
  websiteJsonLd,
} from "@/lib/seo";

// Self-hosted at build time: no render-blocking request to Google Fonts.
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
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

// One colour: the site renders the same light palette in both colour schemes.
export const viewport: Viewport = { themeColor: "#faf9f5" };

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: defaultDescription,
  keywords: [
    siteConfig.name,
    "AI Engineer",
    "Software Engineer",
    "AI automation",
    "Full-stack developer",
    "Python",
    "TypeScript",
    "Next.js",
    "Node.js",
    "LangChain",
    "Greater Noida",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Set in the host's environment after adding the site in Search Console.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  // "./" resolves to each route's own path, so every page self-canonicalizes.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "./",
    title: defaultTitle,
    description: defaultDescription,
    siteName,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultOgImage.url],
  },
};

const siteJsonLd = jsonLdScript({ "@graph": [personJsonLd, websiteJsonLd] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary print:bg-white print:text-black">
        <ThemeProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: siteJsonLd }}
          />
          <a href="#main-content" className="skip-link">Skip to content</a>
          <SmoothScroll />
          <Navbar />
          <main id="main-content" className="relative z-10 min-h-[50vh] pt-20 print:pt-0">{children}</main>
          <Chatbot />
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "var(--color-card)",
                border: "1px solid var(--color-border)",
                color: "var(--color-foreground)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
