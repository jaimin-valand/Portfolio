import { Container } from "@/components/layout/Container";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#E5E7EB] bg-[#F8F9FA] py-10">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#111827]">
            Jaimin Valand · Data Analytics, AI Engineering &amp; Commercial Builds
          </p>
          <p className="mt-1 text-xs text-[#4B5563]">
            Built with Next.js App Router, strict TypeScript, Tailwind CSS, and Framer Motion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[#4B5563]">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 font-mono text-[11px] text-[#111827]">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            UK · Available for Select Builds &amp; Advisory
          </span>
          <span className="font-mono text-[11px] text-[#4B5563]">
            Press <kbd className="rounded border border-[#E5E7EB] bg-white px-1.5 py-0.5 text-[#111827]">⌘K</kbd> to navigate
          </span>
        </div>
      </Container>
    </footer>
  );
}
