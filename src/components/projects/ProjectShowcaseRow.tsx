import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/data";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  LockKeyhole,
} from "lucide-react";
import { ProjectPlaceholder } from "./ProjectPlaceholder";

type ProjectShowcaseRowProps = {
  project: Project;
  indexLabel: string;
  reversed?: boolean;
  onSelectProject: (project: Project, indexLabel: string) => void;
};

export function ProjectShowcaseRow({
  project,
  indexLabel,
  reversed = false,
  onSelectProject,
}: ProjectShowcaseRowProps) {
  const prefersReducedMotion = useReducedMotion();
  const isFeatured = Boolean(project.featured);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { y: 12 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="py-10 first:pt-2 last:pb-2 md:py-12"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Visual Preview Column */}
        <div
          className={`${
            isFeatured ? "lg:col-span-7" : "lg:col-span-6"
          } ${reversed ? "lg:order-2" : "lg:order-1"}`}
        >
          <div className="group overflow-hidden rounded-2xl border border-border/80 bg-card/50 p-2 transition-colors hover:border-primary/40">
            <div className="overflow-hidden rounded-xl bg-muted/30 sm:aspect-[16/10]">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="aspect-[16/10] h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <ProjectPlaceholder project={project} indexLabel={indexLabel} />
              )}
            </div>
          </div>
        </div>

        {/* Editorial Content Column */}
        <div
          className={`flex flex-col justify-between space-y-5 ${
            isFeatured ? "lg:col-span-5" : "lg:col-span-6"
          } ${reversed ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-2"}`}
        >
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs font-medium text-primary">
                {indexLabel}
              </span>
              <span className="h-px w-4 bg-border" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {project.eyebrow}
              </span>
            </div>

            <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {project.title}
            </h3>

            <p className="mt-2 text-sm font-medium text-primary">
              {project.impact}
            </p>

            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {project.description}
            </p>
          </div>

          {project.achievements.length > 0 && (
            <ul className="space-y-2 border-y border-border/70 py-4 text-xs leading-6 text-muted-foreground">
              {project.achievements.slice(0, 2).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <Badge
                key={`${project.id}-${tag}`}
                variant="secondary"
                className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-normal"
              >
                {tag}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => onSelectProject(project, indexLabel)}
              className="inline-flex items-center gap-1.5 border border-border/80"
            >
              Case study
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>

            {project.github && (
              <Button asChild variant="outline" size="sm">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code on GitHub`}
                >
                  <Github className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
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
                  <ExternalLink
                    className="mr-1.5 h-3.5 w-3.5"
                    aria-hidden="true"
                  />
                  {project.demoLabel || "Demo"}
                </a>
              </Button>
            )}

            {!project.github && (
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
                Private enterprise work
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
