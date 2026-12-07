import { VisitorCounter } from "@/components/VisitorCounter";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { profile } from "@/data";
import { motion, useReducedMotion } from "framer-motion";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-scroll";

const navItems = [
  { name: "About", to: "about" },
  { name: "Experience", to: "experience" },
  { name: "Skills", to: "skills" },
  { name: "Projects", to: "projects" },
  { name: "Contact", to: "contact" },
];

export function Header() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { y: -8 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`sticky left-0 right-0 top-0 z-50 border-b transition-colors duration-200 ${
        isScrolled
          ? "border-border/80 bg-background/90 backdrop-blur-md"
          : "border-transparent bg-background/60 backdrop-blur-sm"
      }`}
      role="banner"
    >
      <nav
        className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="flex items-center gap-3">
          <Link
            to="hero"
            href="#hero"
            spy={true}
            smooth={true}
            offset={-72}
            duration={500}
            onSetActive={() => setActiveSection("hero")}
            className="flex cursor-pointer items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 font-heading text-sm font-bold tracking-tight text-primary">
              {profile.monogram}
            </span>
            <div className="flex flex-col">
              <span className="font-heading text-base font-semibold leading-tight text-foreground sm:text-lg">
                {profile.name}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {profile.role}
              </span>
            </div>
          </Link>
          <VisitorCounter />
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <ul className="flex items-center gap-1" role="menubar">
            {navItems.map((item) => (
              <li key={item.to} role="none">
                <Link
                  to={item.to}
                  href={`#${item.to}`}
                  spy={true}
                  smooth={true}
                  offset={-72}
                  duration={500}
                  onSetActive={() => setActiveSection(item.to)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    activeSection === item.to
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                  role="menuitem"
                  tabIndex={0}
                  aria-current={activeSection === item.to ? "page" : undefined}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <Button asChild size="sm" className="rounded-full px-4">
            <Link
              to="contact"
              href="#contact"
              spy={true}
              smooth={true}
              offset={-72}
              duration={500}
              className="cursor-pointer"
            >
              Let&apos;s talk
            </Link>
          </Button>

          <ThemeToggle />
        </div>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <div className="flex items-center gap-2.5 md:hidden">
            <ThemeToggle />
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9"
                aria-label="Open navigation menu"
                aria-expanded={isOpen}
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
          </div>
          <SheetContent
            className="border-l border-border bg-background md:hidden"
            aria-label="Mobile navigation menu"
          >
            <nav className="mt-10 flex flex-col gap-3" role="navigation">
              <SheetTitle className="mb-2 text-left font-heading text-xl font-semibold text-foreground">
                Navigation
              </SheetTitle>
              {navItems.map((item, idx) => (
                <Link
                  key={item.to}
                  to={item.to}
                  href={`#${item.to}`}
                  spy={true}
                  smooth={true}
                  offset={-72}
                  duration={500}
                  onSetActive={() => setActiveSection(item.to)}
                  onClick={() => setIsOpen(false)}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-sm font-medium transition-colors ${
                    activeSection === item.to
                      ? "border-primary/30 bg-primary/10 text-primary"
                      : "border-border bg-card hover:bg-muted"
                  }`}
                  tabIndex={0}
                  aria-current={activeSection === item.to ? "page" : undefined}
                >
                  <span>{item.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
              <Button asChild className="mt-3 w-full">
                <Link
                  to="contact"
                  href="#contact"
                  spy={true}
                  smooth={true}
                  offset={-72}
                  duration={500}
                  onClick={() => setIsOpen(false)}
                  className="cursor-pointer"
                >
                  Start a conversation
                </Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </nav>
    </motion.header>
  );
}
