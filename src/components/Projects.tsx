import { SectionShell } from "@/components/layout/SectionShell";
import { ProjectCaseStudyDialog } from "@/components/projects/ProjectCaseStudyDialog";
import { ProjectShowcaseRow } from "@/components/projects/ProjectShowcaseRow";
import { projects, type Project } from "@/data";
import { useState } from "react";

export function Projects() {
  const [selected, setSelected] = useState<{
    project: Project;
    indexLabel: string;
  } | null>(null);

  return (
    <SectionShell
      id="projects"
      index="04"
      eyebrow="Selected Work"
      title="Projects"
      description="Production builds, personal products, and enterprise platforms."
      contentClassName="max-w-7xl"
    >
      <div className="divide-y divide-border/80 border-b border-border/80">
        {projects.map((project, index) => {
          const indexLabel = `04.${index + 1}`;
          return (
            <ProjectShowcaseRow
              key={project.id}
              project={project}
              indexLabel={indexLabel}
              reversed={index % 2 === 1}
              onSelectProject={(proj, label) =>
                setSelected({ project: proj, indexLabel: label })
              }
            />
          );
        })}
      </div>

      <ProjectCaseStudyDialog
        project={selected?.project ?? null}
        indexLabel={selected?.indexLabel}
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      />
    </SectionShell>
  );
}
