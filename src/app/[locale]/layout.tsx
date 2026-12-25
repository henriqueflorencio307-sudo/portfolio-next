import type { Metadata } from "next";
import { Archivo, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { Providers } from "../providers";
import en from "../translations/en.json";
import es from "../translations/es.json";
import pt from "../translations/pt.json";
import { languageAlternates, locales, siteUrl } from "../utils/seo";
import "../globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: "700", variable: "--font-jetbrains" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: "600", style: "italic", variable: "--font-playfair" });

const content: Record<
  string,
  { lang: string; ogLocale: string; seo: typeof pt.seo; jobTitle: string }
> = {
  pt: { lang: "pt-BR", ogLocale: "pt_BR", seo: pt.seo, jobTitle: pt.footer.henridev.title },
  en: { lang: "en", ogLocale: "en_US", seo: en.seo, jobTitle: en.footer.henridev.title },
  es: { lang: "es", ogLocale: "es_ES", seo: es.seo, jobTitle: es.footer.henridev.title },
};

interface LocaleParams {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();

  const { seo, ogLocale } = content[locale];
  const url = `${siteUrl}/${locale}`;

  return {
    metadataBase: new URL(siteUrl),
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url, languages: languageAlternates },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
        { url: "/images/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: "/images/icons/icon-192.png",
    },
    openGraph: {
      type: "website",
      url,
      siteName: "HennriDev",
      title: seo.title,
      description: seo.description,
      locale: ogLocale,
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => content[l].ogLocale),
      images: [
        { url: "/images/og.png", width: 1200, height: 630, alt: seo.title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: ["/images/og.png"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleParams & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();

  const { lang, seo, jobTitle } = content[locale];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Henrique Florencio",
        alternateName: "HennriDev",
        url: siteUrl,
        jobTitle,
        description: seo.description,
        telephone: "+55 21 99086-8835",
        sameAs: [
          "https://www.linkedin.com/in/henriqueflorenciodev/",
          "https://github.com/henrique307",
          "https://www.99freelas.com.br/user/henriqueflorencio",
          "https://www.upwork.com/freelancers/~01e80cd531d09b6b79",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "HennriDev",
        url: siteUrl,
        inLanguage: ["pt-BR", "en", "es"],
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  };

  return (
    <html
      lang={lang}
      className={`${archivo.variable} ${jetbrains.variable} ${playfair.variable}`}
      data-theme="forest"
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body>
        <Providers locale={locale}>{children}</Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
