import { readdir } from "node:fs/promises";
import { join } from "node:path";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CalendarDays,
  CircleCheck,
  Clock3,
  Images,
  MapPin,
  PackageCheck,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRequestTranslations } from "@/lib/serverLocale";
import type { Translations } from "@/lib/LocaleContext";
import OptimizedImage from "@/app/components/ui/OptimizedImage";
import projectData from "@/public/locales/en/projects.json";

type InstallationLabels =
  Translations["projectsPage"]["labels"]["installationDetails"];
type ProjectCategory = typeof projectData.projectCategories[number];
type ProjectDetails = ProjectCategory["installationDetails"];
type ProjectPhoto = ProjectDetails["photos"][number];
type ProjectImage = ProjectPhoto & { kind: "image" };
type ProjectVideo = { src: string; alt: string; caption: string; kind: "video" };
type ProjectMedia = ProjectImage | ProjectVideo;

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function generateStaticParams() {
  return projectData.projectCategories.map(({ slug }) => ({ slug }));
}

function formatDate(value: string | null, fallback: string) {
  if (!value) return fallback;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error(`Invalid project date: ${value}`);
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new Error(`Invalid project date: ${value}`);
  }

  return dateFormatter.format(date);
}

function getStagePresentation(status: string, labels: InstallationLabels) {
  switch (status) {
    case "completed":
      return {
        label: labels.stageStatus.completed,
        badge: "border-blue-200 bg-blue-50 text-blue-800",
        marker: "bg-blue-600 text-white",
      };
    case "inProgress":
      return {
        label: labels.stageStatus.inProgress,
        badge: "border-amber-200 bg-amber-50 text-amber-800",
        marker: "bg-amber-500 text-white",
      };
    case "upcoming":
      return {
        label: labels.stageStatus.upcoming,
        badge: "border-violet-200 bg-violet-50 text-violet-800",
        marker: "bg-violet-200 text-violet-900",
      };
    case "notApplicable":
      return {
        label: labels.stageStatus.notApplicable,
        badge: "border-slate-200 bg-slate-100 text-slate-600",
        marker: "bg-slate-200 text-slate-600",
      };
    default:
      throw new Error(`Unknown project stage status: ${status}`);
  }
}

async function getProjectMedia(details: ProjectDetails): Promise<ProjectMedia[]> {
  if (details.projectNumber === null) {
    return details.photos.map((photo) => ({ ...photo, kind: "image" }));
  }

  const projectDirectory = join(
    process.cwd(),
    "public",
    "images",
    "projects",
    String(details.projectNumber),
  );
  const entries = await readdir(projectDirectory, { withFileTypes: true });
  const mediaFiles = entries
    .filter(
      (entry) =>
        entry.isFile() &&
        /\.(avif|gif|jpe?g|png|webp|mp4|webm|ogv|ogg)$/i.test(entry.name),
    )
    .sort((left, right) =>
      left.name.localeCompare(right.name, undefined, { numeric: true }),
    );

  if (mediaFiles.length === 0) {
    throw new Error(`No project media found in ${projectDirectory}`);
  }

  const configuredPhotos = new Map(
    details.photos.map((photo) => [photo.src, photo]),
  );

  return mediaFiles.map((file, index) => {
    const src = `/images/projects/${details.projectNumber}/${file.name}`;
    if (/\.(mp4|webm|ogv|ogg)$/i.test(file.name)) {
      const caption = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
      return {
        src,
        alt: `${caption} video for project ${details.projectNumber}`,
        caption,
        kind: "video",
      };
    }

    return {
      ...(configuredPhotos.get(src) ?? {
        src,
        alt: `Installation image ${index + 1} for project ${details.projectNumber}`,
        caption: `Project ${details.projectNumber} image ${index + 1}`,
        imageType: "projectPhoto" as const,
      }),
      kind: "image",
    };
  });
}

function DetailValue({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </dt>
      <dd className="mt-1 wrap-break-word text-sm font-semibold leading-6 text-slate-900">
        {value}
      </dd>
    </div>
  );
}

export default async function ProjectCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const translations = await getRequestTranslations();
  const { statusMeta, labels, projectCategories: localizedCategories } =
    translations.projectsPage;
  const projectRecord = projectData.projectCategories.find(
    (category) => category.slug === slug,
  );

  if (!projectRecord) notFound();

  const project =
    localizedCategories?.find((category) => category.slug === slug) ??
    projectRecord;

  const details = project.installationDetails;
  const detailLabels = labels.installationDetails;
  const applicationTracking =
    "applicationTracking" in details ? details.applicationTracking : null;
  const galleryMedia = await getProjectMedia(details);
  const totalDurationDays = details.timeline.reduce((total, stage) => {
    if (stage.status === "notApplicable") return total;

    const duration = Number(stage.duration);
    if (!Number.isSafeInteger(duration) || duration < 0) {
      throw new Error(`Invalid project stage duration for slug: ${slug}`);
    }

    return total + duration;
  }, 0);
  const heroImage = galleryMedia.find((media): media is ProjectImage => media.kind === "image");
  const localizedStatus = Object.entries(statusMeta).find(
    ([statusKey]) => statusKey === project.statusKey,
  );

  if (!localizedStatus) notFound();
  if (details.timeline.length !== detailLabels.timelineStages.length) {
    throw new Error(`Project timeline data is incomplete for slug: ${slug}`);
  }

  const [statusKey, status] = localizedStatus;
  const statusTone =
    statusKey === "In Queue"
      ? "border-amber-200 bg-amber-50 text-amber-900"
      : statusKey === "Completed"
        ? "border-violet-200 bg-violet-50 text-violet-900"
        : "border-blue-200 bg-blue-50 text-blue-900";

  return (
    <>
      <header className="relative isolate overflow-hidden bg-[#0b1528] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_82%_12%,rgba(251,191,36,0.18),transparent_30%),radial-gradient(ellipse_at_8%_94%,rgba(16,124,99,0.28),transparent_38%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-9 lg:px-10 lg:py-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/6 px-4 text-sm font-semibold text-slate-100 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {labels.projectOverview}
            </Link>
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-bold uppercase tracking-wide ${statusTone}`}
            >
              {status.label}
            </span>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
            <section className="relative flex flex-col justify-center overflow-hidden rounded-4xl border border-white/10 bg-white/4.5 p-6 sm:p-9 lg:p-11">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/10"
              >
                <div className="absolute inset-8 rounded-full border border-white/10" />
                <div className="absolute inset-16 rounded-full border border-white/10" />
              </div>
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                  {details.projectName}
                </p>
                <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.06] tracking-tight! text-white sm:text-5xl lg:text-6xl">
                  {project.title}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                  {project.description}
                </p>
                <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-slate-100">
                  <Clock3 className="h-5 w-5 shrink-0 text-amber-200" aria-hidden="true" />
                  <span>{detailLabels.projectDuration}</span>
                  <span className="font-bold text-white">
                    {totalDurationDays}{" "}
                    {totalDurationDays === 1 ? detailLabels.day : detailLabels.days}
                  </span>
                </div>
              </div>
            </section>

            <div className="relative isolate min-h-88 overflow-hidden rounded-4xl border border-white/10 bg-[#163a41] shadow-[0_28px_80px_rgba(0,0,0,0.28)] sm:min-h-104">
              {heroImage ? (
                <OptimizedImage
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 overflow-hidden bg-[linear-gradient(145deg,#173b42_0%,#102d35_48%,#101735_100%)]"
                >
                  <div className="absolute -right-20 -top-16 h-80 w-80 rounded-full border border-emerald-100/20" />
                  <div className="absolute -right-4 top-0 h-64 w-64 rounded-full border border-emerald-100/15" />
                  <div className="absolute right-12 top-16 h-40 w-40 rounded-full border border-amber-100/20" />
                  <div className="absolute bottom-0 left-0 h-1/2 w-full bg-linear-to-t from-[#0b1528]/80 to-transparent" />
                  <Zap className="absolute right-12 top-1/2 h-20 w-20 -translate-y-1/2 text-amber-200/80 sm:right-20 sm:h-28 sm:w-28" aria-hidden="true" />
                </div>
              )}
              <div className="absolute inset-0 bg-linear-to-t from-[#0b1528]/95 via-[#0b1528]/20 to-[#0b1528]/10" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="flex items-center gap-3 text-amber-200">
                  <Zap className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <p className="text-xs font-bold uppercase tracking-[0.18em]">
                    {detailLabels.capacity}
                  </p>
                </div>
                <p className="mt-2 text-3xl font-bold leading-tight tracking-tight! text-white sm:text-4xl">
                  {details.systemCapacity}
                </p>
                <div className="mt-5 flex items-start gap-3 border-t border-white/20 pt-4 text-sm leading-6 text-slate-200">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-200" aria-hidden="true" />
                  <span>{details.location}</span>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 rounded-2xl border border-amber-200/20 bg-amber-100/6 px-4 py-3 text-sm leading-6 text-amber-50/90">
            {detailLabels.demoNotice}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-6 px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-bold tracking-tight! text-slate-950 sm:text-2xl">
              {detailLabels.snapshotTitle}
            </h2>
          </div>
          <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            <DetailValue label={detailLabels.projectStatus} value={status.label} />
            <DetailValue label={detailLabels.location} value={details.location} />
            <DetailValue label={detailLabels.capacity} value={details.systemCapacity} />
            <DetailValue label={detailLabels.systemType} value={details.systemType} />
            <DetailValue
              label={detailLabels.estimatedCompletion}
              value={formatDate(details.estimatedCompletionDate, detailLabels.notScheduled)}
            />
            <DetailValue
              label={detailLabels.actualCompletion}
              value={formatDate(details.actualCompletionDate, detailLabels.notYetCompleted)}
            />
          </dl>
        </section>

        {applicationTracking && (
          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-bold tracking-tight! text-slate-950 sm:text-2xl">
              {applicationTracking.title}
            </h2>
            <div className="mt-7 overflow-x-auto pb-3">
              <ol
                className="relative grid w-max grid-cols-[repeat(15,175px)] before:absolute before:left-8 before:right-8 before:top-5 before:h-px before:bg-slate-300"
                aria-label="Application progress"
              >
                {applicationTracking.stages.map((stage, index) => {
                  const pendingStatuses = [
                    "Pending",
                    "लंबित",
                    "పెండింగ్",
                    "நிலுவையில்",
                    "ಬಾಕಿ ಇದೆ",
                    "തീർച്ചപ്പെടുത്തിയിട്ടില്ല",
                  ];
                  const completed = !pendingStatuses.includes(stage.status);
                  const inspectionPending =
                    pendingStatuses.includes(stage.status) &&
                    ["Inspection", "निरीक्षण", "తనిఖీ", "ஆய்வு", "ತನಿಖೆ", "ഇൻസ്പെക്ഷൻ"].includes(stage.title);
                  const isGreenPending =
                    stage.status === "Pending" && index <= 10;

                  return (
                    <li key={`${stage.title}-${stage.actor}-${index}`} className="relative min-w-0 px-2 text-center">
                      <span
                        className={`relative z-10 mx-auto flex h-10 w-10 items-center justify-center rounded-full border-4 border-white ${
                          completed
                            ? "bg-[#21a84b] text-white shadow-[0_4px_12px_rgba(33,168,75,0.28)]"
                            : inspectionPending
                              ? "bg-[#54a7d9] text-white shadow-[0_4px_12px_rgba(84,167,217,0.28)]"
                              : isGreenPending
                                ? "bg-[#21a84b] text-white shadow-[0_4px_12px_rgba(33,168,75,0.28)]"
                                : "bg-slate-300 text-slate-600"
                        }`}
                        aria-hidden="true"
                      >
                        {completed ? (
                          <CircleCheck className="h-5 w-5" strokeWidth={2.2} />
                        ) : (
                          <span className="h-2 w-2 rounded-full bg-current" />
                        )}
                      </span>
                      <div className="mt-3 min-h-28">
                        <h3 className="text-sm font-bold leading-5 text-slate-950">
                          {stage.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium leading-4 text-slate-500">
                          ({stage.actor})
                        </p>
                        <p className="mt-2 text-xs font-semibold leading-4 text-slate-700">
                          {stage.status}
                        </p>
                        {stage.date && stage.time && (
                          <p className="mt-1 text-[11px] leading-4 text-slate-500">
                            {stage.date} {stage.time}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>
        )}

        <div className="grid gap-6 xl:grid-cols-3">
          <section className="rounded-3xl bg-[#111735] p-5 text-white sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-300/10 text-amber-200">
                <Banknote className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="text-xl font-bold tracking-tight! sm:text-2xl">
                {detailLabels.pricingTitle}
              </h2>
            </div>
            <div className="mt-7 border-b border-white/10 pb-5">
              <p className="text-sm text-slate-300">{detailLabels.marketPrice}</p>
              <p className="mt-1 text-xl font-semibold text-slate-300 line-through decoration-slate-500">
                {details.marketPrice}
              </p>
            </div>
            <div className="pt-5">
              <p className="text-sm text-slate-300">{detailLabels.finalPrice}</p>
              <p className="mt-1 text-3xl font-bold text-amber-200">
                {details.finalPrice}
              </p>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold tracking-tight! text-slate-950 sm:text-2xl">
                {detailLabels.subsidyTitle}
              </h2>
              <span
                className={`rounded-full border px-3 py-1 text-sm font-bold uppercase tracking-wide ${
                  details.subsidy.applied
                    ? "border-blue-200 bg-blue-50 text-blue-800"
                    : "border-slate-200 bg-slate-100 text-slate-600"
                }`}
              >
                {details.subsidy.applied ? detailLabels.applied : detailLabels.notApplied}
              </span>
            </div>
            <dl className="mt-6 space-y-5">
              <DetailValue
                label={detailLabels.subsidyAmount}
                value={details.subsidy.amount}
              />
              <DetailValue
                label={detailLabels.registeredDate}
                value={formatDate(details.subsidy.registeredDate, detailLabels.notScheduled)}
              />
            </dl>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold tracking-tight! text-slate-950 sm:text-2xl">
                {detailLabels.financeTitle}
              </h2>
              <span
                className={`rounded-full border px-3 py-1 text-sm font-bold uppercase tracking-wide ${
                  details.finance.applied
                    ? "border-violet-200 bg-violet-50 text-violet-800"
                    : "border-slate-200 bg-slate-100 text-slate-600"
                }`}
              >
                {details.finance.applied ? detailLabels.applied : detailLabels.notApplied}
              </span>
            </div>
            <dl className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-1">
              <DetailValue label={detailLabels.lender} value={details.finance.lender} />
              <DetailValue label={detailLabels.loanAmount} value={details.finance.loanAmount} />
              <DetailValue label={detailLabels.interestRate} value={details.finance.interestRate} />
              <DetailValue label={detailLabels.loanTenure} value={details.finance.tenure} />
              <DetailValue label={detailLabels.monthlyEmi} value={details.finance.monthlyEmi} />
              <div className="sm:col-span-2 xl:col-span-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {detailLabels.initialCredit}
                </p>
                <p className="mt-1 text-sm font-semibold leading-6 text-slate-900">
                  {details.finance.initialCreditAmount}
                </p>
                <p className="text-xs leading-5 text-slate-500">
                  {detailLabels.creditedDate}:{" "}
                  {formatDate(details.finance.initialCreditDate, detailLabels.notScheduled)}
                </p>
              </div>
            </dl>
          </section>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-800">
              <PackageCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="text-xl font-bold tracking-tight! text-slate-950 sm:text-2xl">
              {detailLabels.materialsTitle}
            </h2>
          </div>
          <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {details.materials.map((item) => (
              <div
                key={item.material}
                className="rounded-2xl bg-slate-50 p-4"
              >
                <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {item.material}
                </dt>
                <dd className="mt-2 text-sm font-semibold leading-6 text-slate-900">
                  {item.brandModel}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-800">
              <Clock3 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl font-bold tracking-tight! text-slate-950 sm:text-2xl">
                {detailLabels.timelineTitle}
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                {detailLabels.timelineDescription}
              </p>
            </div>
          </div>

          <ol className="relative mt-7 space-y-3 before:absolute before:bottom-5 before:left-4 before:top-5 before:w-px before:bg-slate-200">
            {details.timeline.map((stage, index) => {
              const presentation = getStagePresentation(stage.status, detailLabels);
              const date = formatDate(stage.date, detailLabels.notScheduled);
              const duration =
                stage.status === "notApplicable"
                  ? detailLabels.notApplied
                  : `${stage.duration} ${stage.duration === "1" ? detailLabels.day : detailLabels.days}`;

              return (
                <li
                  key={`${index}-${detailLabels.timelineStages[index]}`}
                  className="relative pl-11"
                >
                  <span
                    className={`absolute left-0 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white font-mono text-[10px] font-bold tabular-nums ${presentation.marker}`}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-5">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-bold leading-6 text-slate-900 sm:text-base">
                          {detailLabels.timelineStages[index]}
                        </h3>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${presentation.badge}`}
                        >
                          {presentation.label}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm leading-5 text-slate-600 sm:justify-end">
                      <span>
                        <span className="font-semibold text-slate-500">{detailLabels.date}: </span>
                        {date}
                      </span>
                      <span>
                        <span className="font-semibold text-slate-500">{detailLabels.stageDuration}: </span>
                        {duration}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
              <Images className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl font-bold tracking-tight! text-slate-950 sm:text-2xl">
                {detailLabels.galleryTitle}
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                {detailLabels.installationVisualNotice}
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {galleryMedia.map((media) => (
              <figure key={media.src} className="overflow-hidden rounded-2xl bg-slate-100">
                {media.kind === "video" ? (
                  <>
                    <div className="relative aspect-16/10">
                      <video
                        src={media.src}
                        aria-label={media.alt}
                        controls
                        preload="metadata"
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover"
                      >
                        Your browser does not support video playback.
                      </video>
                    </div>
                    <figcaption className="px-4 py-3">
                      <span className="text-sm font-semibold text-slate-800">{media.caption}</span>
                    </figcaption>
                  </>
                ) : (
                  <>
                    <div className="relative aspect-16/10">
                      <OptimizedImage
                        src={media.src}
                        alt={media.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </div>
                    <figcaption className="flex items-center justify-between gap-3 px-4 py-3">
                      <span className="text-sm font-semibold text-slate-800">{media.caption}</span>
                      <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                        {media.imageType === "projectPhoto"
                          ? detailLabels.projectPhotoBadge
                          : detailLabels.visualBadge}
                      </span>
                    </figcaption>
                  </>
                )}
              </figure>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-5 rounded-3xl bg-linear-to-r from-[#172b59] via-[#263c79] to-[#4a326c] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <h2 className="text-xl font-bold sm:text-2xl">{labels.startConversation}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-200">
              {labels.startConversationDescription}
            </p>
          </div>
          <Link
            href="/contact#contact-form-title"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-amber-300 px-5 text-sm font-bold text-slate-950 transition hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200"
          >
            {labels.requestConsultation}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </>
  );
}
