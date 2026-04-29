"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { Eye, Pencil, Trash2, Globe, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { deleteProject } from "@/lib/actions/projectActions";
import { COLOR_HEX } from "@/lib/constants";

interface ProjectCardProps {
  project: {
    id: string;
    name: string;
    slug: string;
    industry: string;
    city: string | null;
    primaryColor: string;
    createdAt: Date;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [deleting, setDeleting] = useState(false);
  const color = COLOR_HEX[project.primaryColor] ?? "#3b82f6";

  async function handleDelete() {
    if (!confirm(`Delete "${project.name}"? This cannot be undone.`)) return;
    setDeleting(true);
    try {
      await deleteProject(project.id);
      toast.success("Project deleted");
    } catch {
      toast.error("Failed to delete project");
      setDeleting(false);
    }
  }

  return (
    <Card className="flex flex-col hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
            <h3 className="font-semibold truncate">{project.name}</h3>
          </div>
          <Badge variant="secondary" className="flex-shrink-0 text-xs">
            {project.industry}
          </Badge>
        </div>
        {project.city && (
          <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
            <Building2 className="h-3 w-3" />
            {project.city}
          </p>
        )}
      </CardHeader>

      <CardContent className="pb-3 flex-1">
        <p className="text-xs text-muted-foreground">/{project.slug}</p>
        <p className="text-xs text-muted-foreground mt-1">
          Created {new Date(project.createdAt).toLocaleDateString()}
        </p>
      </CardContent>

      <CardFooter className="flex flex-wrap gap-2 pt-3 border-t">
        <Link href={`/projects/${project.id}/preview`} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1")}>
          <Eye className="h-3.5 w-3.5 mr-1" /> Preview
        </Link>
        <Link href={`/projects/${project.id}/edit`} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1")}>
          <Pencil className="h-3.5 w-3.5 mr-1" /> Edit
        </Link>
        <Link href={`/site/${project.slug}`} target="_blank" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
          <Globe className="h-3.5 w-3.5" />
        </Link>
        <Button
          size="sm"
          variant="outline"
          onClick={handleDelete}
          disabled={deleting}
          className="text-destructive hover:text-destructive"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </CardFooter>
    </Card>
  );
}
