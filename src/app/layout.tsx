import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Devanagari, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Analytics } from "@/components/Analytics";
import { site } from "@/content";
import { languages } from "@/translations/languages";
import "./globals.css";

const body = Space_Grotesk({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
// Stands in for Apple's font in the chat, on devices that do not have it.
const apple = Inter({ subsets: ["latin"], variable: "--font-apple", preload: false });
// Space Grotesk has no Hindi letters. The browser only downloads this one on the Hindi page.
const hindi = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-hindi", preload: false });

// Runs before the page is drawn, so a saved theme never flashes the other one first.
const applySavedTheme = `try{const t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}`;

// A first visit to the home page opens in the browser's language. A choice from the menu wins after that.
const openInLanguage = `try{if(location.pathname==="/"){const all=${JSON.stringify(Object.keys(languages))};const l=localStorage.getItem("language")||navigator.languages.map(x=>x.slice(0,2)).find(x=>all.includes(x));if(l!=="en"&&all.includes(l))location.replace("/"+l+"/"+location.hash)}}catch{}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: site.description,
  openGraph: {
    type: "website",
    title: site.name,
    description: "Experience, projects, skills and contact details.",
    images: ["/images/kabeer-chaturvedi.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#efedf0" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0d11" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable} ${hindi.variable} ${apple.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applySavedTheme + openInLanguage }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
