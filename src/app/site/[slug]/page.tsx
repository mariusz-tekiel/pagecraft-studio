import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/actions/projectActions";
import LandingPage from "@/components/landing/LandingPage";

interface SitePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: SitePageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Not Found" };
  return {
    title: `${project.name} — ${project.headline}`,
    description: project.description ?? project.subheadline ?? undefined,
  };
}

export default async function SitePage({ params }: SitePageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  return <LandingPage project={project} />;
}
