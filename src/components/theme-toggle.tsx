"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle({ label }: { label: string }) {
  const { setTheme, resolvedTheme } = useTheme();

  // The rendered markup deliberately does not depend on the resolved theme:
  // the server cannot know it, and branching on it here would either mismatch
  // during hydration or need a mount flag to paper over it. CSS picks the icon
  // from the `dark` class next-themes sets on <html>, and the click handler
  // only runs on the client, where the resolved theme is known.
  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-8 w-8"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="hidden h-4 w-4 dark:block" />
      <Moon className="h-4 w-4 dark:hidden" />
      <span className="sr-only">{label}</span>
    </Button>
  );
}
