import { type Document } from "mongodb";
import { withApiLogging } from "@/lib/apiLogging";
import { getDatabase } from "@/lib/auth/database";
import { COLLECTIONS } from "@/lib/auth/collections";
import {
  getDashboardAccess,
  isDashboardAccessResponse,
  rejectLocalPreviewWrite,
} from "@/lib/auth/dashboardAccess";
import {
  getProjectTemplate,
  getProjectTemplates,
  getNewProjectTemplate,
  mergeProjectWithTemplate,
  isProjectCategory,
  isNewProjectCategory,
  type ProjectCategory,
} from "@/lib/projectManagement";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 256 * 1024;

interface StoredProject extends Document {
  slug: string;
  data: ProjectCategory;
  updated_at: Date;
  updated_by: string;
}

function jsonResponse(body: unknown, status = 200): Response {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

type ParsedProjectBody = { project: unknown } | { response: Response };

async function readProjectBody(request: Request): Promise<ParsedProjectBody> {
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return { response: jsonResponse({ error: "request_body_too_large" }, 413) };
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return { response: jsonResponse({ error: "invalid_request_body" }, 400) };
  }
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return { response: jsonResponse({ error: "request_body_too_large" }, 413) };
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return { response: jsonResponse({ error: "invalid_request_body" }, 400) };
  }
  if (!isRecord(body) || !("project" in body)) {
    return { response: jsonResponse({ error: "invalid_request_body" }, 400) };
  }
  return { project: body.project };
}

function isDuplicateKeyError(error: unknown): boolean {
  return isRecord(error) && error.code === 11000;
}

function getErrorCode(error: unknown): string {
  if (typeof error === "object" && error !== null) {
    const name = "name" in error && typeof error.name === "string" ? error.name : undefined;
    const code =
      "code" in error && (typeof error.code === "string" || typeof error.code === "number")
        ? String(error.code)
        : undefined;
    if (name && code) return `${name} (${code})`;
    if (name) return name;
    if (code) return code;
  }
  return "UNKNOWN";
}

async function getProjects(request: Request): Promise<Response> {
  const access = await getDashboardAccess(request);
  if (isDashboardAccessResponse(access)) return access.response;

  try {
    const collection = (await getDatabase()).collection<StoredProject>(COLLECTIONS.projects);
    const records = await collection.find({}).toArray();
    const recordsBySlug = new Map(records.map((record) => [record.slug, record]));
    const newProjectTemplate = getNewProjectTemplate();
    if (!newProjectTemplate) throw new Error("No project template is available.");
    const projects = getProjectTemplates().map((template) => {
      const record = recordsBySlug.get(template.slug);
      if (!record) return template;
      const project = mergeProjectWithTemplate(record.data, template);
      if (!isProjectCategory(project, template)) {
        throw new Error(`Stored project data is invalid for slug: ${template.slug}`);
      }
      return project;
    });
    const knownSlugs = new Set(getProjectTemplates().map((project) => project.slug));
    const customProjects = records
      .filter((record) => !knownSlugs.has(record.slug))
      .sort((left, right) => left.slug.localeCompare(right.slug))
      .map((record) => {
        const project = mergeProjectWithTemplate(record.data, newProjectTemplate);
        if (
          !isRecord(project) ||
          project.slug !== record.slug ||
          !isNewProjectCategory(project)
        ) {
          throw new Error(`Stored custom project data is invalid for slug: ${record.slug}`);
        }
        return project;
      });

    return jsonResponse({ projects: [...projects, ...customProjects], role: access.role });
  } catch (error) {
    const code = getErrorCode(error);
    console.error("Dashboard projects query failed.", { code });
    return jsonResponse({
      error: "service_unavailable",
      message: `Dashboard projects query failed (${code}).`,
    }, 503);
  }
}

async function updateProject(request: Request): Promise<Response> {
  const localReadOnlyResponse = rejectLocalPreviewWrite(request);
  if (localReadOnlyResponse) return localReadOnlyResponse;

  const access = await getDashboardAccess();
  if (isDashboardAccessResponse(access)) return access.response;
  if (access.role === "monitor") return jsonResponse({ error: "forbidden" }, 403);

  const parsedBody = await readProjectBody(request);
  if ("response" in parsedBody) return parsedBody.response;
  const project = parsedBody.project;
  if (!isRecord(project) || typeof project.slug !== "string") {
    return jsonResponse({ error: "invalid_request_body" }, 400);
  }

  const template = getProjectTemplate(project.slug);
  if (template) {
    if (!isProjectCategory(project, template)) {
      return jsonResponse({ error: "invalid_project_data" }, 400);
    }
  } else if (!isNewProjectCategory(project)) {
    return jsonResponse({ error: "invalid_project_data" }, 400);
  }

  try {
    const now = new Date();
    const collection = (await getDatabase()).collection<StoredProject>(COLLECTIONS.projects);
    if (!template) {
      const current = await collection.findOne({ slug: project.slug });
      if (!current) return jsonResponse({ error: "project_not_found" }, 404);
      if (
        current.slug !== project.slug ||
        !isNewProjectCategory(current.data) ||
        current.data.slug !== current.slug
      ) {
        throw new Error(`Stored custom project data is invalid for slug: ${project.slug}`);
      }
    }

    const result = await collection.updateOne(
      { slug: project.slug },
      {
        $set: {
          slug: project.slug,
          data: project,
          updated_at: now,
          updated_by: access.userId,
        },
      },
      { upsert: Boolean(template) },
    );
    if (!template && result.matchedCount === 0) {
      return jsonResponse({ error: "project_not_found" }, 404);
    }

    return jsonResponse({ project });
  } catch (error) {
    console.error("Dashboard project update failed.", {
      slug: project.slug,
      code: getErrorCode(error),
    });
    return jsonResponse({ error: "service_unavailable" }, 503);
  }
}

async function createProject(request: Request): Promise<Response> {
  const localReadOnlyResponse = rejectLocalPreviewWrite(request);
  if (localReadOnlyResponse) return localReadOnlyResponse;

  const access = await getDashboardAccess();
  if (isDashboardAccessResponse(access)) return access.response;
  if (access.role === "monitor") return jsonResponse({ error: "forbidden" }, 403);

  const parsedBody = await readProjectBody(request);
  if ("response" in parsedBody) return parsedBody.response;
  if (!isNewProjectCategory(parsedBody.project)) {
    return jsonResponse({ error: "invalid_project_data" }, 400);
  }
  const project = parsedBody.project;
  if (getProjectTemplate(project.slug)) {
    return jsonResponse({ error: "project_slug_already_exists" }, 409);
  }

  try {
    await (await getDatabase())
      .collection<StoredProject>(COLLECTIONS.projects)
      .insertOne({
        slug: project.slug,
        data: project,
        updated_at: new Date(),
        updated_by: access.userId,
      });
    return jsonResponse({ project }, 201);
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      return jsonResponse({ error: "project_slug_already_exists" }, 409);
    }
    console.error("Dashboard project creation failed.", {
      slug: project.slug,
      code: getErrorCode(error),
    });
    return jsonResponse({ error: "service_unavailable" }, 503);
  }
}

export const GET = withApiLogging(getProjects);
export const PATCH = withApiLogging(updateProject);
export const POST = withApiLogging(createProject);
