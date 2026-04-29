import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Globe, Pencil } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getProjectById } from "@/lib/actions/projectActions";
import LandingPage from "@/components/landing/LandingPage";

interface PreviewPageProps {
  params: Promise<{ id: string }>;
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) notFound();

  return (
    <div>
      <div className="sticky top-0 z-50 bg-gray-900 text-white px-4 py-2.5 flex items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-white hover:text-white hover:bg-white/10")}
          >
            <ArrowLeft className="h-3.5 w-3.5 mr-1" /> Dashboard
          </Link>
          <span className="text-white/40">|</span>
          <span className="font-medium truncate max-w-[200px]">{project.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/projects/${id}/edit`}
            className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-white hover:text-white hover:bg-white/10")}
          >
            <Pencil className="h-3.5 w-3.5 mr-1" /> Edit
          </Link>
          <Link
            href={`/site/${project.slug}`}
            target="_blank"
            className={cn(buttonVariants({ size: "sm" }), "bg-white text-gray-900 hover:bg-white/90")}
          >
            <Globe className="h-3.5 w-3.5 mr-1" /> Open Public Page
          </Link>
        </div>
      </div>
      <LandingPage project={project} />
    </div>
  );
}
