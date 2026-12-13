import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SITE_URL } from "@/data/projects";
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

const description =
  "Jaimin Valand, London-based data analyst and AI engineer. UK pharmaceutical and NHS prescribing analytics, multi-provider AI gateway and n8n automation, and commercial Next.js web builds.";

export const metadata: Metadata = {
  // Origin only: Next.js already adds the /Portfolio base path to image URLs.
  metadataBase: new URL(new URL(SITE_URL).origin),
  title: "Jaimin Valand | Data Analytics, AI Engineering & Web Builds",
  description,
  authors: [{ name: "Jaimin Valand", url: SITE_URL }],
  keywords: [
    "Jaimin Valand",
    "Data Analyst London",
    "Power BI",
    "SQL",
    "Python",
    "AI Engineering",
    "n8n",
    "Next.js",
    "NHS prescribing analytics",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: "Jaimin Valand",
    title: "Jaimin Valand | Data Analytics, AI Engineering & Web Builds",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaimin Valand | Data Analytics, AI Engineering & Web Builds",
    description,
  },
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
