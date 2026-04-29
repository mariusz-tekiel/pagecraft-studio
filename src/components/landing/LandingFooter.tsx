import type { ProjectWithRelations } from "@/types";

export default function LandingFooter({ project }: { project: ProjectWithRelations }) {
  return (
    <footer
      className="py-8 px-4 text-white/80 text-sm"
      style={{ backgroundColor: "var(--brand-dark)" }}
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-semibold text-white">{project.name}</div>
        <div className="flex flex-wrap items-center gap-4">
          {project.phone && <span>📞 {project.phone}</span>}
          {project.email && <span>✉️ {project.email}</span>}
          {project.city && <span>📍 {project.city}</span>}
        </div>
        <div className="text-white/50 text-xs">Built with PageCraft Studio</div>
      </div>
    </footer>
  );
}
