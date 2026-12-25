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

function matchesProjectShape(value: unknown, template: unknown, fieldName = ""): boolean {
  if (value === null && (/date$/i.test(fieldName) || /^time$/i.test(fieldName))) return true;
  if (template === null) {
    return value === null || typeof value === "string" || typeof value === "number";
  }
  if (Array.isArray(template)) {
    if (!Array.isArray(value)) return false;
    return template.length === 0
      ? value.every(isJsonValue)
      : value.every((item) => matchesProjectShape(item, template[0], fieldName));
  }
  if (isRecord(template)) {
    if (!isRecord(value)) return false;
    const templateKeys = Object.keys(template);
    const valueKeys = Object.keys(value);
    return (
      templateKeys.length === valueKeys.length &&
      templateKeys.every(
        (key) => key in value && matchesProjectShape(value[key], template[key], key),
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

function isDayFirstDate(value: string): boolean {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value);
  if (!match) return false;
  const [, day, month, year] = match;
  const parsed = new Date(`${year}-${month}-${day}T00:00:00.000Z`);
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === `${year}-${month}-${day}`
  );
}

function hasValidDates(value: unknown, fieldName = ""): boolean {
  if (typeof value === "string" && /date$/i.test(fieldName)) {
    return isIsoDate(value) || isDayFirstDate(value);
  }
  if (Array.isArray(value)) return value.every((item) => hasValidDates(item, fieldName));
  if (!isRecord(value)) return true;

  return Object.entries(value).every(([key, nestedValue]) =>
    nestedValue === null && /date$/i.test(key)
      ? true
      : hasValidDates(nestedValue, key),
  );
}

function mergeWithTemplate(value: unknown, template: unknown): unknown {
  if (Array.isArray(value) && Array.isArray(template)) {
    return template.length === 0
      ? value
      : value.map((item) => mergeWithTemplate(item, template[0]));
  }
  if (!isRecord(value) || !isRecord(template)) return value;

  return Object.fromEntries(
    Object.entries(template).map(([key, templateValue]) => [
      key,
      Object.prototype.hasOwnProperty.call(value, key)
        ? mergeWithTemplate(value[key], templateValue)
        : structuredClone(templateValue),
    ]),
  );
}

export function mergeProjectWithTemplate(
  value: unknown,
  template: ProjectCategory,
): unknown {
  return mergeWithTemplate(value, template);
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
    isProjectCategoryData(value, template) &&
    isRecord(value) &&
    value.slug === template.slug &&
    isRecord(value.installationDetails) &&
    value.installationDetails.projectNumber === template.installationDetails.projectNumber
  );
}

export function isProjectCategoryData(
  value: unknown,
  template: ProjectCategory,
): value is ProjectCategory {
  return (
    matchesProjectShape(value, template) &&
    isRecord(value) &&
    isProjectStatus(value.statusKey) &&
    value.status === value.statusKey &&
    hasValidDates(value) &&
    hasValidTimeline(value, template)
  );
}

export function isNewProjectCategory(value: unknown): value is ProjectCategory {
  const template = getNewProjectTemplate();
  return (
    !!template &&
    isProjectCategoryData(value, template) &&
    isRecord(value) &&
    typeof value.slug === "string" &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug) &&
    value.slug.length <= 80 &&
    isRecord(value.installationDetails) &&
    value.installationDetails.projectNumber === null
  );
}

export function getNewProjectTemplate(): ProjectCategory | undefined {
  return getProjectTemplates().find(
    (project) => project.installationDetails.projectNumber === null,
  );
}

export function createProjectDraft(slug: string): ProjectCategory {
  const template = getNewProjectTemplate();
  if (!template) throw new Error("No project template is available.");

  const project = structuredClone(template);
  const today = new Date().toISOString().slice(0, 10);
  project.title = "New Project";
  project.slug = slug;
  project.status = "Draft";
  project.statusKey = "Draft";
  project.description = "";
  project.outcomes = [];

  const details = project.installationDetails;
  details.projectNumber = null;
  details.projectName = "New Project";
  details.location = "";
  details.systemCapacity = "";
  details.systemType = "";
  details.marketPrice = "";
  details.finalPrice = "";
  details.estimatedCompletionDate = today;
  details.actualCompletionDate = null;
  details.subsidy = {
    applied: false,
    amount: "",
    registeredDate: null,
  };
  details.finance = {
    applied: false,
    lender: "",
    loanAmount: "",
    interestRate: "",
    tenure: "",
    monthlyEmi: "",
    initialCreditDate: today,
    initialCreditAmount: "",
  };
  details.materials = [];
  details.photos = [];
  details.timeline = details.timeline.map(() => ({
    date: null,
    duration: "0",
    status: "notApplicable",
  }));
  project.seo = {
    ...project.seo,
    title: "",
    description: "",
    keywords: [],
    canonical: `/projects/${slug}`,
    openGraphTitle: "",
    openGraphImage: "",
    robots: { index: false, follow: false },
  };

  return project;
}

export function getProjectTemplate(slug: string): ProjectCategory | undefined {
  return projectData.projectCategories.find((project) => project.slug === slug);
}

export function getProjectTemplates(): ProjectCategory[] {
  return projectData.projectCategories;
}
