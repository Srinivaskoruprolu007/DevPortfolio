import { SectionShell } from "@/components/layout/SectionShell";
import { testimonials } from "@/data";
import { motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { useState } from "react";

export function Testimonials() {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const featured = testimonials[featuredIndex] ?? testimonials[0];
  const secondary = testimonials
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx !== featuredIndex);

  return (
    <SectionShell
      id="testimonials"
      index="05"
      eyebrow="Endorsements"
      title="Recommendations from teammates"
      description="Feedback from people I have worked with in delivery-heavy environments where code quality, collaboration, and ownership mattered every week."
    >
      {/* Featured Editorial Quotation */}
      {featured && (
        <motion.div
          key={featured.name}
          initial={prefersReducedMotion ? false : { y: 8 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="grid gap-6 border-b border-border/80 pb-10 lg:grid-cols-12 lg:gap-12 lg:pb-12"
        >
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                <Quote className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-xs font-medium tracking-[0.18em] text-primary">
                05.{featuredIndex + 1} · FEATURED
              </span>
            </div>

            <footer className="border-l-2 border-primary/40 pl-4">
              <cite className="block font-heading text-lg font-semibold not-italic text-foreground">
                {featured.name}
              </cite>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {featured.role}
              </p>
              <p
                className="mt-2 font-mono text-xs text-primary"
                aria-label={`Rated ${featured.rating} out of 5`}
              >
                {featured.rating}/5 rating
              </p>
            </footer>
          </div>

          <div className="lg:col-span-8">
            <blockquote className="font-heading text-xl font-medium leading-relaxed tracking-tight text-foreground sm:text-2xl lg:text-[1.65rem] lg:leading-[1.45]">
              &ldquo;{featured.content}&rdquo;
            </blockquote>
          </div>
        </motion.div>
      )}

      {/* Secondary Editorial Perspectives (Interactive Selection) */}
      <div className="grid divide-y divide-border/80 border-b border-border/80 md:grid-cols-2 md:divide-x md:divide-y-0">
        {secondary.map(({ item, idx }) => (
          <div
            key={item.name}
            className="flex flex-col justify-between gap-6 py-7 md:px-8 md:first:pl-0 md:last:pr-0"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-primary">
                  05.{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => setFeaturedIndex(idx)}
                  className="rounded-full border border-border bg-card/60 px-3 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  aria-label={`Feature recommendation from ${item.name}`}
                >
                  Focus quote
                </button>
              </div>

              <blockquote className="text-sm leading-7 text-muted-foreground">
                &ldquo;{item.content}&rdquo;
              </blockquote>
            </div>

            <footer className="flex items-baseline justify-between gap-4 border-t border-border/60 pt-4">
              <div>
                <cite className="block font-heading text-sm font-semibold not-italic text-foreground">
                  {item.name}
                </cite>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {item.role}
                </p>
              </div>
              <span
                className="shrink-0 font-mono text-xs text-muted-foreground"
                aria-label={`Rated ${item.rating} out of 5`}
              >
                {item.rating}/5
              </span>
            </footer>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
