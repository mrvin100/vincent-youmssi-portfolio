"use client";

import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import type { Experience } from "@/data/experience";
import { t } from "@/lib/i18n";

export function ExperienceItem({ item }: { item: Experience }) {
  return (
    <AccordionItem value={item.company + t(item.period)}>
      <AccordionTrigger className="hover:no-underline">
        <div className="flex flex-col items-start gap-1 text-left">
          <p className="font-semibold text-foreground">
            {t(item.role)}{" "}
            <span className="font-normal text-muted-foreground">
              @ {item.company}
            </span>
          </p>
          <p className="text-sm text-muted-foreground">
            {t(item.period)} · {t(item.type)} · {item.location}
          </p>
        </div>
      </AccordionTrigger>
      <AccordionContent>
        {item.description.length > 0 && (
          <ul className="mb-3 list-inside list-disc space-y-1 text-muted-foreground">
            {item.description.map((point, i) => (
              <li key={i}>{t(point)}</li>
            ))}
          </ul>
        )}
        {item.tech.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {item.tech.map((t) => (
              <Badge key={t} variant="secondary">
                {t}
              </Badge>
            ))}
          </div>
        )}
      </AccordionContent>
    </AccordionItem>
  );
}
