import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { CursorEffect } from "@/components/effects/CursorEffect";
import { Experience } from "@/components/Experience";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/layout/Footer";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Testimonials } from "@/components/Testimonials";
import { Toaster } from "@/components/ui/toaster";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import "./App.css";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const isLargeViewport = window.matchMedia("(min-width: 1024px)").matches;

    if (!prefersReducedMotion && hasFinePointer && isLargeViewport) {
      const smoother = ScrollSmoother.create({
        smooth: 1.15,
        effects: true,
        smoothTouch: 0,
        normalizeScroll: true,
      });

      return () => {
        smoother?.kill();
      };
    }
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:border focus:border-primary/40 focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-custom-md focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>
      <CursorEffect />
      <Toaster />
      <Header />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="main-content" tabIndex={-1} className="outline-none">
            <Hero />
            <About />
            <Experience />
            <Skills />
            <Projects />
            <Testimonials />
            <Contact />
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
