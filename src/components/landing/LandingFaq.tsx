import type { ProjectWithRelations } from "@/types";

const FAQ_ITEMS = [
  {
    q: "What areas do you serve?",
    a: "We serve the local area and surrounding regions. Contact us to confirm availability in your location.",
  },
  {
    q: "How quickly can you respond?",
    a: "We aim to respond to all inquiries within 24 hours. For urgent requests, please call us directly.",
  },
  {
    q: "Do you offer free quotes?",
    a: "Yes, we provide free, no-obligation quotes for all our services.",
  },
  {
    q: "Are you insured?",
    a: "Yes, we are fully insured and all our work meets industry standards.",
  },
];

export default function LandingFaq({ project }: { project: ProjectWithRelations }) {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-gray-500 mb-12">
          Everything you need to know about {project.name}
        </p>
        <div className="space-y-4">
          {FAQ_ITEMS.map(({ q, a }) => (
            <div key={q} className="bg-white rounded-xl p-6 border border-gray-100">
              <h3 className="font-semibold mb-2">{q}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
