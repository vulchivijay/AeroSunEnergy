import projectData from "@/public/locales/en/projects.json";

export type ProjectCategory = (typeof projectData.projectCategories)[number];

export const projectStatuses = [
  "In Queue",
  "In Progress",
  "Completed",
  "Draft",
] as const;

const projectStageStatuses = ["completed", "inProgress", "upcoming", "notApplicable"];

export type ProjectStatus = (typeof projectStatuses)[number];

export function isProjectStatus(value: unknown): value is ProjectStatus {
  return typeof value === "string" && projectStatuses.some((status) => status === value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isJsonValue(value: unknown): boolean {
  if (
    value === null ||
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return true;
  }
  if (Array.isArray(value)) return value.every(isJsonValue);
  return isRecord(value) && Object.values(value).every(isJsonValue);
}

function matchesProjectShape(value: unknown, template: unknown): boolean {
  if (template === null) {
    return value === null || typeof value === "string" || typeof value === "number";
  }
  if (Array.isArray(template)) {
    if (!Array.isArray(value)) return false;
    return template.length === 0
      ? value.every(isJsonValue)
      : value.every((item) => matchesProjectShape(item, template[0]));
  }
  if (isRecord(template)) {
    if (!isRecord(value)) return false;
    const templateKeys = Object.keys(template);
    const valueKeys = Object.keys(value);
    return (
      templateKeys.length === valueKeys.length &&
      templateKeys.every(
        (key) => key in value && matchesProjectShape(value[key], template[key]),
      )
    );
  }
  return typeof value === typeof template;
}

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function hasValidDates(value: unknown, fieldName = ""): boolean {
  if (typeof value === "string" && /date$/i.test(fieldName)) {
    return isIsoDate(value);
  }
  if (Array.isArray(value)) return value.every((item) => hasValidDates(item, fieldName));
  if (!isRecord(value)) return true;

  return Object.entries(value).every(([key, nestedValue]) =>
    nestedValue === null && /date$/i.test(key)
      ? true
      : hasValidDates(nestedValue, key),
  );
}

function hasValidTimeline(value: unknown, template: ProjectCategory): boolean {
  if (!isRecord(value) || !isRecord(value.installationDetails)) return false;
  const timeline = value.installationDetails.timeline;
  return (
    Array.isArray(timeline) &&
    timeline.length === template.installationDetails.timeline.length &&
    timeline.every((stage) => {
      if (!isRecord(stage) || typeof stage.duration !== "string") return false;
      const duration = Number(stage.duration);
      return (
        projectStageStatuses.some((status) => status === stage.status) &&
        /^\d+$/.test(stage.duration) &&
        Number.isSafeInteger(duration) &&
        duration >= 0
      );
    })
  );
}

export function isProjectCategory(
  value: unknown,
  template: ProjectCategory,
): value is ProjectCategory {
  return (
    matchesProjectShape(value, template) &&
    isRecord(value) &&
    value.slug === template.slug &&
    isProjectStatus(value.statusKey) &&
    value.status === value.statusKey &&
    hasValidDates(value) &&
    hasValidTimeline(value, template) &&
    isRecord(value.installationDetails) &&
    value.installationDetails.projectNumber === template.installationDetails.projectNumber
  );
}

export function getProjectTemplate(slug: string): ProjectCategory | undefined {
  return projectData.projectCategories.find((project) => project.slug === slug);
}

export function getProjectTemplates(): ProjectCategory[] {
  return projectData.projectCategories;
}
