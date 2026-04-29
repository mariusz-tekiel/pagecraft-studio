import type { ProjectWithRelations } from "@/types";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={s <= rating ? "text-yellow-400" : "text-gray-300"}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function LandingTestimonials({ project }: { project: ProjectWithRelations }) {
  return (
    <section className="py-20 px-4" style={{ backgroundColor: "var(--brand)" }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-white mb-4">
          What Our Customers Say
        </h2>
        <p className="text-center text-white/75 mb-12">
          Real reviews from real customers
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.testimonials.map((t) => (
            <div key={t.id} className="bg-white rounded-xl p-6 shadow-sm">
              <StarRating rating={t.rating} />
              <p className="text-gray-600 mt-3 mb-4 text-sm leading-relaxed">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="font-semibold text-sm">{t.author}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
