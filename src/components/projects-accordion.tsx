"use client";

import { Accordion } from "@/components/ui/accordion";
import { ProjectItem } from "@/components/project-item";
import type { ResolvedProject } from "@/lib/resolve";
import type { Dictionary } from "@/data/ui";

export function ProjectsAccordion({
  items,
  dict,
}: {
  items: ResolvedProject[];
  dict: Dictionary["projects"];
}) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item) => (
        <ProjectItem key={item.name} item={item} dict={dict} />
      ))}
    </Accordion>
  );
}
