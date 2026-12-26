import { SITE_URL } from "@/data/personal";
import { DEFAULT_LANG, LANGS, localizedPath } from "@/lib/i18n";

/**
 * Canonical plus hreflang for every language and x-default, all pointing at
 * the same page. The canonical is always the default-language URL so the two
 * translations are not treated as competing pages.
 */
export function languageAlternates(path: string) {
  return {
    canonical: `${SITE_URL}${localizedPath(path, DEFAULT_LANG)}`,
    languages: {
      ...Object.fromEntries(
        LANGS.map((lang) => [lang, `${SITE_URL}${localizedPath(path, lang)}`]),
      ),
      "x-default": `${SITE_URL}${localizedPath(path, DEFAULT_LANG)}`,
    },
  };
}
