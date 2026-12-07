import { SectionShell } from "@/components/layout/SectionShell";
import { Button } from "@/components/ui/button";
import { education, experience, profile } from "@/data";
import {
  Award,
  Download,
  ExternalLink,
  GraduationCap,
} from "lucide-react";

export function About() {
  const currentOrg = experience[0];

  return (
    <SectionShell
      id="about"
      index="01"
      eyebrow="About"
      title="Building practical interfaces and dependable product experiences."
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        {/* Left: Authentic Narrative + Hairline Facts Strip */}
        <div className="flex flex-col justify-between gap-8 lg:col-span-7 lg:pr-4">
          <div className="space-y-6">
            <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              {profile.about}
            </p>

            {/* Architectural Hairline Facts Strip (matching Hero Workbench) */}
            <div className="grid grid-cols-2 divide-x divide-border/80 border-y border-border/80">
              <div className="py-4 pr-4">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Location
                </p>
                <p className="mt-1 font-heading text-sm font-semibold text-foreground sm:text-base">
                  {profile.location}
                </p>
              </div>
              <div className="py-4 pl-5">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Current Studio
                </p>
                <p className="mt-1 font-heading text-sm font-semibold text-foreground sm:text-base">
                  {currentOrg?.company} · {currentOrg?.totalPeriod}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild>
              <a
                href={profile.resumeViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                View Resume
              </a>
            </Button>
            <Button asChild variant="outline">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
            </Button>
            <Button asChild variant="outline">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            </Button>
          </div>
        </div>

        {/* Right: Education & Certifications Editorial Ledger */}
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Education &amp; Certifications
            </h3>
            <span className="font-mono text-xs text-primary">
              {education.length} entries
            </span>
          </div>

          <div className="divide-y divide-border/80 border-y border-border/80">
            {education.map((edu, index) => {
              const Icon = index === 0 ? GraduationCap : Award;

              return (
                <div key={edu.degree} className="py-4 first:pt-4 last:pb-4">
                  <div className="mb-1.5 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-primary">
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {edu.school}
                    </span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {edu.year}
                    </span>
                  </div>
                  <h4 className="font-heading text-sm font-semibold leading-snug text-foreground sm:text-base">
                    {edu.degree}
                  </h4>
                  <p className="mt-1.5 text-xs leading-6 text-muted-foreground">
                    {edu.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
