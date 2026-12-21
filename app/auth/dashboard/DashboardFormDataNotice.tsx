"use client";

import { dashboardCopy } from "./dashboardCopy";

export function DashboardFormDataNotice({
  className = "text-slate-500",
}: {
  className?: string;
}) {
  return (
    <p className={`${className} font-normal tracking-normal sm:leading-5`}>
      {dashboardCopy.formDataNotice}
    </p>
  );
}
