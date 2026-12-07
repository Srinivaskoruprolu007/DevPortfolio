import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function SectionShell({
  id,
  index,
  eyebrow,
  title,
  description,
  children,
  className = "",
  contentClassName = "max-w-6xl",
}: SectionShellProps) {
  const headingId = `${id}-heading`;
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id={id}
      className={`relative border-t border-border/70 py-16 md:py-24 ${className}`}
      aria-labelledby={headingId}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { y: 12 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className={`container mx-auto px-4 ${contentClassName}`}
      >
        <div className="mb-10 flex flex-col gap-4 border-b border-border/70 pb-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="font-mono text-xs font-medium tracking-[0.2em] text-primary">
                {index}
              </span>
              <span className="h-px w-6 bg-border" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                {eyebrow}
              </p>
            </div>
            <h2
              id={headingId}
              className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl md:text-4xl"
            >
              {title}
            </h2>
          </div>

          {description && (
            <p className="max-w-md text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {children}
      </motion.div>
    </section>
  );
}
