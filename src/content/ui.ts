import type { Locale } from "./types";

// Interface text for each language. Career and publication content carries its own translations.
export const ui = {
  en: {
    role: "Water Resources Engineer",
    description:
      "Faruk Gürbüz is a water resources engineer and geospatial data scientist working on flood forecasting, hydrological modeling, remote sensing and machine learning.",
    home: "Faruk Gürbüz — home",
    nav: { work: "Work", research: "Research", contact: "Contact" },
    switchTo: "Türkçe",
    tagline: "Turning water data into better decisions.",
    scroll: "Scroll",
    statement: [
      "I study how water moves.",
      "Through rivers, landscapes, and the data we collect about them.",
      "From university research in Iowa to the national water sector in Türkiye,",
      "my work turns data into better decisions about water.",
    ],
    portraitAlt: "Portrait of Faruk Gürbüz",
    based: "Based in İstanbul.",
    career: ["A career,", "downstream."],
    research: "Research.",
    researchLead:
      "Physics‑based models and machine learning, working together to see floods coming — and to soften their blow.",
    readPaper: "Read paper",
    allPublications: "All publications",
    contact: "Let’s talk water.",
    linkedin: "Connect on LinkedIn",
    downloadCv: "Download CV",
    publications: "Publications",
    publicationsDescription:
      "Journal articles, conference papers and thesis by Faruk Gürbüz on flood forecasting, hydrological modeling and machine learning.",
    scholar: "Full record on Google Scholar",
  },
  tr: {
    role: "Su Kaynakları Mühendisi",
    description:
      "Faruk Gürbüz; taşkın tahmini, hidrolojik modelleme, uzaktan algılama ve makine öğrenmesi üzerine çalışan bir su kaynakları mühendisi ve mekânsal veri bilimcisidir.",
    home: "Faruk Gürbüz — ana sayfa",
    nav: { work: "Kariyer", research: "Araştırma", contact: "İletişim" },
    switchTo: "English",
    tagline: "Su verisini daha iyi kararlara dönüştürüyorum.",
    scroll: "Kaydır",
    statement: [
      "Suyun nasıl hareket ettiğini inceliyorum.",
      "Nehirlerde, arazide ve onlar hakkında topladığımız verilerde.",
      "Iowa’daki üniversite araştırmalarından Türkiye’nin ulusal su sektörüne,",
      "çalışmalarım veriyi su için daha iyi kararlara dönüştürüyor.",
    ],
    portraitAlt: "Faruk Gürbüz’ün portresi",
    based: "İstanbul’da yaşıyorum.",
    career: ["Bir kariyer,", "mansaba doğru."],
    research: "Araştırma.",
    researchLead:
      "Fizik tabanlı modeller ve makine öğrenmesi, taşkınları önceden görmek ve etkilerini hafifletmek için birlikte çalışıyor.",
    readPaper: "Makaleyi oku",
    allPublications: "Tüm yayınlar",
    contact: "Su hakkında konuşalım.",
    linkedin: "LinkedIn’de bağlantı kur",
    downloadCv: "CV’yi indir",
    publications: "Yayınlar",
    publicationsDescription:
      "Faruk Gürbüz’ün taşkın tahmini, hidrolojik modelleme ve makine öğrenmesi üzerine dergi makaleleri, bildirileri ve tezi.",
    scholar: "Tüm kayıt Google Scholar’da",
  },
} satisfies Record<Locale, unknown>;
