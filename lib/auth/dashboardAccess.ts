import { getSessionToken, getSessionUser } from "./session";
import { isLocalDashboardReadOnlyPreview } from "./localDashboardPreview";

export type DashboardRole = "admin" | "operator" | "monitor";
export type DashboardAccess =
  | { role: DashboardRole; userId: string }
  | { response: Response };

function unauthorizedResponse(status: number, error: string): Response {
  return Response.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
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

export async function getDashboardAccess(
  localReadOnlyRequest?: Request,
): Promise<DashboardAccess> {
  if (
    localReadOnlyRequest &&
    isLocalDashboardReadOnlyPreview(localReadOnlyRequest.headers.get("host"))
  ) {
    return { role: "monitor", userId: "local-readonly" };
  }

  const token = await getSessionToken();
  if (!token) return { response: unauthorizedResponse(401, "unauthorized") };

  try {
    const user = await getSessionUser(token);
    if (!user) return { response: unauthorizedResponse(401, "unauthorized") };
    return { role: user.role, userId: user.id };
  } catch (error) {
    console.error("Dashboard API authentication check failed.", getErrorCode(error));
    return { response: unauthorizedResponse(503, "service_unavailable") };
  }
}

export function rejectLocalPreviewWrite(request: Request): Response | null {
  return isLocalDashboardReadOnlyPreview(request.headers.get("host"))
    ? unauthorizedResponse(403, "read_only")
    : null;
}

export function isDashboardAccessResponse(
  value: DashboardAccess,
): value is { response: Response } {
  return "response" in value;
}
