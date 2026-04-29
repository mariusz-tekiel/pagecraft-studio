"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Plus, Trash2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { projectSchema, ProjectFormValues } from "@/lib/validations/projectSchema";
import { COLOR_OPTIONS, STYLE_OPTIONS, INDUSTRY_OPTIONS } from "@/lib/constants";
import { createProject, updateProject } from "@/lib/actions/projectActions";

interface ProjectFormProps {
  initialData?: ProjectFormValues & { id: string };
  mode: "create" | "edit";
}

const SECTION_LABELS: Record<keyof ProjectFormValues["sections"], string> = {
  hero: "Hero",
  about: "About Us",
  services: "Services",
  whyUs: "Why Choose Us",
  testimonials: "Testimonials",
  faq: "FAQ",
  contact: "Contact",
};

const DEFAULT_VALUES: ProjectFormValues = {
  name: "",
  slug: "",
  industry: "",
  description: "",
  city: "",
  phone: "",
  email: "",
  headline: "",
  subheadline: "",
  ctaText: "Contact Us",
  ctaLink: "",
  primaryColor: "blue",
  style: "modern",
  sections: {
    hero: true,
    about: true,
    services: true,
    whyUs: true,
    testimonials: true,
    faq: false,
    contact: true,
  },
  services: [{ title: "", description: "", order: 0 }],
  testimonials: [{ author: "", content: "", rating: 5, order: 0 }],
};

export default function ProjectForm({ initialData, mode }: ProjectFormProps) {
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema) as never,
    defaultValues: initialData ?? DEFAULT_VALUES,
  });

  const { register, handleSubmit, watch, setValue, control, formState: { errors, isSubmitting } } = form;

  const { fields: serviceFields, append: appendService, remove: removeService } =
    useFieldArray({ control, name: "services" });

  const { fields: testimonialFields, append: appendTestimonial, remove: removeTestimonial } =
    useFieldArray({ control, name: "testimonials" });

  const watchedColor = watch("primaryColor");
  const watchedStyle = watch("style");
  const watchedSections = watch("sections");

  function autoSlug(name: string) {
    return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  }

  async function onSubmit(data: ProjectFormValues) {
    try {
      if (mode === "create") {
        await createProject(data);
      } else if (initialData) {
        await updateProject(initialData.id, data);
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      if (!message.includes("NEXT_REDIRECT")) {
        toast.error(message);
      }
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit as never)} className="space-y-8">
      {/* Business Details */}
      <Card>
        <CardHeader><CardTitle>Business Details</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Company Name *</Label>
            <Input
              id="name"
              placeholder="HydroFix Kielce"
              {...register("name", {
                onChange: (e) => {
                  if (mode === "create") setValue("slug", autoSlug(e.target.value));
                },
              })}
            />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">Page Slug *</Label>
            <div className="flex items-center">
              <span className="text-sm text-muted-foreground bg-muted px-3 py-2 rounded-l-md border border-r-0 h-9 flex items-center">
                /site/
              </span>
              <Input id="slug" placeholder="hydrofix-kielce" className="rounded-l-none" {...register("slug")} />
            </div>
            {errors.slug && <p className="text-sm text-destructive">{errors.slug.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="industry">Industry *</Label>
            <Select
              defaultValue={initialData?.industry ?? ""}
              onValueChange={(v) => setValue("industry", v ?? "")}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select industry" />
              </SelectTrigger>
              <SelectContent>
                {INDUSTRY_OPTIONS.map((opt) => (
                  <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.industry && <p className="text-sm text-destructive">{errors.industry.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">City / Location</Label>
            <Input id="city" placeholder="Kielce" {...register("city")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" placeholder="+48 789 123 456" {...register("phone")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" placeholder="contact@company.pl" {...register("email")} />
            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="description">Short Description</Label>
            <Textarea id="description" placeholder="Fast plumbing repairs in Kielce..." rows={2} {...register("description")} />
          </div>
        </CardContent>
      </Card>

      {/* Marketing Content */}
      <Card>
        <CardHeader><CardTitle>Marketing Content</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="headline">Main Headline *</Label>
            <Input id="headline" placeholder="Professional Plumbing Services in Kielce" {...register("headline")} />
            {errors.headline && <p className="text-sm text-destructive">{errors.headline.message}</p>}
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="subheadline">Subheadline</Label>
            <Input id="subheadline" placeholder="Fast, reliable and affordable repairs..." {...register("subheadline")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="ctaText">CTA Button Text</Label>
            <Input id="ctaText" placeholder="Contact Us" {...register("ctaText")} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="ctaLink">CTA Button Link</Label>
            <Input id="ctaLink" placeholder="tel:+48789123456 or #contact" {...register("ctaLink")} />
          </div>
        </CardContent>
      </Card>

      {/* Services */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Services</CardTitle>
            <Button type="button" variant="outline" size="sm"
              onClick={() => appendService({ title: "", description: "", order: serviceFields.length })}>
              <Plus className="h-3.5 w-3.5 mr-1" /> Add Service
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {errors.services?.root && <p className="text-sm text-destructive">{errors.services.root.message}</p>}
          {serviceFields.map((field, index) => (
            <div key={field.id} className="p-4 border rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="outline">Service {index + 1}</Badge>
                {serviceFields.length > 1 && (
                  <Button type="button" variant="ghost" size="sm" onClick={() => removeService(index)}
                    className="text-destructive hover:text-destructive h-7 w-7 p-0">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
              <div className="space-y-2">
                <Label>Title *</Label>
                <Input placeholder="Emergency Repairs" {...register(`services.${index}.title`)} />
                {errors.services?.[index]?.title && (
                  <p className="text-sm text-destructive">{errors.services[index]?.title?.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="Fast help with burst pipes..." rows={2} {...register(`services.${index}.description`)} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Testimonials */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Customer Testimonials</CardTitle>
            <Button type="button" variant="outline" size="sm"
              onClick={() => appendTestimonial({ author: "", content: "", rating: 5, order: testimonialFields.length })}>
              <Plus className="h-3.5 w-3.5 mr-1" /> Add
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {testimonialFields.map((field, index) => (
            <div key={field.id} className="p-4 border rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <Badge variant="outline">Review {index + 1}</Badge>
                <Button type="button" variant="ghost" size="sm" onClick={() => removeTestimonial(index)}
                  className="text-destructive hover:text-destructive h-7 w-7 p-0">
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Customer Name</Label>
                  <Input placeholder="John Smith" {...register(`testimonials.${index}.author`)} />
                </div>
                <div className="space-y-2">
                  <Label>Rating</Label>
                  <div className="flex gap-1 pt-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button key={star} type="button" onClick={() => setValue(`testimonials.${index}.rating`, star)}>
                        <Star className={`h-5 w-5 ${star <= (watch(`testimonials.${index}.rating`) ?? 5) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Review Text</Label>
                <Textarea placeholder="Excellent service!..." rows={2} {...register(`testimonials.${index}.content`)} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Style and Sections */}
      <Card>
        <CardHeader><CardTitle>Style & Sections</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label>Primary Color</Label>
            <div className="flex flex-wrap gap-3">
              {COLOR_OPTIONS.map((color) => (
                <button key={color.value} type="button" onClick={() => setValue("primaryColor", color.value)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all text-sm font-medium ${watchedColor === color.value ? "border-foreground shadow-sm" : "border-transparent bg-muted hover:bg-muted/80"}`}>
                  <span className="w-4 h-4 rounded-full" style={{ backgroundColor: color.hex }} />
                  {color.label}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <Label>Page Style</Label>
            <div className="flex flex-wrap gap-3">
              {STYLE_OPTIONS.map((style) => (
                <button key={style.value} type="button" onClick={() => setValue("style", style.value)}
                  className={`px-4 py-2 rounded-lg border-2 transition-all text-sm font-medium ${watchedStyle === style.value ? "border-foreground bg-foreground text-background" : "border-muted bg-muted hover:bg-muted/80"}`}>
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <Label>Page Sections</Label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(Object.keys(SECTION_LABELS) as Array<keyof ProjectFormValues["sections"]>).map((key) => (
                <div key={key} className="flex items-center gap-2">
                  <Checkbox
                    id={`section-${key}`}
                    checked={watchedSections?.[key] ?? false}
                    onCheckedChange={(checked) => setValue(`sections.${key}`, !!checked)}
                  />
                  <Label htmlFor={`section-${key}`} className="font-normal cursor-pointer">
                    {SECTION_LABELS[key]}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3 justify-end">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting
            ? mode === "create" ? "Creating..." : "Saving..."
            : mode === "create" ? "Create Landing Page" : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}
