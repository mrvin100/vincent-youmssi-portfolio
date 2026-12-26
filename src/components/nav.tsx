import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { NAV_LINKS } from "@/data/routes";
import { getDictionary } from "@/data/ui";
import { localizedPath, type Lang } from "@/lib/i18n";

export function Nav({ lang }: { lang: Lang }) {
  const dict = getDictionary(lang);

  return (
    <nav className="flex flex-wrap items-center gap-4 py-8 text-sm">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={localizedPath(link.href, lang)}
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          {dict.nav[link.key]}
        </Link>
      ))}
      <div className="ml-auto flex items-center gap-1">
        <LanguageToggle lang={lang} label={dict.languageToggle} />
        <ThemeToggle label={dict.themeToggle} />
      </div>
    </nav>
  );
}
