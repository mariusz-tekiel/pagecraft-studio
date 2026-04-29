import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProjectForm from "@/components/projects/ProjectForm";
import { getProjectById } from "@/lib/actions/projectActions";
import { SectionsFormValues } from "@/lib/validations/projectSchema";

interface EditPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProjectPage({ params }: EditPageProps) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) notFound();

  const sections = (project.sections as SectionsFormValues | null) ?? {
    hero: true,
    about: true,
    services: true,
    whyUs: true,
    testimonials: true,
    faq: false,
    contact: true,
  };

  const initialData = {
    id: project.id,
    name: project.name,
    slug: project.slug,
    industry: project.industry,
    description: project.description ?? "",
    city: project.city ?? "",
    phone: project.phone ?? "",
    email: project.email ?? "",
    headline: project.headline,
    subheadline: project.subheadline ?? "",
    ctaText: project.ctaText ?? "",
    ctaLink: project.ctaLink ?? "",
    primaryColor: project.primaryColor,
    style: project.style,
    sections,
    services: project.services.map((s) => ({
      id: s.id,
      title: s.title,
      description: s.description ?? "",
      order: s.order,
    })),
    testimonials: project.testimonials.map((t) => ({
      id: t.id,
      author: t.author,
      content: t.content,
      rating: t.rating,
      order: t.order,
    })),
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-10 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Edit Project</h1>
          <p className="text-muted-foreground mt-1">{project.name}</p>
        </div>
        <ProjectForm mode="edit" initialData={initialData} />
      </main>
      <Footer />
    </div>
  );
}
