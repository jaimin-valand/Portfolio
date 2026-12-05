import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jaimin Valand — Data Analytics, AI Engineering & Commercial Product Builds",
  description:
    "Portfolio of Jaimin Valand: UK pharmaceutical & NHS prescribing analytics, Multi-Provider Shared AI Gateway architecture, n8n/Python automation, and commercial Next.js web builds.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F8F9FA] text-[#111827] flex flex-col">
        {children}
      </body>
    </html>
  );
}
