import type { ProjectWithRelations } from "@/types";
import LandingHero from "./LandingHero";
import LandingAbout from "./LandingAbout";
import LandingServices from "./LandingServices";
import LandingWhyUs from "./LandingWhyUs";
import LandingTestimonials from "./LandingTestimonials";
import LandingFaq from "./LandingFaq";
import LandingContact from "./LandingContact";
import LandingFooter from "./LandingFooter";
import { COLOR_HEX, COLOR_DARK } from "@/lib/constants";

interface Sections {
  hero?: boolean;
  about?: boolean;
  services?: boolean;
  whyUs?: boolean;
  testimonials?: boolean;
  faq?: boolean;
  contact?: boolean;
}

export default function LandingPage({ project }: { project: ProjectWithRelations }) {
  const sections = (project.sections as Sections | null) ?? {
    hero: true,
    about: true,
    services: true,
    whyUs: true,
    testimonials: true,
    faq: false,
    contact: true,
  };

  const color = COLOR_HEX[project.primaryColor] ?? "#3b82f6";
  const darkColor = COLOR_DARK[project.primaryColor] ?? "#1d4ed8";

  const style = {
    "--brand": color,
    "--brand-dark": darkColor,
  } as React.CSSProperties;

  return (
    <div style={style}>
      {sections.hero !== false && <LandingHero project={project} />}
      {sections.about && <LandingAbout project={project} />}
      {sections.services && project.services.length > 0 && (
        <LandingServices project={project} />
      )}
      {sections.whyUs && <LandingWhyUs project={project} />}
      {sections.testimonials && project.testimonials.length > 0 && (
        <LandingTestimonials project={project} />
      )}
      {sections.faq && <LandingFaq project={project} />}
      {sections.contact && <LandingContact project={project} />}
      <LandingFooter project={project} />
    </div>
  );
}
