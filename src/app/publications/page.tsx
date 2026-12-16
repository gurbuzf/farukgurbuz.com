import type { Metadata } from "next";
import { publicationGroups } from "@/content/publications";
import { en } from "@/content/types";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Journal articles, conference papers and thesis by Faruk Gürbüz on flood forecasting, hydrological modeling and machine learning.",
  alternates: { canonical: "/publications" },
};

const SCHOLAR = "https://scholar.google.com/citations?user=CVfKPpUAAAAJ";

export default function PublicationsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-36 pb-32">
      <h1 className="text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-none tracking-[-0.04em]">Publications.</h1>

      {publicationGroups.map((group) => (
        <section key={group.heading.en} className="mt-20">
          <h2 className="reveal border-b border-black/10 pb-3 text-[13px] font-semibold uppercase tracking-wider text-mute">
            {group.heading.en}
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
                  {en(p.title)}
                </a>
                <p className="mt-2 text-[15px] leading-relaxed text-mute">
                  {p.authors.map((a, i) => (
                    <span key={i}>
                      {i > 0 && ", "}
                      <span className={a === p.highlightAuthor ? "font-semibold text-ink" : undefined}>{a}</span>
                    </span>
                  ))}
                  {" · "}
                  {p.year} · {en(p.venue)}
                  {p.langNote && ` · ${p.langNote.en}`}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <a href={SCHOLAR} target="_blank" rel="noopener" className="mt-12 inline-block text-[17px] text-link hover:underline">
        Full record on Google Scholar ›
      </a>
    </div>
  );
}
