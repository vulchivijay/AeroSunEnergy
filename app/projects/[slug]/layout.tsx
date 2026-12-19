import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createSeoMetadata } from "@/lib/seoMetadata";
import { getRequestTranslations } from "@/lib/serverLocale";
import projectData from "@/public/locales/en/projects.json";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const translations = await getRequestTranslations();
  const project =
    translations.projectsPage.projectCategories?.find(
      (category) => category.slug === slug,
    ) ??
    projectData.projectCategories.find(
    (category) => category.slug === slug,
  );

  if (!project) notFound();

  return createSeoMetadata({
    title: project.seo.title,
    description: project.seo.description,
    keywords: project.seo.keywords,
    canonical: project.seo.canonical,
    openGraphTitle: project.seo.openGraphTitle,
    openGraphImage: `/images/opengraph/projects/${slug}.png`,
    robots: project.seo.robots,
  });
}

export default function ProjectCategoryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <main className="min-h-screen bg-slate-50 text-slate-900">{children}</main>
}
