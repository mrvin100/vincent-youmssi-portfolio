export const LANGS = ["en", "fr"] as const;

export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = "en";

/** Each language in its own words, so a reader recognises their own. */
export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  fr: "Français",
};

/**
 * A value that may be translated. A bare value means "same in every language",
 * so untranslated data stays valid without a wrapper object.
 */
export type Localized<T> = T | Readonly<Record<Lang, T>>;

export type LocalizedText = Localized<string>;

function isTranslated<T>(value: Localized<T>): value is Readonly<Record<Lang, T>> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    DEFAULT_LANG in value
  );
}

/** Resolve a localized value, falling back to the default language. */
export function t<T>(value: Localized<T>, lang: Lang = DEFAULT_LANG): T {
  if (!isTranslated(value)) return value;
  return value[lang] ?? value[DEFAULT_LANG];
}

/** Resolve every item of a localized list. */
export function tAll<T>(values: readonly Localized<T>[], lang: Lang = DEFAULT_LANG): T[] {
  return values.map((value) => t(value, lang));
}

export function isLang(value: string | null | undefined): value is Lang {
  return !!value && (LANGS as readonly string[]).includes(value);
}

/**
 * English lives at the root (/about) and French takes a prefix (/fr/about), so
 * every URL that existed before this became bilingual still resolves.
 */
export function localizedPath(path: string, lang: Lang): string {
  if (lang === DEFAULT_LANG) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/**
 * The locale-free path: "/fr/about", "/en/about" and "/about" all give
 * "/about". The default language is stripped too, because the proxy rewrites
 * unprefixed requests onto it, so usePathname() in a client component sees
 * "/en/about" even though the address bar shows "/about".
 */
export function stripLang(path: string): string {
  for (const lang of LANGS) {
    if (path === `/${lang}`) return "/";
    if (path.startsWith(`/${lang}/`)) return path.slice(lang.length + 1);
  }
  return path;
}

/** The other language, for a two-language toggle. */
export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "fr" : "en";
}

/**
 * Coerce a route param to a language. The [lang] layout 404s on anything
 * unknown and generateStaticParams only emits real locales, so this is a
 * total function rather than a validation step.
 */
export function toLang(value: string | undefined): Lang {
  return isLang(value) ? value : DEFAULT_LANG;
}
