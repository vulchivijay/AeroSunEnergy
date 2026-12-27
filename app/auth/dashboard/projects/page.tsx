'use client'

import { Fragment, useEffect, useState, type FormEvent } from 'react'
import { Pencil, Plus, Save, X } from 'lucide-react'
import { useToast } from '@/app/components/ui/ToastContext'
import { getApiError, isRecord, type DashboardRole } from '@/app/auth/dashboard/DashboardDataUtils'
import {
  getProjectTemplate,
  getProjectTemplates,
  createProjectDraft,
  isProjectCategory,
  isNewProjectCategory,
  isProjectStatus,
  projectStatuses,
  type ProjectCategory,
  type ProjectStatus,
} from '@/lib/projectManagement'

type ProjectsResponse = {
  projects: ProjectCategory[]
  role: DashboardRole
}

function isDashboardRole(value: unknown): value is DashboardRole {
  return value === 'admin' || value === 'operator' || value === 'monitor'
}

function isDashboardProject(value: unknown): value is ProjectCategory {
  if (!isRecord(value) || typeof value.slug !== 'string') return false
  const template = getProjectTemplate(value.slug)
  return template ? isProjectCategory(value, template) : isNewProjectCategory(value)
}

function isProjectsResponse(value: unknown): value is ProjectsResponse {
  if (
    !isRecord(value) ||
    !Array.isArray(value.projects) ||
    value.projects.length < getProjectTemplates().length ||
    !isDashboardRole(value.role)
  ) {
    return false
  }

  const slugs = new Set<string>()
  const validProjects = value.projects.every((project) => {
    if (!isDashboardProject(project) || slugs.has(project.slug)) return false
    slugs.add(project.slug)
    return true
  })
  return validProjects && getProjectTemplates().every((project) => slugs.has(project.slug))
}

function statusStyle(status: ProjectStatus): string {
  switch (status) {
    case 'Completed':
      return 'border-emerald-200 bg-emerald-50 text-emerald-800'
    case 'In Progress':
      return 'border-blue-200 bg-blue-50 text-blue-800'
    case 'In Queue':
      return 'border-amber-200 bg-amber-50 text-amber-800'
    case 'Draft':
      return 'border-slate-200 bg-slate-100 text-slate-700'
  }
}

export default function DashboardProjectsPage() {
  const toast = useToast()
  const [projects, setProjects] = useState<ProjectCategory[]>([])
  const [role, setRole] = useState<DashboardRole>('monitor')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const [editingSlug, setEditingSlug] = useState<string | null>(null)
  const [editJson, setEditJson] = useState('')
  const [editingStatus, setEditingStatus] = useState<ProjectStatus>('Draft')
  const [isCreating, setIsCreating] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadProjects() {
      setLoading(true)
      setError('')
      try {
        const response = await fetch('/api/dashboard/projects', {
          cache: 'no-store',
          signal: controller.signal,
        })
        if (!response.ok) throw new Error(await getApiError(response))

        const result: unknown = await response.json()
        if (!isProjectsResponse(result)) {
          throw new Error('Projects could not be loaded.')
        }
        setProjects(result.projects)
        setRole(result.role)
      } catch (loadError) {
        if (loadError instanceof Error && loadError.name === 'AbortError') return
        const message =
          loadError instanceof Error ? loadError.message : 'Projects could not be loaded.'
        setError(message)
        toast.error(message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    void loadProjects()
    return () => controller.abort()
  }, [reloadKey, toast])

  function startEditing(project: ProjectCategory) {
    if (!isProjectStatus(project.statusKey)) {
      toast.error('This project has an unsupported status.')
      return
    }
    setIsCreating(false)
    setEditingSlug(project.slug)
    setEditJson(JSON.stringify(project, null, 2))
    setEditingStatus(project.statusKey)
  }

  function startCreating() {
    const baseSlug = `new-project-${Date.now()}`
    let slug = baseSlug
    let suffix = 2
    while (projects.some((project) => project.slug === slug)) {
      slug = `${baseSlug}-${suffix}`
      suffix += 1
    }

    const project = createProjectDraft(slug)
    setProjects((current) => [...current, project])
    setEditingSlug(slug)
    setEditJson(JSON.stringify(project, null, 2))
    setEditingStatus('Draft')
    setIsCreating(true)
  }

  function cancelEditing() {
    if (isCreating && editingSlug) {
      setProjects((current) => current.filter((project) => project.slug !== editingSlug))
    }
    setEditingSlug(null)
    setEditJson('')
    setIsCreating(false)
  }

  async function saveProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!editingSlug) return

    let parsed: unknown
    try {
      parsed = JSON.parse(editJson)
    } catch {
      toast.error('Enter valid JSON before saving.')
      return
    }
    if (!isRecord(parsed)) {
      toast.error('Project details must be a JSON object.')
      return
    }

    const project = {
      ...parsed,
      status: editingStatus,
      statusKey: editingStatus,
    }
    if (!isDashboardProject(project)) {
      toast.error('Check the project fields and date formats, then try again.')
      return
    }

    setSaving(true)
    try {
      const response = await fetch('/api/dashboard/projects', {
        method: isCreating ? 'POST' : 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ project }),
      })
      if (!response.ok) throw new Error(await getApiError(response))

      const result: unknown = await response.json()
      if (!isRecord(result)) {
        throw new Error('The updated project response was invalid.')
      }
      const updatedProject = result.project
      if (!isDashboardProject(updatedProject)) {
        throw new Error('The updated project response was invalid.')
      }

      setProjects((current) =>
        current.map((item) => (item.slug === project.slug ? updatedProject : item)),
      )
      setEditingSlug(null)
      setEditJson('')
      setIsCreating(false)
      toast.success(isCreating ? 'Project added.' : 'Project saved.')
    } catch (saveError) {
      toast.error(
        saveError instanceof Error ? saveError.message : 'The project could not be saved.',
      )
    } finally {
      setSaving(false)
    }
  }

  const canEdit = role === 'admin' || role === 'operator'

  return (
    <main className="min-h-screen bg-[#f7f8f6] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1600px]">
        <header className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">
              Project management
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Projects
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
              Review project status and details. Open a project’s details to view all page data.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {loading && (
              <p className="text-sm font-medium text-slate-500" role="status">
                Loading projects…
              </p>
            )}
            {canEdit && (
              <button
                type="button"
                onClick={startCreating}
                disabled={saving || editingSlug !== null}
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-emerald-800 px-4 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add project
              </button>
            )}
          </div>
        </header>

        {error ? (
          <section
            className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-900"
            role="alert"
          >
            <p className="text-sm">{error}</p>
            <button
              type="button"
              onClick={() => setReloadKey((current) => current + 1)}
              className="mt-3 font-semibold underline underline-offset-2"
            >
              Retry
            </button>
          </section>
        ) : !loading && projects.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
            No projects are available.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="min-w-225 w-full text-left text-sm text-slate-800">
              <thead className="bg-slate-100 text-sm font-bold uppercase tracking-wide text-slate-600">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Project
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Location
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Capacity
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Final price
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Est. completion
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {projects.map((project) => {
                  const status =
                    projectStatuses.find((candidate) => candidate === project.statusKey) ?? 'Draft'
                  const isEditing = editingSlug === project.slug

                  return (
                    <Fragment key={project.slug}>
                      <tr className="align-top even:bg-slate-50/60">
                        <td className="max-w-[20rem] px-4 py-4">
                          <p className="font-semibold text-slate-950">{project.title}</p>
                          <p className="mt-1 text-sm text-slate-500">
                            {project.installationDetails.projectName}
                          </p>
                          <details className="mt-3">
                            <summary className="cursor-pointer text-sm font-semibold text-emerald-800 underline underline-offset-2">
                              All project data
                            </summary>
                            <pre className="mt-2 max-h-96 overflow-auto rounded-lg bg-slate-950 p-3 text-left text-sm leading-5 text-slate-100">
                              {JSON.stringify(project, null, 2)}
                            </pre>
                          </details>
                        </td>
                        <td className="max-w-[18rem] px-4 py-4 text-slate-700">
                          {project.installationDetails.location}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4">
                          {project.installationDetails.systemCapacity}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex rounded-full border px-3 py-1 text-sm font-bold ${statusStyle(status)}`}
                          >
                            {status}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 font-semibold">
                          {project.installationDetails.finalPrice}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4">
                          {project.installationDetails.estimatedCompletionDate}
                        </td>
                        <td className="px-4 py-4">
                          {canEdit && (
                            <button
                              type="button"
                              onClick={() => (isEditing ? cancelEditing() : startEditing(project))}
                              disabled={saving || (editingSlug !== null && !isEditing)}
                              aria-label={`${isEditing ? 'Cancel editing' : 'Edit'} ${project.title}`}
                              className="inline-flex min-h-9 items-center gap-2 rounded-full border border-emerald-200 px-3 text-sm font-bold text-emerald-900 transition hover:bg-emerald-50"
                            >
                              {isEditing ? (
                                <X className="h-4 w-4" aria-hidden="true" />
                              ) : (
                                <Pencil className="h-4 w-4" aria-hidden="true" />
                              )}
                              {isEditing ? 'Cancel' : 'Edit'}
                            </button>
                          )}
                        </td>
                      </tr>
                      {isEditing && (
                        <tr className="bg-emerald-50/60">
                          <td colSpan={7} className="p-4 sm:p-6">
                            <form
                              onSubmit={(event) => void saveProject(event)}
                              className="space-y-4"
                            >
                              <div className="max-w-sm">
                                <label className="grid gap-2 text-sm font-semibold text-slate-800">
                                  Project status
                                  <select
                                    value={editingStatus}
                                    onChange={(event) => {
                                      if (isProjectStatus(event.target.value)) {
                                        setEditingStatus(event.target.value)
                                      }
                                    }}
                                    className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
                                  >
                                    {projectStatuses.map((statusOption) => (
                                      <option key={statusOption} value={statusOption}>
                                        {statusOption}
                                      </option>
                                    ))}
                                  </select>
                                </label>
                              </div>
                              <label className="grid gap-2 text-sm font-semibold text-slate-800">
                                Full project data (JSON)
                                {isCreating && (
                                  <span className="font-normal text-slate-600">
                                    Complete the project details and dates before saving. New
                                    dashboard projects use a unique lowercase slug.
                                  </span>
                                )}
                                <textarea
                                  value={editJson}
                                  onChange={(event) => setEditJson(event.target.value)}
                                  rows={18}
                                  spellCheck={false}
                                  className="w-full rounded-xl border border-slate-300 bg-white p-4 font-mono text-sm leading-5 text-slate-900 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
                                  aria-label={`Edit all data for ${project.title}`}
                                />
                              </label>
                              <div className="flex flex-wrap gap-2">
                                <button
                                  type="submit"
                                  disabled={saving}
                                  className="inline-flex min-h-10 items-center gap-2 rounded-full bg-emerald-800 px-4 text-sm font-bold text-white transition hover:bg-emerald-900 disabled:cursor-wait disabled:opacity-60"
                                >
                                  <Save className="h-4 w-4" aria-hidden="true" />
                                  {saving ? 'Saving…' : 'Save changes'}
                                </button>
                                <button
                                  type="button"
                                  disabled={saving}
                                  onClick={cancelEditing}
                                  className="min-h-10 rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
                                >
                                  Cancel
                                </button>
                              </div>
                            </form>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}
