import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { getSettings } from "@/lib/queries/public";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

export const dynamic = "force-dynamic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
  adjustFontFallback: true,
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const title = settings.defaultSeoTitle || settings.festivalName;
  const description = settings.defaultSeoDescription || settings.festivalTagline;
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: title,
      template: `%s · ${settings.festivalName}`,
    },
    description,
    applicationName: settings.festivalName,
    keywords: ["Indo-German Film Week", "film festival", "New Delhi", "Indian cinema", "German cinema"],
    authors: [{ name: settings.festivalName }],
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: settings.festivalName,
      title,
      description,
      images: settings.defaultOgImage ? [settings.defaultOgImage] : undefined,
    },
    twitter: {
      card: settings.defaultOgImage ? "summary_large_image" : "summary",
      title,
      description,
      images: settings.defaultOgImage ? [settings.defaultOgImage] : undefined,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <TooltipProvider>
          {children}
          <Toaster />
        </TooltipProvider>
      </body>
    </html>
  );
}
