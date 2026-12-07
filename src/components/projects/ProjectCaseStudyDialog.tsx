import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Project } from "@/data";
import { ExternalLink, Github, LockKeyhole } from "lucide-react";
import { ProjectPlaceholder } from "./ProjectPlaceholder";

type ProjectCaseStudyDialogProps = {
  project: Project | null;
  indexLabel?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ProjectCaseStudyDialog({
  project,
  indexLabel,
  open,
  onOpenChange,
}: ProjectCaseStudyDialogProps) {
  if (!project) return null;

  const featuresList = project.keyFeatures ?? project.achievements;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        {/* 1. Project Introduction */}
        <DialogHeader className="pr-8">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {indexLabel && (
              <span className="font-mono text-xs font-medium text-primary">
                {indexLabel}
              </span>
            )}
            <Badge
              variant="outline"
              className="rounded-full border-primary/25 bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-primary"
            >
              {project.eyebrow}
            </Badge>
            {project.status && (
              <Badge variant="secondary" className="rounded-full text-xs">
                {project.status}
              </Badge>
            )}
          </div>
          <DialogTitle>{project.title}</DialogTitle>
          <DialogDescription>{project.impact}</DialogDescription>
        </DialogHeader>

        {/* 2. Large Visual Preview */}
        <div className="w-full shrink-0 overflow-hidden rounded-xl border border-border/80 bg-muted/30">
          {project.image ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              className="aspect-video w-full object-contain bg-muted/20"
            />
          ) : (
            <div className="min-h-[210px] sm:aspect-video">
              <ProjectPlaceholder project={project} indexLabel={indexLabel} />
            </div>
          )}
        </div>

        {/* 3. Overview */}
        <div className="space-y-2 border-t border-border/70 pt-4">
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Overview
          </h3>
          <p className="text-sm leading-7 text-foreground/90">
            {project.overview ?? project.description}
          </p>
        </div>

        {/* 4. Problem and Motivation */}
        {(project.problem || project.solution) && (
          <div className="grid gap-4 border-t border-border/70 pt-4 sm:grid-cols-2">
            {project.problem && (
              <div className="space-y-1.5">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Problem &amp; Motivation
                </h3>
                <p className="text-sm leading-6 text-muted-foreground">
                  {project.problem}
                </p>
              </div>
            )}
            {project.solution && (
              <div className="space-y-1.5">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Solution
                </h3>
                <p className="text-sm leading-6 text-muted-foreground">
                  {project.solution}
                </p>
              </div>
            )}
          </div>
        )}

        {/* 5. Technical Approach */}
        {project.technicalApproach && (
          <div className="space-y-2 border-t border-border/70 pt-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Technical Approach
            </h3>
            <p className="text-sm leading-7 text-muted-foreground">
              {project.technicalApproach}
            </p>
          </div>
        )}

        {/* 6. Architecture and Technology Decisions */}
        <div className="space-y-3 border-t border-border/70 pt-4">
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Technologies
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge
                key={`${project.id}-modal-${tag}`}
                variant="secondary"
                className="rounded-full px-3 py-0.5 font-mono text-xs font-normal"
              >
                {tag}
              </Badge>
            ))}
          </div>
          {project.architectureDecisions &&
            project.architectureDecisions.length > 0 && (
              <ul className="space-y-1.5 pt-2 text-sm leading-6 text-muted-foreground">
                {project.architectureDecisions.map((decision) => (
                  <li key={decision} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            )}
        </div>

        {/* 7. Key Features / Achievements */}
        {featuresList.length > 0 && (
          <div className="space-y-2.5 border-t border-border/70 pt-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Key Highlights
            </h3>
            <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
              {featuresList.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 8. Engineering Challenges */}
        {project.challenges && project.challenges.length > 0 && (
          <div className="space-y-2 border-t border-border/70 pt-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Engineering Challenges
            </h3>
            <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
              {project.challenges.map((challenge) => (
                <li key={challenge} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 9. Screenshots and Gallery */}
        {project.screenshots && project.screenshots.length > 0 && (
          <div className="space-y-3 border-t border-border/70 pt-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Gallery
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-xl border border-border/80 bg-muted/30"
                >
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="aspect-video w-full object-cover"
                    loading="lazy"
                  />
                  {shot.caption && (
                    <figcaption className="px-3 py-2 text-xs text-muted-foreground">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* 10. Learnings */}
        {project.learnings && project.learnings.length > 0 && (
          <div className="space-y-2 border-t border-border/70 pt-4">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Learnings
            </h3>
            <ul className="space-y-2 text-sm leading-6 text-muted-foreground">
              {project.learnings.map((learning) => (
                <li key={learning} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 11. GitHub and Live Demo Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
          <div className="flex flex-wrap gap-3">
            {project.github && (
              <Button asChild variant="outline" size="sm">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code on GitHub`}
                >
                  <Github className="mr-2 h-4 w-4" aria-hidden="true" />
                  Code
                </a>
              </Button>
            )}
            {project.demo && (
              <Button asChild size="sm">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} ${
                    project.demoLabel?.toLowerCase() || "demo"
                  }`}
                >
                  <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" />
                  {project.demoLabel || "Demo"}
                </a>
              </Button>
            )}
          </div>

          {!project.github && (
            <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
              <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
              Private enterprise work
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
