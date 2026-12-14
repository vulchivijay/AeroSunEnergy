"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Translations } from "@/lib/LocaleContext";
import projectData from "@/public/locales/en/projects.json";

type ProjectsPageContent = Translations["projectsPage"];
type ProjectStatus = keyof ProjectsPageContent["statusMeta"];
type ProjectCategory = Pick<
  typeof projectData.projectCategories[number],
  "title" | "slug" | "statusKey" | "description" | "outcomes"
>;

const statusTones: Record<ProjectStatus, string> = {
  "In Queue": "border-amber-200 bg-amber-50 text-amber-800",
  "In Progress": "border-blue-200 bg-blue-50 text-blue-800",
  Completed: "border-violet-200 bg-violet-50 text-violet-800",
  Draft: "border-slate-200 bg-slate-50 text-slate-800",
};

const statusAccents: Record<ProjectStatus, string> = {
  "In Queue": "from-amber-400 via-orange-400 to-rose-400",
  "In Progress": "from-blue-500 via-indigo-500 to-violet-500",
  Completed: "from-violet-500 via-indigo-500 to-amber-400",
  Draft: "from-slate-400 via-slate-500 to-gray-400",
};

export default function ProjectStatusFilter({
  content,
  projects,
}: {
  content: Pick<ProjectsPageContent, "labels" | "statusMeta" | "statusTabs">;
  projects: ProjectCategory[];
}) {
  const [activeTab, setActiveTab] = useState<ProjectStatus>("In Queue");
  const statusMeta = content.statusMeta;
  const statusTabs = Object.keys(statusMeta).filter(
    (status) => status !== "Draft",
  ) as ProjectStatus[];
  const getStatusTabLabel = (status: ProjectStatus) => {
    const index = statusTabs.indexOf(status);
    return content.statusTabs[index] ?? statusMeta[status].label;
  };
  const filteredProjects = projects.filter(
    (project) => project.statusKey === activeTab,
  );

  return (
    <section
      id="project-pipeline"
      className="scroll-mt-28 overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-white to-[#f1f2f6] shadow-sm"
    >
      <div className="flex items-start gap-4 p-5 sm:p-6">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 font-mono text-base font-bold text-blue-800 tracking-normal tabular-nums">
          02
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-slate-950 text-2xl sm:text-3xl font-semibold !tracking-tight leading-snug">
            {content.labels.statusOverview}
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
            {content.labels.statusDescription}
          </p>
          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-3">
            <div
              role="group"
              aria-label={content.labels.statusFilterLabel}
              className="flex flex-wrap gap-2 border-b border-slate-200 pb-3"
            >
              {statusTabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    aria-pressed={isActive}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-base font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${isActive ? "bg-slate-900 text-white shadow-sm" : "bg-slate-100 text-slate-700 hover:bg-slate-200"} tracking-normal`}
                  >
                    <span
                      className={`inline-flex h-2.5 w-2.5 rounded-full ${isActive ? "bg-amber-400" : "bg-slate-400"}`}
                      aria-hidden="true"
                    />
                    {getStatusTabLabel(tab)}
                  </button>
                );
              })}
            </div>
            <div className="pt-5">
              {filteredProjects.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
                  <h3 className="text-slate-900 text-xl sm:text-2xl font-semibold !tracking-tight leading-snug">
                    {content.labels.emptyProjectsTitle.replace(
                      "{status}",
                      getStatusTabLabel(activeTab),
                    )}
                  </h3>
                  <p className="mx-auto mt-2 max-w-lg text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
                    {content.labels.emptyProjectsDescription}
                  </p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {filteredProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="group rounded-xl border border-slate-200 bg-slate-50 p-5 transition hover:border-blue-200 hover:bg-white hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-1 uppercase ${statusTones[activeTab]} text-xs font-semibold tracking-wide leading-5`}
                      >
                        {statusMeta[activeTab].label}
                      </span>
                      <div
                        className={`mt-4 h-1.5 rounded-full bg-linear-to-r ${statusAccents[activeTab]}`}
                        aria-hidden="true"
                      />
                      <div className="mt-4 flex items-start justify-between gap-3">
                        <h3 className="text-slate-900 text-xl sm:text-2xl font-semibold !tracking-tight leading-snug">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition-colors group-hover:text-blue-700" aria-hidden="true" />
                      </div>
                      <p className="mt-2 text-slate-600 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
                        {project.description}
                      </p>
                      <ul className="mt-4 hidden flex-wrap gap-2">
                        {project.outcomes.map((outcome) => (
                          <li key={outcome} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="h-px bg-linear-to-r from-blue-100 via-amber-100 to-transparent" />
    </section>
  );
}
