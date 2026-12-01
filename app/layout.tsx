import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { PageLoader } from "@/components/layout/PageLoader";
import { LOADER_SEEN_KEY } from "@/lib/intro";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Synrgy | Web design & development studio",
  description: SITE.description,
};

/** Runs before first paint: skip the loader if it already played this session. */
const LOADER_SKIP_SCRIPT = `try{if(sessionStorage.getItem(${JSON.stringify(LOADER_SEEN_KEY)})==="1")document.documentElement.dataset.loaderSeen="1"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the inline script may add data-loader-seen to <html> before React hydrates.
    <html lang="en" className={`${inter.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LOADER_SKIP_SCRIPT }} />
        <noscript>
          <style>{`.page-loader{display:none}`}</style>
        </noscript>
      </head>
      <body className="min-h-full">
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
