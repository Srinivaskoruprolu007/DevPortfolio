import { Button } from "@/components/ui/button";
import { experience, profile } from "@/data";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { Link } from "react-scroll";
import HeroImagePng from "../Assets/Hero_Image.png";
import HeroImageWebp from "../Assets/Hero_Image.webp";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const currentOrg = experience[0];
  const currentRole = currentOrg?.roles.find((role) => role.current) ?? currentOrg?.roles[0];

  return (
    <section
      id="hero"
      className="relative overflow-hidden px-4 pb-12 pt-24 sm:pb-14 sm:pt-24 lg:pb-16 lg:pt-24"
      aria-labelledby="hero-heading"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { y: 8 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="container mx-auto max-w-6xl"
      >
        {/* Editorial Top Metadata Rail */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4 lg:mb-10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium tracking-[0.2em] text-primary">
              00
            </span>
            <span className="h-px w-5 bg-border" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {profile.role}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="hidden items-center gap-1.5 text-muted-foreground sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {profile.location}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-medium text-primary">
              <span
                className="h-1.5 w-1.5 rounded-full bg-primary"
                aria-hidden="true"
              />
              {profile.availability}
            </span>
          </div>
        </div>

        {/* Asymmetric Editorial Split: Dominant Intro + Spacious Portrait */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 lg:pr-4">
            <h1
              id="hero-heading"
              className="mb-5 font-heading text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-4xl lg:text-[3.15rem]"
            >
              Building clean, responsive web products with React, TypeScript,
              and Node.js.
            </h1>

            <p className="mb-8 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              {profile.summary}
            </p>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <Button asChild size="lg" className="px-5 sm:px-6">
                <Link
                  to="projects"
                  href="#projects"
                  spy={true}
                  smooth={true}
                  offset={-72}
                  duration={500}
                  className="cursor-pointer"
                >
                  View projects
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>

              <Button variant="outline" size="lg" asChild className="px-5 sm:px-6">
                <Link
                  to="contact"
                  href="#contact"
                  spy={true}
                  smooth={true}
                  offset={-72}
                  duration={500}
                  className="cursor-pointer"
                >
                  Contact
                </Link>
              </Button>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:col-span-5 lg:max-w-none">
            <figure className="overflow-hidden rounded-2xl border border-border/80 bg-card/50 p-2">
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-muted/30">
                <picture>
                  <source srcSet={HeroImageWebp} type="image/webp" />
                  <img
                    src={HeroImagePng}
                    alt="Portrait of Srinivas Koruprolu"
                    width={900}
                    height={1350}
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top"
                  />
                </picture>
              </div>
              <figcaption className="flex items-center justify-between px-2 pb-1 pt-3 font-mono text-[11px] text-muted-foreground">
                <span>{profile.name}</span>
                <span>{profile.location}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Architectural Workbench Strip (Unified Hairline Grid) */}
        <div className="mt-10 border-y border-border/80 lg:mt-14">
          <div className="grid grid-cols-1 divide-y divide-border/80 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Mobile: 2-column paired info; Desktop: separate architectural cells */}
            <div className="grid grid-cols-2 divide-x divide-border/80 lg:col-span-8 lg:grid-cols-2">
              <Link
                to="experience"
                href="#experience"
                smooth={true}
                offset={-72}
                duration={500}
                className="group block cursor-pointer py-4 pr-3 transition-colors hover:bg-muted/30 sm:px-5 sm:py-5 lg:pl-0"
              >
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    Currently
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-heading text-sm font-semibold text-foreground sm:text-base">
                  {currentRole?.title ?? profile.role}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {currentOrg?.company} · {currentOrg?.totalPeriod}
                </p>
              </Link>

              <Link
                to="skills"
                href="#skills"
                smooth={true}
                offset={-72}
                duration={500}
                className="group block cursor-pointer py-4 pl-4 transition-colors hover:bg-muted/30 sm:px-5 sm:py-5"
              >
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    Core Stack
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-heading text-sm font-semibold text-foreground sm:text-base">
                  React · Next.js · TypeScript
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Node.js · PostgreSQL · Tailwind CSS
                </p>
              </Link>
            </div>

            {/* Links & Resume Cell */}
            <div className="py-4 sm:px-5 sm:py-5 lg:col-span-4 lg:pr-0">
              <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Links &amp; Resume
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit my GitHub profile"
                  className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with me on LinkedIn"
                  className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href={profile.resumeDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download my resume as PDF"
                  download="Srinivas_Koruprolu_Resume.pdf"
                  className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Resume
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label={`Email ${profile.name}`}
                  className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
