import { SectionShell } from "@/components/layout/SectionShell";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/data";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SectionShell
      id="experience"
      index="02"
      eyebrow="Career"
      title="Professional Experience"
      description="Enterprise product engineering and full-stack delivery."
    >
      <div className="space-y-12">
        {experience.map((item) => (
          <div
            key={item.company}
            className="grid gap-8 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left Anchor Column: Organization Overview */}
            <div className="lg:col-span-4">
              <div className="border-t border-border/80 pt-5 lg:sticky lg:top-24">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                      <Briefcase className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-foreground">
                        {item.company}
                      </h3>
                      <p className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3 text-primary" aria-hidden="true" />
                        {item.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-y border-border/80 py-3">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    Tenure
                  </p>
                  <p className="mt-1 font-mono text-xs font-medium text-primary">
                    {item.totalPeriod}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {item.summary}
                </p>
              </div>
            </div>

            {/* Right Column: Desktop Timeline Rail / Mobile Editorial Blocks */}
            <div className="lg:col-span-8">
              <div className="space-y-6 md:relative md:space-y-10 md:border-l md:border-border/80 md:pl-8">
                {item.roles.map((role, idx) => (
                  <motion.article
                    key={role.title}
                    initial={prefersReducedMotion ? false : { y: 10 }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.3,
                      delay: idx * 0.06,
                      ease: "easeOut",
                    }}
                    className="relative border-t border-border/80 pt-5 md:border-t-0 md:pt-0"
                  >
                    {/* Desktop Timeline Node */}
                    <span
                      className={`hidden md:block md:absolute md:-left-[37px] md:top-1.5 md:h-2.5 md:w-2.5 md:rounded-full md:border-2 ${
                        role.current
                          ? "border-primary bg-primary"
                          : "border-border bg-background"
                      }`}
                      aria-hidden="true"
                    />

                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="font-heading text-lg font-semibold text-foreground sm:text-xl">
                          {role.title}
                        </h4>
                        {role.current && (
                          <Badge
                            variant="secondary"
                            className="border border-primary/25 bg-primary/10 font-mono text-[11px] font-medium text-primary"
                          >
                            Current
                          </Badge>
                        )}
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {role.period}
                      </span>
                    </div>

                    {role.highlights.length > 0 ? (
                      <ul className="mt-4 space-y-2.5 text-sm leading-7 text-muted-foreground">
                        {role.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-3">
                            <span
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        Promoted to {role.title} on Jan 25, 2026 and continuing at{" "}
                        {item.company}.
                      </p>
                    )}

                    {role.stack && role.stack.length > 0 && (
                      <div className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4">
                        {role.stack.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="rounded-full px-3 py-0.5 font-mono text-[11px] font-normal"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
