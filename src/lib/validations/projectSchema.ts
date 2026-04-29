import { z } from "zod";

export const serviceSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "Service title is required"),
  description: z.string().optional(),
  order: z.number().optional(),
});

export const testimonialSchema = z.object({
  id: z.string().optional(),
  author: z.string().min(1, "Author name is required"),
  content: z.string().min(1, "Testimonial content is required"),
  rating: z.number().min(1).max(5),
  order: z.number().optional(),
});

export const sectionsSchema = z.object({
  hero: z.boolean(),
  about: z.boolean(),
  services: z.boolean(),
  whyUs: z.boolean(),
  testimonials: z.boolean(),
  faq: z.boolean(),
  contact: z.boolean(),
});

export const projectSchema = z.object({
  name: z.string().min(2, "Company name must be at least 2 characters"),
  slug: z
    .string()
    .min(2, "Slug must be at least 2 characters")
    .regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  industry: z.string().min(1, "Industry is required"),
  description: z.string().optional(),
  city: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email("Invalid email format").optional().or(z.literal("")),
  headline: z.string().min(5, "Headline must be at least 5 characters"),
  subheadline: z.string().optional(),
  ctaText: z.string().optional(),
  ctaLink: z.string().optional(),
  primaryColor: z.string(),
  style: z.string(),
  sections: sectionsSchema,
  services: z.array(serviceSchema).min(1, "At least one service is required"),
  testimonials: z.array(testimonialSchema),
});

export type ProjectFormValues = z.infer<typeof projectSchema>;
export type ServiceFormValues = z.infer<typeof serviceSchema>;
export type TestimonialFormValues = z.infer<typeof testimonialSchema>;
export type SectionsFormValues = z.infer<typeof sectionsSchema>;
