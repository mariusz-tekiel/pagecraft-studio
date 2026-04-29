import type { ProjectWithRelations } from "@/types";

export default function LandingServices({ project }: { project: ProjectWithRelations }) {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">Our Services</h2>
        <p className="text-center text-gray-500 mb-12">
          What we offer to our customers
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div
                className="w-10 h-10 rounded-lg mb-4 flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: "var(--brand)" }}
              >
                {service.order + 1}
              </div>
              <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
              {service.description && (
                <p className="text-gray-500 text-sm leading-relaxed">
                  {service.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
