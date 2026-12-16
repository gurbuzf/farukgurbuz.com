import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"] });

const SITE_NAME = "Faruk Gürbüz — Water Resources Engineer";
const SITE_DESCRIPTION =
  "Faruk Gürbüz is a water resources engineer and geospatial data scientist working on flood forecasting, hydrological modeling, remote sensing and machine learning.";

export const metadata: Metadata = {
  metadataBase: new URL("https://farukgurbuz.com"),
  title: { default: SITE_NAME, template: "%s — Faruk Gürbüz" },
  description: SITE_DESCRIPTION,
  keywords: [
    "Faruk Gürbüz",
    "Faruk Gurbuz",
    "water resources engineer",
    "geospatial data scientist",
    "hydrology",
    "flood forecasting",
    "hydrological modeling",
    "machine learning",
    "remote sensing",
    "GIS",
  ],
  authors: [{ name: "Faruk Gürbüz", url: "https://farukgurbuz.com" }],
  creator: "Faruk Gürbüz",
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: "Faruk Gürbüz",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: SITE_DESCRIPTION },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://farukgurbuz.com/#person",
    name: "Faruk Gürbüz",
    alternateName: "Faruk Gurbuz",
    url: "https://farukgurbuz.com",
    image: "https://farukgurbuz.com/images/faruk.jpg",
    jobTitle: "Water Resources Engineer",
    description: SITE_DESCRIPTION,
    knowsAbout: ["Hydrology", "Water Resources Engineering", "Flood Forecasting", "GIS", "Remote Sensing", "Machine Learning"],
    sameAs: [
      "https://scholar.google.com/citations?user=CVfKPpUAAAAJ",
      "https://orcid.org/0000-0002-5596-667X",
      "https://github.com/gurbuzf",
      "https://www.linkedin.com/in/faruk-gurbuz",
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "University of Iowa" },
      { "@type": "CollegeOrUniversity", name: "Istanbul Technical University" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://farukgurbuz.com/#website",
    url: "https://farukgurbuz.com",
    name: "Faruk Gürbüz",
    author: { "@id": "https://farukgurbuz.com/#person" },
  },
];

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#research", label: "Research" },
  { href: "/#contact", label: "Contact" },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur-xl backdrop-saturate-150">
          <nav className="mx-auto flex h-12 max-w-5xl items-center justify-between px-6 text-[12px] tracking-tight">
            <Link href="/" aria-label="Faruk Gürbüz — home" className="transition-opacity hover:opacity-70">
              <Image src="/images/logo-mark.png" alt="" width={21} height={28} preload />
            </Link>
            <div className="flex items-center gap-5 sm:gap-8">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="text-ink/80 transition-colors hover:text-ink">
                  {item.label}
                </Link>
              ))}
              <a
                href="/2026_farukgurbuz_CV.pdf"
                className="rounded-full bg-ink px-3 py-1 text-white transition-opacity hover:opacity-80"
              >
                CV
              </a>
            </div>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
