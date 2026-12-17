import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/content/types";
import { ui } from "@/content/ui";

// `path` is the page path without the language prefix ("" for home), so the switch lands on the same page.
export function SiteHeader({ lang, path }: { lang: Locale; path: string }) {
  const t = ui[lang];
  const other: Locale = lang === "en" ? "tr" : "en";
  const nav = [
    { href: `/${lang}#work`, label: t.nav.work },
    { href: `/${lang}#research`, label: t.nav.research },
    { href: `/${lang}#contact`, label: t.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur-xl backdrop-saturate-150">
      <nav className="mx-auto flex h-12 max-w-5xl items-center justify-between px-6 text-[12px] tracking-tight">
        <Link href={`/${lang}`} aria-label={t.home} className="transition-opacity hover:opacity-70">
          <Image src="/images/logo-mark.png" alt="" width={21} height={28} preload />
        </Link>
        <div className="flex items-center gap-5 sm:gap-8">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-ink/80 transition-colors hover:text-ink">
              {item.label}
            </Link>
          ))}
          {/* Plain <a>: a prefetching <Link> would hit the proxy and save the other language as the visitor's choice. */}
          <a
            href={`/${other}${path}`}
            hrefLang={other}
            lang={other}
            aria-label={t.switchTo}
            className="font-medium text-ink/80 transition-colors hover:text-ink"
          >
            {other.toUpperCase()}
          </a>
          <a
            href="/farukgurbuz_CV.pdf"
            className="rounded-full bg-ink px-3 py-1 text-white transition-opacity hover:opacity-80"
          >
            CV
          </a>
        </div>
      </nav>
    </header>
  );
}
