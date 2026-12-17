import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter } from "next/font/google";
import { isLocale, locales } from "@/content/types";
import { ui } from "@/content/ui";
import "../globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"] });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = ui[lang];
  const siteName = `Faruk Gürbüz — ${t.role}`;
  return {
    metadataBase: new URL("https://farukgurbuz.com"),
    title: { default: siteName, template: "%s — Faruk Gürbüz" },
    description: t.description,
    keywords: [
      "Faruk Gürbüz",
      "Faruk Gurbuz",
      "water resources engineer",
      "su kaynakları mühendisi",
      "geospatial data scientist",
      "hydrology",
      "hidroloji",
      "flood forecasting",
      "taşkın tahmini",
      "hydrological modeling",
      "machine learning",
      "remote sensing",
      "GIS",
    ],
    authors: [{ name: "Faruk Gürbüz", url: "https://farukgurbuz.com" }],
    creator: "Faruk Gürbüz",
    alternates: { canonical: `/${lang}`, languages: { en: "/en", tr: "/tr", "x-default": "/" } },
    openGraph: {
      title: siteName,
      description: t.description,
      url: `/${lang}`,
      siteName: "Faruk Gürbüz",
      locale: lang === "tr" ? "tr_TR" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: siteName, description: t.description },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = ui[lang];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": "https://farukgurbuz.com/#person",
      name: "Faruk Gürbüz",
      alternateName: "Faruk Gurbuz",
      url: "https://farukgurbuz.com",
      image: "https://farukgurbuz.com/images/faruk.jpg",
      jobTitle: t.role,
      description: t.description,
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
      inLanguage: ["en", "tr"],
      author: { "@id": "https://farukgurbuz.com/#person" },
    },
  ];

  return (
    <html lang={lang} className={inter.variable}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
