import { DigitalNumber } from '@/app/components/ui/DigitalNumber'

export function DashboardMetricCard({
  label,
  value,
  description,
}: {
  label: string
  value: string
  description: string
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white/45 p-4">
      <p className="uppercase text-slate-500 text-sm font-semibold tracking-wide leading-5">
        {label}
      </p>
      <p className="mt-2 text-slate-950 text-lg font-semibold tracking-normal leading-snug tabular-nums">
        <DigitalNumber value={value} />
      </p>
      <p className="mt-1 truncate text-slate-500 text-base font-normal tracking-normal leading-6 sm:leading-7">
        {description}
      </p>
    </article>
  )
}
