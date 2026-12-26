"use client";

import { Accordion } from "@/components/ui/accordion";
import { CertificationGroupItem } from "@/components/certification-item";
import type { ResolvedCertificationGroup } from "@/lib/resolve";

export function CertificationsAccordion({
  groups,
  verifyLabel,
}: {
  groups: ResolvedCertificationGroup[];
  verifyLabel: string;
}) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {groups.map((group) => (
        <CertificationGroupItem
          key={group.trainer}
          group={group}
          verifyLabel={verifyLabel}
        />
      ))}
    </Accordion>
  );
}
