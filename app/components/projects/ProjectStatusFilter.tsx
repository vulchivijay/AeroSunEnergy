"use client";

import { ArrowUpRight, Leaf } from "lucide-react";
import Image from "next/image";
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

export default function ProjectStatusFilter({
  content,
  projects,
}: {
  content: Pick<ProjectsPageContent, "labels" | "statusMeta" | "statusTabs">;
  projects: ProjectCategory[];
}) {
  const [activeTab, setActiveTab] = useState<ProjectStatus>("In Progress");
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
    <section id="project-pipeline">
      <div role="group" aria-label={content.labels.statusFilterLabel}
        className="flex gap-3 flex-wrap sm:gap-4"
      >
        {statusTabs.map((tab) => {
          const isActive = activeTab === tab;

          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              aria-pressed={isActive}
              className={`relative flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full py-2 px-6 text-md transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 sm:px-8 ${
                isActive
                  ? "border border-indigo-300/80 bg-[#03003f] text-white shadow-[0_12px_26px_rgba(22,31,82,0.24),0_0_20px_rgba(102,105,255,0.28)]"
                  : "border border-[#e1e8fa] bg-white text-[#405779] shadow-[0_8px_20px_rgba(74,91,130,0.12)] hover:-translate-y-0.5 hover:border-blue-200"
              }`}
            >
              {isActive && (
                <span
                  className="absolute bottom-0 left-1/2 h-1 w-2/5 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500 via-amber-300 to-violet-500 shadow-[0_0_14px_3px_rgba(161,112,255,0.72)]"
                  aria-hidden="true"
                />
              )}
              <span
                className={`relative h-1.5 w-1.5 shrink-0 rounded-full sm:h-2 sm:w-2 ${
                  isActive
                    ? "bg-[#ffc21c] shadow-[0_0_14px_rgba(255,194,28,0.72)]"
                    : "bg-[#91a4c8]"
                }`}
                aria-hidden="true"
              />
              <span className="relative">{getStatusTabLabel(tab)}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 h-px bg-[#9bb0d9]/80 sm:mt-6" />

      <div className="mt-4 sm:mt-6">
        {filteredProjects.length === 0 ? (
          <div className="min-h-80 rounded-xl border border-slate-100 bg-white px-6 py-16 text-center shadow-[0_16px_40px_rgba(58,76,118,0.10)]">
            <h2 className="text-md text-[#111b43]">
              {content.labels.emptyProjectsTitle.replace(
                "{status}",
                getStatusTabLabel(activeTab),
              )}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-slate-600">
              {content.labels.emptyProjectsDescription}
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.slug}
                className="relative min-h-[280px] overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_16px_40px_rgba(58,76,118,0.12)]">
                <div className="absolute inset-y-0 right-0 w-full md:w-[54%]">
                  <Image
                    src="/images/slider/slider-3.webp"
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 54vw"
                    className="object-cover object-center"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/75 to-transparent" />
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`Open ${project.title}`}
                  className="absolute right-5 top-5 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#3168cf] shadow-[0_8px_24px_rgba(75,92,130,0.14)] transition hover:-translate-y-1 hover:text-[#172a66] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  <ArrowUpRight
                    className="h-3 w-3"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                </Link>

                <div className="relative z-10 flex min-h-[280px] max-w-[68%] flex-col justify-end px-4 pb-4 pt-4 sm:px-6 sm:pb-6">
                  <span className="flex min-h-12 items-center gap-1 px-4 text-md font-semibold text-[#2866e8] shadow-[0_6px_18px_rgba(78,111,170,0.08)] sm:px-6 mb-2">
                    <span className="flex h-2 w-2 items-center justify-center rounded-full bg-sky-100">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#53aef7]"
                        aria-hidden="true"
                      />
                    </span>
                    {statusMeta[activeTab].label}
                  </span>

                  <div className="mb-2 max-w-[780px]">
                    <div className="h-3 overflow-hidden rounded-full bg-[#dfe5ef]">
                      <div className="h-full w-[64%] rounded-full bg-gradient-to-r from-[#087bf1] via-[#2d72eb] to-[#9b3fe8]" />
                    </div>
                    <h2 className="text-2xl font-semibold leading-[1.08] text-[#0d1b43] mt-4 sm:text-3xl sm:leading-[1.08]">
                      {project.title}
                    </h2>
                    <p className="mt-3 max-w-[700px] text-md leading-5 text-[#59709a]">
                      {project.description}
                    </p>
                    <div className="mt-6 inline-flex min-h-14 items-center gap-3 rounded-[18px] border border-slate-200/70 bg-[#f7faff] px-4 text-sm font-semibold text-[#087c45]">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#e3f9ed]">
                        <Leaf
                          className="h-4 w-4 fill-[#22a35a] text-[#22a35a] sm:h-7 sm:w-7"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="border-l border-slate-300 pl-3 sm:pl-4">
                        Sustainable energy for a greener tomorrow
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
