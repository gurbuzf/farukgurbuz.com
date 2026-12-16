import Image from "next/image";
import Link from "next/link";
import { timeline } from "@/content/cv";
import { publicationGroups } from "@/content/publications";
import { en } from "@/content/types";

const statement = [
  "I study how water moves.",
  "Through rivers, landscapes, and the data we collect about them.",
  "From university research in Iowa to the national water sector in Türkiye,",
  "my work turns data into better decisions about water.",
];

// Chapters are the titled roles; meta reads "PERIOD · PLACE", title reads "ROLE — ORGANIZATION".
const chapters = timeline
  .filter((entry) => entry.title)
  .map((entry) => {
    const [period, place] = entry.meta.en.split(" · ");
    const [role, org] = entry.title!.en.split(" — ");
    return { period, place, role, org, summary: entry.summary?.en };
  });

const papers = publicationGroups.find((g) => g.heading.en === "JOURNAL")!.entries.slice(0, 3);

const links = [
  { label: "GitHub", href: "https://github.com/gurbuzf" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=CVfKPpUAAAAJ" },
  { label: "ORCID", href: "https://orcid.org/0000-0002-5596-667X" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero stays pinned while the story scrolls over it. */}
      <section className="sticky top-0 flex h-svh items-center justify-center px-6 text-center">
        <div className="hero-out">
          <p className="text-[17px] font-medium text-mute sm:text-[21px]">Water Resources Engineer</p>
          <h1 className="mt-3 text-[clamp(3.5rem,12vw,10rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            Faruk Gürbüz
          </h1>
          <p className="mx-auto mt-6 max-w-xl bg-gradient-to-r from-[#0071e3] to-[#30b0c7] bg-clip-text text-[clamp(1.4rem,3vw,2rem)] font-semibold leading-tight tracking-tight text-transparent">
            Turning water data into better decisions.
          </p>
        </div>
        <span aria-hidden className="absolute bottom-8 text-[13px] text-mist">
          Scroll ↓
        </span>
      </section>

      <div className="relative z-10 bg-white">
        <section className="mx-auto max-w-4xl px-6 py-[22vh]">
          {statement.map((line) => (
            <p
              key={line}
              className="light-up text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.03em]"
            >
              {line}
            </p>
          ))}
        </section>

        <section className="mx-auto max-w-5xl px-6 pb-32">
          <div className="unclip relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[16/10]">
            <Image
              src="/images/faruk.jpg"
              alt="Portrait of Faruk Gürbüz"
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover object-[50%_22%]"
            />
          </div>
          <p className="reveal mt-6 text-center text-[17px] text-mute">Based in İstanbul.</p>
        </section>

        <section id="work" className="bg-black px-6 py-32 text-paper sm:py-44">
          <div className="mx-auto max-w-5xl">
            <h2 className="reveal text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.04em]">
              A career,
              <br />
              <span className="text-mist">downstream.</span>
            </h2>
            <ol className="mt-24 space-y-20 sm:space-y-28">
              {chapters.map((c) => (
                <li key={c.org} className="reveal grid gap-4 sm:grid-cols-[14rem_1fr] sm:gap-10">
                  <div className="text-[14px] font-medium uppercase tracking-wider text-mist">
                    {c.period}
                    {c.place && <div className="mt-1 normal-case tracking-normal">{c.place}</div>}
                  </div>
                  <div>
                    <h3 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-semibold leading-tight tracking-[-0.025em]">
                      {c.org}
                    </h3>
                    <p className="mt-2 text-[19px] text-mist">{c.role}</p>
                    {c.summary && <p className="mt-5 max-w-xl text-[19px] leading-relaxed text-paper/80">{c.summary}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="research" className="bg-paper px-6 py-32 sm:py-44">
          <div className="mx-auto max-w-5xl">
            <h2 className="reveal text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.04em]">
              Research.
            </h2>
            <p className="reveal mt-6 max-w-2xl text-[clamp(1.25rem,2.2vw,1.6rem)] font-medium leading-snug text-mute">
              Physics‑based models and machine learning, working together to see floods coming — and to soften
              their blow.
            </p>
            <div className="mt-16 grid gap-5 md:grid-cols-3">
              {papers.map((p) => (
                <a
                  key={p.idLabel}
                  href={p.doi ? `https://doi.org/${p.doi}` : p.url}
                  target="_blank"
                  rel="noopener"
                  className="reveal group flex flex-col rounded-[28px] bg-white p-8 transition-transform duration-500 hover:scale-[1.02]"
                >
                  <span className="text-[13px] font-semibold text-mute">
                    {en(p.venue)} · {p.year}
                  </span>
                  <span className="mt-4 text-[21px] font-semibold leading-snug tracking-tight">{en(p.title)}</span>
                  <span className="mt-auto pt-8 text-[15px] text-link group-hover:underline">Read paper ↗</span>
                </a>
              ))}
            </div>
            <Link href="/publications" className="reveal mt-12 inline-block text-[19px] text-link hover:underline">
              All publications ›
            </Link>
          </div>
        </section>

        <section id="contact" className="px-6 py-32 text-center sm:py-44">
          <h2 className="reveal text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.04em]">
            Let’s talk water.
          </h2>
          <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/faruk-gurbuz"
              target="_blank"
              rel="noopener"
              className="rounded-full bg-action px-7 py-3 text-[17px] text-white transition-opacity hover:opacity-85"
            >
              Connect on LinkedIn
            </a>
            <a
              href="/2026_farukgurbuz_CV.pdf"
              download
              className="rounded-full px-7 py-3 text-[17px] text-action ring-1 ring-action/40 transition-colors hover:bg-action/5"
            >
              Download CV
            </a>
          </div>
          <ul className="reveal mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[15px]">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener" className="text-link hover:underline">
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>

        <footer className="border-t border-black/10 px-6 py-6 text-center text-[12px] text-mist">
          © {new Date().getFullYear()} Faruk Gürbüz
        </footer>
      </div>
    </>
  );
}
