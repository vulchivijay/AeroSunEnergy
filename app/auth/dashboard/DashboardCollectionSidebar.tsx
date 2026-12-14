"use client";

import type { LucideIcon } from "lucide-react";
import {
  formatCollectionName,
  getCollectionIcon,
  type DashboardRole,
} from "./DashboardDataUtils";
import { COLLECTIONS } from "@/lib/auth/collections";

export function DashboardCollectionSidebar({
  collections,
  counts,
  activeCollection,
  role,
  onChooseCollection,
}: {
  collections: string[];
  counts: Record<string, number>;
  activeCollection: string;
  role: DashboardRole;
  onChooseCollection: (collection: string) => void;
}) {
  return (
    <section aria-label="Workspace collections" className="rounded-xl border border-slate-200 bg-white/45 p-4 sm:p-5">
      <p className="px-2 uppercase text-slate-500 text-xs font-semibold tracking-wide leading-5">Workspace</p>
      <nav className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible" aria-label="Database collections">
        {collections.map((collection) => {
          const Icon: LucideIcon = getCollectionIcon(collection);
          const activeClasses = collection === COLLECTIONS.customerReviews
            ? "border-violet-200 bg-violet-50 text-violet-900"
            : "border-emerald-200 bg-emerald-50 text-emerald-900";
          return (
            <button
              key={collection}
              type="button"
              aria-pressed={activeCollection === collection}
              onClick={() => onChooseCollection(collection)}
              className={`flex min-h-11 min-w-fit items-center rounded-lg border px-3 text-left text-sm font-bold capitalize transition lg:w-full ${
                activeCollection === collection
                  ? activeClasses
                  : "border-transparent text-slate-600 hover:bg-white hover:text-slate-950"
              } tracking-normal`}
            >
              <Icon className="mr-2 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formatCollectionName(collection)}</span>
              <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-slate-700">
                {counts[collection] ?? 0}
              </span>
            </button>
          );
        })}
      </nav>
      <div className="mt-5 rounded-xl border border-slate-200 bg-white/70 p-3">
        <p className="uppercase text-slate-500 text-xs font-semibold tracking-wide leading-5">Access level</p>
        <p className="mt-1 capitalize text-slate-900 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">{role}</p>
        <p className="mt-1 text-slate-500 text-sm sm:text-base font-normal tracking-normal leading-6 sm:leading-7">
          {role === "admin" ? "Full record management" : role === "operator" ? "Business record management" : "Read-only access"}
        </p>
      </div>
    </section>
  );
}
