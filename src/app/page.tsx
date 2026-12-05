import { ArrowDownRight, Database, Cpu, Globe } from "lucide-react";
import { BentoShowcase } from "@/components/bento/BentoShowcase";
import { CaseStudyDrawer } from "@/components/interactive/CaseStudyDrawer";
import { CmdKPalette } from "@/components/interactive/CmdKPalette";
import { PortfolioProvider } from "@/components/interactive/PortfolioContext";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { HERO_METRICS } from "@/data/projects";

export default function HomePage() {
  return (
    <PortfolioProvider>
      <div id="top" className="flex min-h-screen flex-col bg-[#F8F9FA] text-[#111827]">
        <Navbar />

        <main className="flex-1 py-12 sm:py-16">
          <Container className="space-y-16">
            {/* Server-Rendered Hero Section */}
            <section
              aria-label="Jaimin Valand portfolio overview"
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1 font-mono text-[11px] font-medium text-[#2563EB]">
                  <Database className="h-3 w-3" aria-hidden="true" />
                  Data &amp; Analytics
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1 font-mono text-[11px] font-medium text-[#111827]">
                  <Cpu className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
                  AI Gateway &amp; Automation
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F8F9FA] px-3 py-1 font-mono text-[11px] font-medium text-[#111827]">
                  <Globe className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
                  Commercial Web Builds
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <h1 className="text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                    Precision analytics, governed AI systems, and commercial web products.
                  </h1>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563]">
                    I&apos;m Jaimin Valand. I build UK pharmaceutical prescribing intelligence in Python, SQL, and Power BI, engineer multi-provider AI Gateways with strict metering and local fallback, and ship revenue-ready web platforms for commercial clients.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
                  <a
                    href="#live-sandboxes"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                  >
                    <span>Explore Live Sandboxes</span>
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center rounded-xl border border-[#E5E7EB] bg-[#F8F9FA] px-4 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:border-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    Get in Touch
                  </a>
                </div>
              </div>

              {/* Tabular-nums KPI Ribbon */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#E5E7EB] pt-6 sm:grid-cols-4">
                {HERO_METRICS.map((item) => (
                  <div key={item.label} className="rounded-xl bg-[#F8F9FA] p-3.5">
                    <p className="text-xs text-[#4B5563]">{item.label}</p>
                    <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums text-[#111827]">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Bento Grid, Sandboxes, and Conversion Card */}
            <BentoShowcase />
          </Container>
        </main>

        <Footer />

        {/* Global Command Palette & Case Study Slide-Over Drawer */}
        <CmdKPalette />
        <CaseStudyDrawer />
      </div>
    </PortfolioProvider>
  );
}
