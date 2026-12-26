"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { localizedPath, otherLang, stripLang, type Lang } from "@/lib/i18n";

/**
 * Swaps the locale while staying on the same page, so the reader keeps their
 * place. A link rather than a button: the two languages are separate URLs, and
 * this makes them crawlable and openable in a new tab.
 */
export function LanguageToggle({ lang, label }: { lang: Lang; label: string }) {
  const pathname = usePathname() ?? "/";
  const target = otherLang(lang);

  return (
    <Button variant="ghost" size="sm" asChild className="h-8 px-2 text-xs font-medium">
      <Link href={localizedPath(stripLang(pathname), target)} title={label}>
        {target.toUpperCase()}
        <span className="sr-only">{label}</span>
      </Link>
    </Button>
  );
}
