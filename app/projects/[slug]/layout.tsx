import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createSeoMetadata } from "@/lib/seoMetadata";
import { getRequestTranslations } from "@/lib/serverLocale";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { projectCategories } = (await getRequestTranslations()).projectsPage;
  const project = projectCategories.find((category) => category.slug === slug);

  if (!project) notFound();

  return createSeoMetadata({
    title: project.seo.title,
    description: project.seo.description,
    keywords: project.seo.keywords,
    canonical: project.seo.canonical,
    openGraphTitle: project.seo.openGraphTitle,
    openGraphImage: project.seo.openGraphImage,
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
