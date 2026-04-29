import type { ProjectWithRelations } from "@/types";

export default function LandingContact({ project }: { project: ProjectWithRelations }) {
  return (
    <section id="contact" className="py-20 px-4 bg-white">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>
        <p className="text-gray-500 mb-12">
          Ready to work together? Contact us today.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {project.phone && (
            <a
              href={`tel:${project.phone.replace(/\s/g, "")}`}
              className="flex flex-col items-center gap-2 p-6 rounded-xl border hover:border-[var(--brand)] hover:shadow-sm transition-all"
            >
              <span className="text-3xl">📞</span>
              <span className="font-semibold text-sm">Phone</span>
              <span className="text-gray-500 text-sm">{project.phone}</span>
            </a>
          )}
          {project.email && (
            <a
              href={`mailto:${project.email}`}
              className="flex flex-col items-center gap-2 p-6 rounded-xl border hover:border-[var(--brand)] hover:shadow-sm transition-all"
            >
              <span className="text-3xl">✉️</span>
              <span className="font-semibold text-sm">Email</span>
              <span className="text-gray-500 text-sm">{project.email}</span>
            </a>
          )}
          {project.city && (
            <div className="flex flex-col items-center gap-2 p-6 rounded-xl border">
              <span className="text-3xl">📍</span>
              <span className="font-semibold text-sm">Location</span>
              <span className="text-gray-500 text-sm">{project.city}</span>
            </div>
          )}
        </div>
        {project.ctaText && (
          <a
            href={project.ctaLink ?? `tel:${project.phone}`}
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full text-white hover:opacity-90 transition-opacity shadow-lg"
            style={{ backgroundColor: "var(--brand)" }}
          >
            {project.ctaText}
          </a>
        )}
      </div>
    </section>
  );
}
