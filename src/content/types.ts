export const locales = ["en", "tr"] as const;
export type Locale = (typeof locales)[number];

export const isLocale = (value: string | undefined): value is Locale => locales.includes(value as Locale);

export type Bilingual = { en: string; tr: string };

// Plain strings (names, journal titles) are the same in both languages.
export const pick = (field: string | Bilingual, lang: Locale) => (typeof field === "string" ? field : field[lang]);
