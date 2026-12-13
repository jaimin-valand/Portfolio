import { ArrowUpRight, Award, Briefcase, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EXPERIENCE, QUALIFICATIONS } from "@/data/projects";
import type { Qualification } from "@/types/portfolio";

function StatusPill({ status }: { status: Qualification["status"] }) {
  const done = status === "Completed";
  return (
    <span
      className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10.5px] font-medium ${
        done
          ? "border border-[#E5E7EB] bg-[#F8F9FA] text-[#4B5563]"
          : "border border-blue-200 bg-blue-50 text-[#2563EB]"
      }`}
    >
      {status}
    </span>
  );
}

function QualificationList({
  title,
  icon: Icon,
  items,
}: {
  title: string;
  icon: typeof Award;
  items: readonly Qualification[];
}) {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
      <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#111827]">
        <Icon className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
        {title}
      </h3>
      <ul className="mt-4 divide-y divide-[#E5E7EB]">
        {items.map((item) => (
          <li key={item.title} className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0">
            <div>
              <p className="text-sm font-medium text-[#111827]">{item.title}</p>
              <p className="mt-0.5 text-xs text-[#4B5563]">{item.institution}</p>
            </div>
            <StatusPill status={item.status} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" aria-label="Experience and education" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-[#111827] sm:text-2xl">
          Experience &amp; Education
        </h2>
        <p className="mt-1 text-sm text-[#4B5563]">
          Three-plus years of analytics across pharmaceutical, supply chain and public-sector work.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 md:col-span-7">
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#111827]">
            <Briefcase className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            Experience
          </h3>

          <ol className="relative mt-5 space-y-7 border-l border-[#E5E7EB] pl-6">
            {EXPERIENCE.map((job) => (
              <li key={job.organisation} className="relative">
                <span
                  className={`absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-white ring-1 ${
                    job.current ? "bg-[#2563EB] ring-[#2563EB]" : "bg-[#D1D5DB] ring-[#E5E7EB]"
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-base font-semibold tracking-tight text-[#111827]">
                    {job.organisation}
                  </p>
                  {job.current && (
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10.5px] font-medium text-emerald-700">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#2563EB]">
                  {job.role} · {job.sector}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{job.summary}</p>
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {job.focus.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#E5E7EB] bg-[#F8F9FA] px-2 py-0.5 font-mono text-[11px] text-[#4B5563]"
                    >
                      {item}
                    </span>
                  ))}
                  {job.relatedRepo && (
                    <a
                      href={job.relatedRepo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Related project ${job.relatedRepo.name} on GitHub (opens in a new tab)`}
                      className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[11px] text-[#2563EB] transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      Related project
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-6 md:col-span-5">
          <QualificationList title="Education" icon={GraduationCap} items={QUALIFICATIONS} />
          <QualificationList title="Certifications" icon={Award} items={CERTIFICATIONS} />
        </div>
      </div>
    </section>
  );
}
