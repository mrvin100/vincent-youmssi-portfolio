import type { Experience } from "@/data/experience";
import type { Project } from "@/data/projects";
import type { CertificationGroup } from "@/data/certifications";
import type { Dictionary } from "@/data/ui";
import { t, type Lang } from "@/lib/i18n";

/**
 * Client components get plain strings, never Localized values. Resolving on the
 * server keeps the other language out of the RSC payload, which would otherwise
 * ship both translations of every description to every visitor.
 */

export interface ResolvedExperience {
  role: string;
  type: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  tech: string[];
}

export interface ResolvedProject {
  name: string;
  role: string;
  period: string;
  type: Project["type"];
  description: string[];
  tech: string[];
  url?: string;
  subProjects?: { name: string; url?: string }[];
}

export interface ResolvedCertification {
  name: string;
  summary?: string;
  url?: string;
  demoUrl?: string;
  demoLabel?: string;
}

export interface ResolvedCertificationGroup {
  trainer: string;
  url?: string;
  /** Pluralised here: the dictionary's count() cannot cross to the client. */
  countLabel: string;
  certifications: ResolvedCertification[];
}

export function resolveExperience(items: Experience[], lang: Lang): ResolvedExperience[] {
  return items.map((item) => ({
    role: t(item.role, lang),
    type: t(item.type, lang),
    company: item.company,
    location: item.location,
    period: t(item.period, lang),
    description: item.description.map((point) => t(point, lang)),
    tech: item.tech,
  }));
}

export function resolveProjects(items: Project[], lang: Lang): ResolvedProject[] {
  return items.map((item) => ({
    name: item.name,
    role: t(item.role, lang),
    period: t(item.period, lang),
    type: item.type,
    description: item.description.map((point) => t(point, lang)),
    tech: item.tech,
    url: item.url,
    subProjects: item.subProjects,
  }));
}

export function resolveCertifications(
  groups: CertificationGroup[],
  lang: Lang,
  dict: Dictionary["certifications"],
): ResolvedCertificationGroup[] {
  return groups.map((group) => ({
    trainer: group.trainer,
    url: group.url,
    countLabel: dict.count(group.certifications.length),
    certifications: group.certifications.map((cert) => ({
      name: cert.name,
      summary: cert.summary === undefined ? undefined : t(cert.summary, lang),
      url: cert.url,
      demoUrl: cert.demoUrl,
      demoLabel: cert.demoLabel,
    })),
  }));
}
