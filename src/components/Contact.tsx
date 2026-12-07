import { SectionShell } from "@/components/layout/SectionShell";
import { profile } from "@/data";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { ContactForm } from "./contact/contact-form";

export function Contact() {
  return (
    <SectionShell
      id="contact"
      index="06"
      eyebrow="Contact"
      title="Let's build something reliable"
      description="Share what you are building, a role you are hiring for, or a problem you want help shipping."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left Editorial Column */}
        <div className="space-y-8 lg:col-span-5">
          <div className="space-y-3">
            <p className="text-base leading-7 text-muted-foreground">
              {profile.availability}. Reach out directly by email or use the
              form to send a message.
            </p>
          </div>

          {/* Hairline Contact Ledger */}
          <div className="divide-y divide-border/80 border-y border-border/80">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    Direct Email
                  </span>
                  <span className="font-heading text-sm font-semibold text-foreground group-hover:text-primary sm:text-base">
                    {profile.email}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden="true"
              />
            </a>

            <div className="flex items-center gap-3 py-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Location
                </span>
                <span className="text-sm font-medium text-foreground">
                  {profile.location}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 py-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Profiles
              </span>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </SectionShell>
  );
}
