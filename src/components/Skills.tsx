import { SectionShell } from "@/components/layout/SectionShell";
import { skillCategories, type SkillCategoryKey } from "@/data";
import { motion, useReducedMotion } from "framer-motion";
import { Cloud, Code2, Database, Server, Wrench } from "lucide-react";
import { useState } from "react";

const categoryIcons: Record<SkillCategoryKey, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  databases: Database,
  tools: Wrench,
  devops: Cloud,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<
    SkillCategoryKey | "all"
  >("all");
  const prefersReducedMotion = useReducedMotion();

  const totalSkills = skillCategories.reduce(
    (sum, category) => sum + category.items.length,
    0
  );

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.key === selectedCategory);

  return (
    <SectionShell
      id="skills"
      index="03"
      eyebrow="Capabilities"
      title="Engineering Stack"
      description="Technologies organized by engineering layer — from UI systems and APIs to databases and delivery infrastructure."
    >
      {/* Interactive Category Directory Filter */}
      <div
        className="mb-8 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter technologies by category"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          aria-pressed={selectedCategory === "all"}
          className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
            selectedCategory === "all"
              ? "border-primary bg-primary/10 font-medium text-primary"
              : "border-border bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
          }`}
        >
          All ({totalSkills})
        </button>

        {skillCategories.map((category) => {
          const isActive = selectedCategory === category.key;
          return (
            <button
              key={category.key}
              type="button"
              onClick={() => setSelectedCategory(category.key)}
              aria-pressed={isActive}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                isActive
                  ? "border-primary bg-primary/10 font-medium text-primary"
                  : "border-border bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {category.title}
            </button>
          );
        })}
      </div>

      {/* Editorial Hairline Technology Directory */}
      <div className="divide-y divide-border/80 border-y border-border/80">
        {visibleCategories.map((category, idx) => {
          const IconComponent = categoryIcons[category.key];

          return (
            <motion.div
              key={category.key}
              initial={prefersReducedMotion ? false : { y: 8 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.28,
                delay: idx * 0.04,
                ease: "easeOut",
              }}
              className="grid gap-6 py-7 lg:grid-cols-12 lg:items-start lg:gap-10"
            >
              {/* Left Category Index */}
              <div className="flex items-center justify-between lg:col-span-4 lg:block">
                <div>
                  <div className="mb-1.5 flex items-center gap-2.5">
                    <span className="font-mono text-xs text-primary">
                      {category.index}
                    </span>
                    <IconComponent
                      className="h-3.5 w-3.5 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground sm:text-xl">
                    {category.title}
                  </h3>
                </div>
                <span className="font-mono text-xs text-muted-foreground lg:mt-1.5 lg:block">
                  {category.items.length}{" "}
                  {category.items.length === 1 ? "technology" : "technologies"}
                </span>
              </div>

              {/* Right Technology Grid */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:col-span-8">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className={`group flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 transition-colors ${
                      skill.core
                        ? "border-primary/30 bg-primary/5 hover:border-primary/60"
                        : "border-border/80 bg-card/50 hover:border-primary/35 hover:bg-muted/40"
                    }`}
                  >
                    {skill.icon ? (
                      <img
                        src={skill.icon}
                        alt=""
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 object-contain ${
                          skill.invertDark ? "dark:invert" : ""
                        }`}
                        loading="lazy"
                      />
                    ) : (
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          skill.core ? "bg-primary" : "bg-muted-foreground/50"
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <span className="truncate text-sm font-medium text-foreground">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionShell>
  );
}
