import type { ProjectWithRelations } from "@/types";

export default function LandingAbout({ project }: { project: ProjectWithRelations }) {
  if (!project.description && !project.name) return null;

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6" style={{ color: "var(--brand)" }}>
          About {project.name}
        </h2>
        {project.description && (
          <p className="text-lg text-gray-600 leading-relaxed">{project.description}</p>
        )}
        {(project.phone || project.email || project.city) && (
          <div className="flex flex-wrap justify-center gap-6 mt-8 text-gray-500 text-sm">
            {project.phone && <span>📞 {project.phone}</span>}
            {project.email && <span>✉️ {project.email}</span>}
            {project.city && <span>📍 {project.city}</span>}
          </div>
        )}
      </div>
    </section>
  );
}
