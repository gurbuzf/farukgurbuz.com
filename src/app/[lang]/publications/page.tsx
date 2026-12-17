import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publicationGroups } from "@/content/publications";
import { isLocale, pick } from "@/content/types";
import { ui } from "@/content/ui";
import { SiteHeader } from "../site-header";

const SCHOLAR = "https://scholar.google.com/citations?user=CVfKPpUAAAAJ";

export async function generateMetadata({ params }: PageProps<"/[lang]/publications">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: ui[lang].publications,
    description: ui[lang].publicationsDescription,
    alternates: {
      canonical: `/${lang}/publications`,
      languages: { en: "/en/publications", tr: "/tr/publications", "x-default": "/publications" },
    },
  };
}

export default async function PublicationsPage({ params }: PageProps<"/[lang]/publications">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];

  return (
    <>
      <SiteHeader lang={lang} path="/publications" />
      <main className="mx-auto max-w-3xl px-6 pt-36 pb-32">
        <h1 className="text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-none tracking-[-0.04em]">{t.publications}.</h1>

        {publicationGroups.map((group) => (
          <section key={group.heading.en} className="mt-20">
            <h2 className="reveal border-b border-black/10 pb-3 text-[13px] font-semibold uppercase tracking-wider text-mute">
              {group.heading[lang]}
            </h2>
            <ul>
              {group.entries.map((p) => (
                <li key={p.idLabel} className="reveal border-b border-black/5 py-7">
                  <a
                    href={p.doi ? `https://doi.org/${p.doi}` : p.url || SCHOLAR}
                    target="_blank"
                    rel="noopener"
                    className="text-[21px] font-semibold leading-snug tracking-tight transition-colors hover:text-link"
                  >
                    {pick(p.title, lang)}
                  </a>
                  <p className="mt-2 text-[15px] leading-relaxed text-mute">
                    {p.authors.map((a, i) => (
                      <span key={i}>
                        {i > 0 && ", "}
                        <span className={a === p.highlightAuthor ? "font-semibold text-ink" : undefined}>{a}</span>
                      </span>
                    ))}
                    {" · "}
                    {p.year} · {pick(p.venue, lang)}
                    {p.langNote && ` · ${p.langNote[lang]}`}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <a href={SCHOLAR} target="_blank" rel="noopener" className="mt-12 inline-block text-[17px] text-link hover:underline">
          {t.scholar} ›
        </a>
      </main>
    </>
  );
}
