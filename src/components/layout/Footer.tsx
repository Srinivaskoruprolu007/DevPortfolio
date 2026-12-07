import { Button } from "@/components/ui/button";
import { profile } from "@/data";
import { ArrowUp, Github, Linkedin } from "lucide-react";
import { Link } from "react-scroll";

const footerLinks = [
  { name: "About", to: "about" },
  { name: "Experience", to: "experience" },
  { name: "Skills", to: "skills" },
  { name: "Projects", to: "projects" },
  { name: "Testimonials", to: "testimonials" },
  { name: "Contact", to: "contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-card/40 py-10">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 font-heading text-sm font-bold tracking-tight text-primary">
              {profile.monogram}
            </span>
            <div>
              <p className="font-heading text-sm font-semibold text-foreground sm:text-base">
                {profile.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {profile.role} · {profile.location}
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {footerLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    href={`#${item.to}`}
                    smooth={true}
                    offset={-72}
                    duration={500}
                    className="cursor-pointer rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit GitHub profile"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit LinkedIn profile"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild className="ml-1">
              <Link
                to="hero"
                href="#hero"
                smooth={true}
                offset={-72}
                duration={500}
                className="cursor-pointer"
                aria-label="Back to top"
              >
                <ArrowUp className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Top
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-8 border-t border-border/70 pt-5 text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
