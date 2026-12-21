export function isLocalDashboardReadOnlyPreview(host: string | null): boolean {
  return (
    process.env.NODE_ENV === "development" &&
    process.env.AEROSUN_LOCAL_DASHBOARD_READ_ONLY === "true" &&
    host?.toLowerCase() === "localhost:3000"
  );
}
