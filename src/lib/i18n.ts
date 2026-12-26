export const LANGS = ["en", "fr"] as const;

export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = "en";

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
