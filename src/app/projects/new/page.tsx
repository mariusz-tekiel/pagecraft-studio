import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProjectForm from "@/components/projects/ProjectForm";

export default function NewProjectPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-10 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Create New Landing Page</h1>
          <p className="text-muted-foreground mt-1">
            Fill in your business details and we&apos;ll build a beautiful page.
          </p>
        </div>
        <ProjectForm mode="create" />
      </main>
      <Footer />
    </div>
  );
}
