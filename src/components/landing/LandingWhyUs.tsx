import type { ProjectWithRelations } from "@/types";

const WHY_US_POINTS = [
  { icon: "⚡", title: "Fast Response", desc: "We respond quickly to every request." },
  { icon: "🏆", title: "Proven Experience", desc: "Years of experience in the industry." },
  { icon: "💰", title: "Transparent Pricing", desc: "No hidden costs. Clear quotes upfront." },
  { icon: "😊", title: "Happy Customers", desc: "Hundreds of satisfied clients." },
];

export default function LandingWhyUs({ project }: { project: ProjectWithRelations }) {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">Why Choose Us?</h2>
        <p className="text-center text-gray-500 mb-12">
          What makes {project.name} the right choice
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_US_POINTS.map(({ icon, title, desc }) => (
            <div key={title} className="text-center p-6 rounded-xl bg-gray-50">
              <div className="text-4xl mb-4">{icon}</div>
              <h3 className="font-semibold mb-2">{title}</h3>
              <p className="text-gray-500 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
