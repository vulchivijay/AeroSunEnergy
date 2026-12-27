'use client'

import { useEffect, useState } from 'react'
import { Activity, Eye, MousePointerClick, UsersRound } from 'lucide-react'

type DailyAnalytics = {
  date: string
  activeUsers: number
  sessions: number
  screenPageViews: number
  engagementRate: number
}

type AnalyticsReport = {
  periodDays: number
  summary: Omit<DailyAnalytics, 'date'>
  daily: DailyAnalytics[]
  sources: { sourceMedium: string; sessions: number }[]
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isDailyAnalytics(value: unknown): value is DailyAnalytics {
  return (
    isRecord(value) &&
    typeof value.date === 'string' &&
    ['activeUsers', 'sessions', 'screenPageViews', 'engagementRate'].every(
      (key) => typeof value[key] === 'number' && Number.isFinite(value[key]),
    )
  )
}

function isAnalyticsReport(value: unknown): value is AnalyticsReport {
  if (
    !isRecord(value) ||
    value.periodDays !== 90 ||
    !isRecord(value.summary) ||
    !Array.isArray(value.daily) ||
    !Array.isArray(value.sources)
  ) {
    return false
  }

  const summary = value.summary
  return (
    ['activeUsers', 'sessions', 'screenPageViews', 'engagementRate'].every(
      (key) => typeof summary[key] === 'number' && Number.isFinite(summary[key]),
    ) &&
    value.daily.every(isDailyAnalytics) &&
    value.sources.every(
      (source) =>
        isRecord(source) &&
        typeof source.sourceMedium === 'string' &&
        typeof source.sessions === 'number' &&
        Number.isFinite(source.sessions),
    )
  )
}

function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value)
}

function formatDate(value: string): string {
  const date = new Date(`${value}T12:00:00Z`)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date)
}

function AnalyticsTrend({ days }: { days: DailyAnalytics[] }) {
  const maxValue = Math.max(1, ...days.flatMap((day) => [day.activeUsers, day.sessions]))
  const pointString = (metric: 'activeUsers' | 'sessions') =>
    days
      .map((day, index) => {
        const x = days.length > 1 ? 24 + (index / (days.length - 1)) * 852 : 450
        const y = 176 - (day[metric] / maxValue) * 142
        return `${x},${y}`
      })
      .join(' ')

  return (
    <figure aria-labelledby="google-analytics-trend-title">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 id="google-analytics-trend-title" className="font-semibold text-slate-950">
            Daily visitors and sessions
          </h3>
          <p className="mt-1 text-sm text-slate-500">Last 90 complete days</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-700" />
            Active users
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
            Sessions
          </span>
        </div>
      </div>
      {days.length ? (
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 900 220"
            role="img"
            aria-label="Daily active users and sessions over the last 90 days"
            className="min-w-[600px] w-full"
          >
            {[0, 1, 2, 3].map((step) => {
              const y = 176 - step * 47
              return (
                <g key={step}>
                  <line x1="20" x2="880" y1={y} y2={y} stroke="#e2e8f0" strokeDasharray="4 5" />
                  <text x="16" y={y - 5} fill="#64748b" fontSize="11" textAnchor="end">
                    {formatNumber((maxValue * step) / 3)}
                  </text>
                </g>
              )
            })}
            <polyline
              points={pointString('activeUsers')}
              fill="none"
              stroke="#047857"
              strokeWidth="2.5"
            />
            <polyline
              points={pointString('sessions')}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.5"
            />
            {[0, Math.floor((days.length - 1) / 2), days.length - 1].map((index) => {
              const day = days[index]
              return day ? (
                <text
                  key={day.date}
                  x={days.length > 1 ? 24 + (index / (days.length - 1)) * 852 : 450}
                  y="208"
                  fill="#64748b"
                  fontSize="11"
                  textAnchor={index === 0 ? 'start' : index === days.length - 1 ? 'end' : 'middle'}
                >
                  {formatDate(day.date)}
                </text>
              ) : null
            })}
          </svg>
        </div>
      ) : (
        <p className="rounded-lg bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          No visitor activity was recorded in this period.
        </p>
      )}
    </figure>
  )
}

function errorMessage(error: string): string {
  if (error === 'analytics_not_configured') {
    return 'Google Analytics is not configured yet. Set the GA4 property ID and service-account secret on the server.'
  }
  if (error === 'analytics_configuration_invalid') {
    return 'The Google Analytics server configuration is invalid. Check the property ID and service-account secret.'
  }
  if (error === 'analytics_auth_failed') {
    return 'Google Analytics authentication failed. Check service-account access to the GA4 property.'
  }
  if (error === 'analytics_report_failed') {
    return 'Google Analytics could not return a report. Check the Analytics Data API and property permissions.'
  }
  return 'Website analytics could not be loaded. Try again shortly.'
}

export default function DashboardAnalytics() {
  const [report, setReport] = useState<AnalyticsReport | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadReport() {
      setLoading(true)
      setError('')
      try {
        const response = await fetch('/api/dashboard/analytics', {
          cache: 'no-store',
          signal: controller.signal,
        })
        const payload: unknown = await response.json()
        if (!response.ok) {
          const code =
            isRecord(payload) && typeof payload.error === 'string'
              ? payload.error
              : 'analytics_unavailable'
          throw new Error(code)
        }
        if (!isAnalyticsReport(payload)) throw new Error('analytics_response_invalid')
        setReport(payload)
      } catch (loadError) {
        if (loadError instanceof Error && loadError.name === 'AbortError') return
        setError(loadError instanceof Error ? loadError.message : 'analytics_unavailable')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadReport()
    return () => controller.abort()
  }, [retryCount])

  const metrics = report
    ? [
        {
          label: 'Active users',
          value: formatNumber(report.summary.activeUsers),
          icon: UsersRound,
        },
        {
          label: 'Sessions',
          value: formatNumber(report.summary.sessions),
          icon: MousePointerClick,
        },
        { label: 'Page views', value: formatNumber(report.summary.screenPageViews), icon: Eye },
        {
          label: 'Engagement rate',
          value: `${(report.summary.engagementRate * 100).toFixed(1)}%`,
          icon: Activity,
        },
      ]
    : []

  return (
    <section
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
      aria-busy={loading}
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800">
            Google Analytics 4
          </p>
          <h3 className="mt-1 text-lg font-semibold text-slate-950">Website traffic</h3>
          <p className="mt-1 text-sm text-slate-500">Last 90 days, excluding today</p>
        </div>
        {report && (
          <span className="text-xs text-slate-500">
            {report.daily.length
              ? `${report.daily.length} days reported`
              : 'No traffic in this period'}
          </span>
        )}
      </header>

      <div className="space-y-5 p-4 sm:p-5">
        {error ? (
          <div
            className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"
            role="alert"
          >
            <p>{errorMessage(error)}</p>
            <button
              type="button"
              onClick={() => setRetryCount((current) => current + 1)}
              className="mt-3 font-semibold underline underline-offset-2"
            >
              Retry
            </button>
          </div>
        ) : loading && !report ? (
          <div
            className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
            role="status"
            aria-label="Loading Google Analytics"
          >
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="h-24 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : report ? (
          <>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map(({ label, value, icon: Icon }) => (
                <article
                  key={label}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-slate-600">{label}</p>
                    <Icon className="h-4 w-4 text-emerald-800" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-2xl font-semibold tabular-nums text-slate-950">{value}</p>
                </article>
              ))}
            </div>

            <div className="grid gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(16rem,0.8fr)]">
              <div className="min-w-0 rounded-xl border border-slate-100 p-4">
                <AnalyticsTrend days={report.daily} />
              </div>
              <section
                className="min-w-0 rounded-xl border border-slate-100 p-4"
                aria-labelledby="analytics-sources-title"
              >
                <h4 id="analytics-sources-title" className="font-semibold text-slate-950">
                  Top traffic sources
                </h4>
                <p className="mt-1 text-sm text-slate-500">Sessions by source / medium</p>
                {report.sources.length ? (
                  <ul className="mt-4 divide-y divide-slate-100">
                    {report.sources.map((source) => (
                      <li
                        key={source.sourceMedium}
                        className="flex items-center justify-between gap-3 py-2.5 text-sm"
                      >
                        <span className="min-w-0 break-words text-slate-700">
                          {source.sourceMedium}
                        </span>
                        <span className="shrink-0 font-semibold tabular-nums text-slate-950">
                          {formatNumber(source.sessions)}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-sm text-slate-500">No traffic sources recorded.</p>
                )}
              </section>
            </div>
          </>
        ) : null}
      </div>
    </section>
  )
}
