"use client";

import { Accordion } from "@/components/ui/accordion";
import { ExperienceItem } from "@/components/experience-item";
import type { ResolvedExperience } from "@/lib/resolve";

export function ExperienceAccordion({ items }: { items: ResolvedExperience[] }) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item) => (
        <ExperienceItem key={item.company + item.period} item={item} />
      ))}
    </Accordion>
  );
}
