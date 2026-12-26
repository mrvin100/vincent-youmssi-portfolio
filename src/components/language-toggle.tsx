"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LANGS, LANG_NAMES, localizedPath, stripLang, type Lang } from "@/lib/i18n";

/**
 * Each option is a real link, so switching is a navigation the browser
 * understands: it keeps the reader on the same page, prefetches, and works
 * with middle-click once the menu is open.
 *
 * Radix only mounts the menu when it opens, so these links are not in the
 * server-rendered HTML. Crawlers find the translations through the hreflang
 * alternates in the page metadata and the per-locale sitemap entries, which
 * are the signals Google actually uses, rather than through this control.
 */
export function LanguageToggle({ lang, label }: { lang: Lang; label: string }) {
  const pathname = usePathname() ?? "/";
  const path = stripLang(pathname);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Languages className="h-4 w-4" />
          <span className="sr-only">{label}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-36">
        {LANGS.map((code) => (
          <DropdownMenuItem key={code} asChild>
            <Link href={localizedPath(path, code)} className="cursor-pointer">
              {LANG_NAMES[code]}
              {code === lang && <Check className="ml-auto size-4" />}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
