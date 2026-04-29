"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProjectFormValues } from "@/lib/validations/projectSchema";

export async function createProject(data: ProjectFormValues) {
  const { services, testimonials, sections, ...projectData } = data;

  const project = await prisma.project.create({
    data: {
      ...projectData,
      email: projectData.email || null,
      sections: sections as object,
      services: {
        create: services.map((s, i) => ({ title: s.title, description: s.description, order: i })),
      },
      testimonials: {
        create: testimonials.map((t, i) => ({
          author: t.author,
          content: t.content,
          rating: t.rating,
          order: i,
        })),
      },
    },
  });

  revalidatePath("/dashboard");
  redirect(`/projects/${project.id}/preview`);
}

export async function updateProject(id: string, data: ProjectFormValues) {
  const { services, testimonials, sections, ...projectData } = data;

  await prisma.service.deleteMany({ where: { projectId: id } });
  await prisma.testimonial.deleteMany({ where: { projectId: id } });
  await prisma.project.update({
    where: { id },
    data: {
      ...projectData,
      email: projectData.email || null,
      sections: sections as object,
      services: {
        create: services.map((s, i) => ({ title: s.title, description: s.description, order: i })),
      },
      testimonials: {
        create: testimonials.map((t, i) => ({
          author: t.author,
          content: t.content,
          rating: t.rating,
          order: i,
        })),
      },
    },
  });

  revalidatePath("/dashboard");
  revalidatePath(`/projects/${id}/preview`);
  revalidatePath(`/projects/${id}/edit`);
  redirect(`/projects/${id}/preview`);
}

export async function deleteProject(id: string) {
  await prisma.project.delete({ where: { id } });
  revalidatePath("/dashboard");
}

export async function getProjects() {
  return prisma.project.findMany({
    orderBy: { createdAt: "desc" },
    include: { services: true, testimonials: true },
  });
}

export async function getProjectById(id: string) {
  return prisma.project.findUnique({
    where: { id },
    include: {
      services: { orderBy: { order: "asc" } },
      testimonials: { orderBy: { order: "asc" } },
    },
  });
}

export async function getProjectBySlug(slug: string) {
  return prisma.project.findUnique({
    where: { slug },
    include: {
      services: { orderBy: { order: "asc" } },
      testimonials: { orderBy: { order: "asc" } },
    },
  });
}
