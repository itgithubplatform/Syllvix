import type { Metadata } from "next";
import { Manrope, Noto_Sans_Bengali } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/lib/theme-context";
import { AcademicProvider } from "@/lib/academic-context";
import { siteConfig } from "@/config/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-bengali",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${notoSansBengali.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen overflow-x-clip bg-surface-canvas text-ink-primary font-sans antialiased">
        <ThemeProvider>
          <AcademicProvider>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
          </AcademicProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
