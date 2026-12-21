"use client";

import type { LucideIcon } from "lucide-react";
import {
  formatCollectionName,
  getCollectionIcon,
} from "./DashboardDataUtils";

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
    <section aria-label="Workspace collections" className="w-full min-w-0">
      <p className="px-2 pb-1 pt-2 uppercase text-white/75 text-[11px] font-semibold tracking-[0.14em] leading-5">Workspace</p>
      <nav className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible" aria-label="Database collections">
        {collections.map((collection) => {
          const Icon: LucideIcon = getCollectionIcon(collection);
          return (
            <button
              key={collection}
              type="button"
              aria-pressed={activeCollection === collection}
              onClick={() => onChooseCollection(collection)}
              className={`flex min-h-11 min-w-fit items-center rounded-xl border-l-[3px] px-2.5 py-2 text-left text-sm font-medium capitalize tracking-normal transition md:w-full md:min-w-0 ${
                activeCollection === collection
                  ? "border-emerald-300 bg-white font-semibold text-slate-900 shadow-sm"
                  : "border-transparent text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className={`mr-2 h-4 w-4 shrink-0 ${
                activeCollection === collection ? "text-emerald-800" : "text-white/70"
              }`} aria-hidden="true" />
              <span>{formatCollectionName(collection)}</span>
              <span className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[11px] font-bold tabular-nums text-white">
                {counts[collection] ?? 0}
              </span>
            </button>
          );
        })}
      </nav>
    </section>
  );
}
