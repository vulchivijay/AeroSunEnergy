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
  isProjectCategory,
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
    const records = await collection
      .find({ slug: { $in: getProjectTemplates().map((project) => project.slug) } })
      .toArray();
    const recordsBySlug = new Map(records.map((record) => [record.slug, record]));
    const projects = getProjectTemplates().map((template) => {
      const record = recordsBySlug.get(template.slug);
      if (!record) return template;
      if (!isProjectCategory(record.data, template)) {
        throw new Error(`Stored project data is invalid for slug: ${template.slug}`);
      }
      return record.data;
    });

    return jsonResponse({ projects, role: access.role });
  } catch (error) {
    console.error("Dashboard projects query failed.", { code: getErrorCode(error) });
    return jsonResponse({ error: "service_unavailable" }, 503);
  }
}

async function updateProject(request: Request): Promise<Response> {
  const localReadOnlyResponse = rejectLocalPreviewWrite(request);
  if (localReadOnlyResponse) return localReadOnlyResponse;

  const access = await getDashboardAccess();
  if (isDashboardAccessResponse(access)) return access.response;
  if (access.role === "monitor") return jsonResponse({ error: "forbidden" }, 403);

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: "request_body_too_large" }, 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ error: "invalid_request_body" }, 400);
  }
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return jsonResponse({ error: "request_body_too_large" }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: "invalid_request_body" }, 400);
  }
  if (!isRecord(body) || !isRecord(body.project) || typeof body.project.slug !== "string") {
    return jsonResponse({ error: "invalid_request_body" }, 400);
  }

  const template = getProjectTemplate(body.project.slug);
  if (!template || !isProjectCategory(body.project, template)) {
    return jsonResponse({ error: "invalid_project_data" }, 400);
  }

  try {
    const now = new Date();
    await (await getDatabase())
      .collection<StoredProject>(COLLECTIONS.projects)
      .updateOne(
        { slug: template.slug },
        {
          $set: {
            slug: template.slug,
            data: body.project,
            updated_at: now,
            updated_by: access.userId,
          },
        },
        { upsert: true },
      );

    return jsonResponse({ project: body.project });
  } catch (error) {
    console.error("Dashboard project update failed.", {
      slug: template.slug,
      code: getErrorCode(error),
    });
    return jsonResponse({ error: "service_unavailable" }, 503);
  }
}

export const GET = withApiLogging(getProjects);
export const PATCH = withApiLogging(updateProject);
