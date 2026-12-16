// Content keeps its Turkish translations so a language switch can return later; the site renders `.en` for now.
export type Bilingual = { en: string; tr: string };

export const en = (field: string | Bilingual) => (typeof field === "string" ? field : field.en);
