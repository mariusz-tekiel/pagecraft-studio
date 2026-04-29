import type { Project, Service, Testimonial } from "@/generated/prisma/client";

export type ProjectWithRelations = Project & {
  services: Service[];
  testimonials: Testimonial[];
};
