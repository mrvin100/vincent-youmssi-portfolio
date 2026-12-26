import Link from "next/link";
import { getDictionary } from "@/data/ui";
import { localizedPath, type Lang } from "@/lib/i18n";
import type { RouteKey } from "@/data/routes";

interface RelatedNavProps {
  lang: Lang;
  links: { href: string; key: RouteKey }[];
}

export function RelatedNav({ lang, links }: RelatedNavProps) {
  const dict = getDictionary(lang);

  return (
    <nav className="flex gap-4 text-sm text-muted-foreground">
      <span>{dict.related}</span>
      {links.map((link) => (
        <Link
          key={link.href}
          href={localizedPath(link.href, lang)}
          className="underline underline-offset-4 hover:text-foreground"
        >
          {dict.nav[link.key]}
        </Link>
      ))}
    </nav>
  );
}
