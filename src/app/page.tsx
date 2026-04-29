import Link from "next/link";
import { ArrowRight, Zap, Globe, Pencil, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const HOW_IT_WORKS = [
  {
    step: "1",
    icon: Pencil,
    title: "Fill in the form",
    description:
      "Enter your business details, services, customer reviews, and choose your style.",
  },
  {
    step: "2",
    icon: Zap,
    title: "Generate instantly",
    description:
      "PageCraft builds a professional landing page from your data in seconds.",
  },
  {
    step: "3",
    icon: Globe,
    title: "Share your page",
    description:
      "Get a public link to your new landing page and start attracting customers.",
  },
];

const INDUSTRIES = [
  { name: "Plumber", emoji: "🔧", slug: "plumber-example" },
  { name: "Dentist", emoji: "🦷", slug: "dentist-example" },
  { name: "Beauty Salon", emoji: "💅", slug: "beauty-salon-example" },
  { name: "Personal Trainer", emoji: "💪", slug: "trainer-example" },
  { name: "Renovation", emoji: "🏠", slug: "renovation-example" },
  { name: "Photographer", emoji: "📸", slug: "photographer-example" },
  { name: "Restaurant", emoji: "🍽️", slug: "restaurant-example" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <Star className="h-3.5 w-3.5" />
            No coding required
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl mb-6">
            Beautiful landing pages for{" "}
            <span className="text-primary">small businesses</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Fill in a simple form, choose your style, and publish your page
            instantly. Perfect for local businesses on Fiverr and beyond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/projects/new"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Create your first page <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/dashboard"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              View demo projects
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">How it works</h2>
          <p className="text-center text-muted-foreground mb-12">
            Three simple steps to your professional landing page
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map(({ step, icon: Icon, title, description }) => (
              <div key={step} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-sm font-semibold text-primary mb-1">
                  Step {step}
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">
            Works for any industry
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Pre-built demo projects you can explore right now
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {INDUSTRIES.map(({ name, emoji, slug }) => (
              <Link
                key={slug}
                href={`/site/${slug}`}
                className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border hover:border-primary hover:shadow-sm transition-all text-center"
              >
                <span className="text-3xl">{emoji}</span>
                <span className="text-xs font-medium text-gray-700">{name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to build your landing page?
          </h2>
          <p className="text-primary-foreground/80 mb-8">
            It takes less than 5 minutes. No design skills needed.
          </p>
          <Link
            href="/projects/new"
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
          >
            Get started for free <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
