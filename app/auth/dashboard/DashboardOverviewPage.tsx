'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Activity, ArrowUpRight, FolderKanban, Mail } from 'lucide-react'
import { useToast } from '@/app/components/ui/ToastContext'
import { COLLECTIONS } from '@/lib/auth/collections'
import DashboardAnalytics from './DashboardAnalytics'
import { formatCollectionName, formTypeOptions, getApiError, isRecord } from './DashboardDataUtils'
import type { ProjectCategory } from '@/lib/projectManagement'

type ActivityDay = {
  date: string
  count: number
}

type RecentSubmission = {
  collection: string
  createdAt: string | null
  status: string | null
  formType: string | null
}

type DashboardOverview = {
  activity: ActivityDay[]
  recentSubmissions: RecentSubmission[]
}

type OverviewProject = Pick<ProjectCategory, 'title' | 'slug' | 'statusKey'> & {
  installationDetails: Pick<
    ProjectCategory['installationDetails'],
    'location' | 'estimatedCompletionDate'
  >
}

function isActivityDay(value: unknown): value is ActivityDay {
  return (
    isRecord(value) &&
    typeof value.date === 'string' &&
    typeof value.count === 'number' &&
    Number.isSafeInteger(value.count) &&
    value.count >= 0
  )
}

function isRecentSubmission(value: unknown): value is RecentSubmission {
  return (
    isRecord(value) &&
    typeof value.collection === 'string' &&
    (typeof value.createdAt === 'string' || value.createdAt === null) &&
    (typeof value.status === 'string' || value.status === null) &&
    (typeof value.formType === 'string' || value.formType === null)
  )
}

function isDashboardOverview(value: unknown): value is DashboardOverview {
  return (
    isRecord(value) &&
    Array.isArray(value.activity) &&
    value.activity.every(isActivityDay) &&
    Array.isArray(value.recentSubmissions) &&
    value.recentSubmissions.every(isRecentSubmission)
  )
}

function isOverviewProject(value: unknown): value is OverviewProject {
  return (
    isRecord(value) &&
    typeof value.title === 'string' &&
    typeof value.slug === 'string' &&
    typeof value.statusKey === 'string' &&
    isRecord(value.installationDetails) &&
    typeof value.installationDetails.location === 'string' &&
    (typeof value.installationDetails.estimatedCompletionDate === 'string' ||
      value.installationDetails.estimatedCompletionDate === null)
  )
}

function isProjectsResponse(value: unknown): value is { projects: OverviewProject[] } {
  return isRecord(value) && Array.isArray(value.projects) && value.projects.every(isOverviewProject)
}

function formatDayLabel(date: string): string {
  return new Intl.DateTimeFormat('en', { weekday: 'short' }).format(new Date(`${date}T12:00:00Z`))
}

function formatDate(value: string | null): string {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

function submissionTypeLabel(submission: RecentSubmission): string {
  if (!submission.formType) return formatCollectionName(submission.collection)
  return (
    formTypeOptions.find(([value]) => value === submission.formType)?.[1] ??
    formatCollectionName(submission.collection)
  )
}

function projectStatusStyle(status: string): string {
  switch (status) {
    case 'Completed':
      return 'border-emerald-200 bg-emerald-50 text-emerald-800'
    case 'In Progress':
      return 'border-blue-200 bg-blue-50 text-blue-800'
    case 'In Queue':
      return 'border-amber-200 bg-amber-50 text-amber-800'
    default:
      return 'border-slate-200 bg-slate-100 text-slate-700'
  }
}

function ActivityChart({ days }: { days: ActivityDay[] }) {
  const previousWeek = days.slice(0, 7)
  const currentWeek = days.slice(7, 14)
  const maxCount = Math.max(
    1,
    ...previousWeek.map((day) => day.count),
    ...currentWeek.map((day) => day.count),
  )
  const points = (week: ActivityDay[]) =>
    week
      .map((day, index) => {
        const x = 56 + index * 108
        const y = 188 - (day.count / maxCount) * 142
        return `${x},${y}`
      })
      .join(' ')

  return (
    <figure aria-labelledby="submission-activity-heading">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 id="submission-activity-heading" className="text-lg font-semibold text-slate-950">
            Submission activity
          </h3>
          <p className="text-sm text-slate-500">Daily submissions over the past two weeks</p>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium text-slate-600">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-800" />
            Last 7 days
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
            Previous 7 days
          </span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 760 250"
          role="img"
          aria-label="Daily form submissions for the last seven days compared with the previous seven days"
          className="min-w-[620px] w-full"
        >
          {[0, 1, 2, 3].map((step) => {
            const y = 188 - step * 47
            const tick = Math.round((maxCount * step) / 3)
            return (
              <g key={step}>
                <line x1="48" x2="730" y1={y} y2={y} stroke="#e2e8f0" strokeDasharray="4 5" />
                <text x="8" y={y + 4} fill="#64748b" fontSize="12">
                  {tick}
                </text>
              </g>
            )
          })}
          <polyline
            points={points(previousWeek)}
            fill="none"
            stroke="#6ee7b7"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
          />
          <polyline
            points={points(currentWeek)}
            fill="none"
            stroke="#047857"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
          />
          {currentWeek.map((day, index) => {
            const x = 56 + index * 108
            const y = 188 - (day.count / maxCount) * 142
            return (
              <g key={day.date}>
                <circle cx={x} cy={y} r="4" fill="#047857">
                  <title>{`${day.date}: ${day.count} submissions`}</title>
                </circle>
                <text x={x} y="222" fill="#64748b" fontSize="12" textAnchor="middle">
                  {formatDayLabel(day.date)}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </figure>
  )
}

export default function DashboardOverviewPage({
  collectionCounts,
  collectionsLoading,
  collectionsError,
  canViewCustomerReviews,
}: {
  collectionCounts: Record<string, number>
  collectionsLoading: boolean
  collectionsError: string
  canViewCustomerReviews: boolean
}) {
  const toast = useToast()
  const [overview, setOverview] = useState<DashboardOverview | null>(null)
  const [projects, setProjects] = useState<OverviewProject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadOverview() {
      setLoading(true)
      setError('')
      try {
        const [overviewResponse, projectsResponse] = await Promise.all([
          fetch('/api/dashboard?list=overview', {
            cache: 'no-store',
            signal: controller.signal,
          }),
          fetch('/api/dashboard/projects', {
            cache: 'no-store',
            signal: controller.signal,
          }),
        ])
        if (!overviewResponse.ok) throw new Error(await getApiError(overviewResponse))
        if (!projectsResponse.ok) throw new Error(await getApiError(projectsResponse))

        const [overviewData, projectsData]: [unknown, unknown] = await Promise.all([
          overviewResponse.json(),
          projectsResponse.json(),
        ])
        if (!isDashboardOverview(overviewData) || !isProjectsResponse(projectsData)) {
          throw new Error('The overview response was invalid.')
        }
        setOverview(overviewData)
        setProjects(projectsData.projects)
      } catch (loadError) {
        if (loadError instanceof Error && loadError.name === 'AbortError') return
        const message =
          loadError instanceof Error ? loadError.message : 'Overview data could not be loaded.'
        setError(message)
        toast.error(message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadOverview()
    return () => controller.abort()
  }, [retryCount, toast])

  const activeProjects = projects.filter((project) => project.statusKey === 'In Progress').length
  const completedProjects = projects.filter((project) => project.statusKey === 'Completed').length
  const countFor = (collection: string) => {
    const count = collectionCounts[collection]
    return typeof count === 'number' ? count.toLocaleString() : '—'
  }
  const recentProjects = [...projects]
    .sort((left, right) => {
      const priority = (status: string) =>
        status === 'In Progress' ? 0 : status === 'In Queue' ? 1 : status === 'Draft' ? 2 : 3
      return priority(left.statusKey) - priority(right.statusKey)
    })
    .slice(0, 5)

  return (
    <section className="mt-6 space-y-5" aria-busy={loading}>
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-800">
            Dashboard
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Overview
          </h2>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">
            Track project progress and customer activity.
          </p>
        </div>
        <Link
          href="/auth/dashboard/projects"
          className="inline-flex min-h-10 items-center gap-2 self-start rounded-lg border border-emerald-800/20 bg-white px-3 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50 sm:self-auto"
        >
          View projects
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </header>

      <DashboardAnalytics />

      {error ? (
        <div
          className="rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800"
          role="alert"
        >
          <p>{error}</p>
          <button
            type="button"
            onClick={() => setRetryCount((current) => current + 1)}
            className="mt-3 font-semibold underline underline-offset-2"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          {collectionsError && (
            <p
              className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800"
              role="alert"
            >
              {collectionsError}
            </p>
          )}
          <div
            className={`grid gap-3 sm:grid-cols-2 ${canViewCustomerReviews ? 'xl:grid-cols-4' : 'xl:grid-cols-3'}`}
          >
            <article className="min-h-36 rounded-2xl bg-linear-to-br from-emerald-900 to-emerald-700 p-5 text-white shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-white/85">Total projects</p>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                  <FolderKanban className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tabular-nums">
                {loading ? '—' : projects.length.toLocaleString()}
              </p>
              <p className="mt-1 text-sm text-emerald-100">
                {loading
                  ? 'Loading project status…'
                  : `${activeProjects} in progress · ${completedProjects} completed`}
              </p>
            </article>
            <article className="min-h-36 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-600">Contact submissions</p>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-emerald-800">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tabular-nums text-slate-950">
                {collectionsLoading ? '—' : countFor(COLLECTIONS.contactSubmissions)}
              </p>
              <p className="mt-1 text-sm text-slate-500">Contact form records</p>
            </article>
            <article className="min-h-36 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-600">Newsletter submissions</p>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-emerald-800">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tabular-nums text-slate-950">
                {collectionsLoading ? '—' : countFor(COLLECTIONS.newsletterSubmissions)}
              </p>
              <p className="mt-1 text-sm text-slate-500">Newsletter sign-ups</p>
            </article>
            {canViewCustomerReviews && (
              <article className="min-h-36 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-600">Customer reviews</p>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-emerald-800">
                    <Activity className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 text-3xl font-semibold tabular-nums text-slate-950">
                  {collectionsLoading ? '—' : countFor(COLLECTIONS.customerReviews)}
                </p>
                <p className="mt-1 text-sm text-slate-500">Customer review records</p>
              </article>
            )}
          </div>

          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            {overview ? (
              <ActivityChart days={overview.activity} />
            ) : (
              <div
                className="h-64 animate-pulse rounded-xl bg-slate-100"
                role="status"
                aria-label="Loading submission activity"
              />
            )}
          </section>

          <div className="grid gap-5 xl:grid-cols-2">
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
                <div>
                  <h3 className="font-semibold text-slate-950">Current projects</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Project status and expected completion
                  </p>
                </div>
                <Link
                  href="/auth/dashboard/projects"
                  className="text-xs font-semibold text-emerald-800 underline underline-offset-2"
                >
                  View all
                </Link>
              </div>
              {loading ? (
                <p className="px-5 py-8 text-sm text-slate-500" role="status">
                  Loading projects…
                </p>
              ) : recentProjects.length ? (
                <div className="divide-y divide-slate-100">
                  {recentProjects.map((project) => (
                    <div
                      key={project.slug}
                      className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {project.title}
                        </p>
                        <p className="mt-1 truncate text-sm text-slate-500">
                          {project.installationDetails.location}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold ${projectStatusStyle(project.statusKey)}`}
                        >
                          {project.statusKey}
                        </span>
                        <p className="mt-1 text-[11px] text-slate-500">
                          Due {formatDate(project.installationDetails.estimatedCompletionDate)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="px-5 py-8 text-sm text-slate-500">No projects available.</p>
              )}
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
                <div>
                  <h3 className="font-semibold text-slate-950">Recent submissions</h3>
                  <p className="mt-1 text-sm text-slate-500">Latest customer activity</p>
                </div>
                <Link
                  href={`/auth/dashboard?collection=${COLLECTIONS.contactSubmissions}`}
                  className="text-xs font-semibold text-emerald-800 underline underline-offset-2"
                >
                  View all
                </Link>
              </div>
              {loading ? (
                <p className="px-5 py-8 text-sm text-slate-500" role="status">
                  Loading submissions…
                </p>
              ) : overview?.recentSubmissions.length ? (
                <div className="divide-y divide-slate-100">
                  {overview.recentSubmissions.map((submission, index) => (
                    <Link
                      key={`${submission.collection}-${submission.createdAt ?? index}-${index}`}
                      href={`/auth/dashboard?collection=${encodeURIComponent(submission.collection)}`}
                      className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-slate-50 sm:px-5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {submissionTypeLabel(submission)}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {formatCollectionName(submission.collection)}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                          {submission.status ?? 'Received'}
                        </span>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {formatDate(submission.createdAt)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="px-5 py-8 text-sm text-slate-500">No submissions yet.</p>
              )}
            </section>
          </div>
        </>
      )}
    </section>
  )
}
