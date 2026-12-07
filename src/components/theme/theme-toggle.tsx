"use client";

import { useTheme } from "@/components/theme/theme-provider";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

function resolveActiveTheme(theme: string): "light" | "dark" {
  if (theme === "system" && typeof window !== "undefined") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return theme === "dark" ? "dark" : "light";
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const resolved = resolveActiveTheme(theme);
  const isDark = resolved === "dark";
  const nextTheme = isDark ? "light" : "dark";

  const toggleTheme = () => {
    setTheme(nextTheme);
    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(25);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${nextTheme} mode`}
      className="relative h-8 w-14 overflow-hidden rounded-full border border-border bg-muted/80 p-1 transition-colors hover:border-primary/40"
    >
      <motion.div
        layout
        transition={{
          type: "spring",
          stiffness: 450,
          damping: 28,
        }}
        className="absolute left-1 top-1 h-6 w-6 rounded-full border border-border/80 bg-card shadow-sm"
        style={{
          transform: isDark ? "translateX(24px)" : "translateX(0px)",
        }}
      />

      <div className="relative flex w-full items-center justify-between px-1.5">
        <Sun
          className={`h-3.5 w-3.5 transition-opacity duration-200 ${
            !isDark ? "text-amber-600 opacity-100" : "text-muted-foreground opacity-45"
          }`}
          aria-hidden="true"
        />
        <Moon
          className={`h-3.5 w-3.5 transition-opacity duration-200 ${
            isDark ? "text-primary opacity-100" : "text-muted-foreground opacity-45"
          }`}
          aria-hidden="true"
        />
      </div>
    </Button>
  );
}
