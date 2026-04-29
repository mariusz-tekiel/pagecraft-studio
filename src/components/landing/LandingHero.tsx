import type { ProjectWithRelations } from "@/types";

export default function LandingHero({ project }: { project: ProjectWithRelations }) {
  return (
    <section
      className="relative py-24 px-4 text-white"
      style={{ backgroundColor: "var(--brand)" }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          {project.headline}
        </h1>
        {project.subheadline && (
          <p className="text-xl sm:text-2xl text-white/85 mb-8 max-w-2xl mx-auto">
            {project.subheadline}
          </p>
        )}
        {project.ctaText && (
          <a
            href={project.ctaLink ?? "#contact"}
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full bg-white text-gray-900 hover:bg-white/90 transition-colors shadow-lg"
          >
            {project.ctaText}
          </a>
        )}
        {(project.phone || project.city) && (
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 text-white/80 text-sm">
            {project.phone && <span>📞 {project.phone}</span>}
            {project.city && <span>📍 {project.city}</span>}
          </div>
        )}
      </div>
    </section>
  );
}
