import type { Project } from "@/data";
import { Layers } from "lucide-react";

type ProjectPlaceholderProps = {
  project: Project;
  indexLabel?: string;
};

export function ProjectPlaceholder({
  project,
  indexLabel,
}: ProjectPlaceholderProps) {
  return (
    <div
      className="flex h-full min-h-[210px] w-full flex-col justify-between gap-3 bg-muted/40 p-4 sm:p-7"
      role="img"
      aria-label={project.imageAlt}
    >
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:text-[11px]">
          {indexLabel ? `${indexLabel} · ${project.eyebrow}` : project.eyebrow}
        </span>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary sm:h-8 sm:w-8">
          <Layers className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
        </span>
      </div>

      <div className="my-auto py-1 sm:py-3">
        <p className="font-heading text-base font-semibold text-foreground sm:text-xl">
          {project.title}
        </p>
        <p className="mt-1 max-w-sm text-xs leading-5 text-muted-foreground">
          {project.impact}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-border/70 pt-2.5">
        {project.tags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border/80 bg-background/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground sm:px-2.5 sm:text-[11px]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
