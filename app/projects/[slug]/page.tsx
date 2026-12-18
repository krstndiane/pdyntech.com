import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProjectPage } from "@/components/project-detail";
import { projectDetails } from "@/content/project-details";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/server/seo";

type Props = { params: Promise<{ slug: string }> };

// One page per project, all prerendered from generateStaticParams; unknown
// slugs 404. params is read inside <Suspense> (Cache Components), so
// navigations stay instant.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMetadata({ title: project.name, description: project.summary, path: `/projects/${slug}` });
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<main className="min-h-svh flex-1" />}>
      <Project params={params} />
    </Suspense>
  );
}

async function Project({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  const detail = projectDetails[slug];
  if (i === -1 || !detail) notFound();

  const n = projects.length;
  return (
    <ProjectPage
      project={projects[i]}
      detail={detail}
      prev={projects[(i - 1 + n) % n]}
      next={projects[(i + 1) % n]}
    />
  );
}
