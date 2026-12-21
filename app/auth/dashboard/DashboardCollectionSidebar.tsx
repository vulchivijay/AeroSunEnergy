"use client";

import type { LucideIcon } from "lucide-react";
import {
  formatCollectionName,
  getCollectionIcon,
} from "./DashboardDataUtils";
import { COLLECTIONS } from "@/lib/auth/collections";

export function DashboardCollectionSidebar({
  collections,
  counts,
  activeCollection,
  onChooseCollection,
}: {
  collections: string[];
  counts: Record<string, number>;
  activeCollection: string;
  onChooseCollection: (collection: string) => void;
}) {
  return (
    <section aria-label="Workspace collections" className="w-full min-w-0 rounded-xl border border-slate-200 bg-white p-2">
      <p className="px-2 uppercase text-slate-700 text-xs font-semibold tracking-wide leading-5">Workspace</p>
      <nav className="mt-3 flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible" aria-label="Database collections">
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
              className={`flex min-h-11 min-w-fit items-center rounded-lg border px-3 text-left text-sm font-bold capitalize transition md:w-full md:min-w-0 ${
                activeCollection === collection
                  ? activeClasses
                  : "border-transparent text-slate-700 hover:bg-slate-50 hover:text-slate-950"
              } tracking-normal`}
            >
              <Icon className="mr-2 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{formatCollectionName(collection)}</span>
              <span className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-emerald-100 bg-emerald-50 text-[11px] font-bold tabular-nums text-emerald-800">
                {counts[collection] ?? 0}
              </span>
            </button>
          );
        })}
      </nav>
    </section>
  );
}
