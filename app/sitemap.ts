import type { MetadataRoute } from "next";
import { company } from "@/lib/constants";
import { services } from "@/lib/services";
import { articles } from "@/lib/articles";
import { kernorte } from "@/lib/locations";
import { trades } from "@/lib/trades";
import { studie } from "@/lib/studie";

const staticRoutes = [
  "",
  "/leistungen",
  "/agentur",
  "/ablauf",
  "/pakete",
  "/faq",
  "/kontakt",
  "/magazin",
  "/news",
  "/presse",
  "/email-check",
  "/it-check",
  "/website-check",
  "/sicherheits-check",
  "/standorte",
  "/handwerk",
  "/referenzen",
];

/**
 * lastModified nur dort, wo es ein echtes Datum gibt (Artikel, Studie).
 * Vorher stand bei allen übrigen Seiten `new Date()` – jeder Deploy meldete
 * damit ~45 Seiten als "gerade geändert", obwohl sich nichts getan hatte.
 * Google gleicht lastmod mit dem tatsächlichen Inhalt ab und ignoriert es für
 * die ganze Sitemap, sobald es sich als unzuverlässig erweist – dann fehlt
 * genau das Signal, das neue Artikel schneller in den Index bringt.
 * Ohne lastmod crawlt Google nach eigenem Rhythmus; das ist ehrlicher.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    // Die Startseite hat "/" als kanonische URL (alternates.canonical: "/" in
    // app/page.tsx, aufgelöst gegen metadataBase) – ohne den Schrägstrich hier
    // sieht Google zwei verschiedene Strings und meldet "keine verweisende
    // Sitemap gefunden", obwohl die Seite längst gelistet ist.
    url: route === "" ? `${company.url}/` : `${company.url}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${company.url}/leistungen/${service.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${company.url}/magazin/${article.slug}`,
    lastModified: new Date(article.updatedAt ?? article.publishedAt),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const locationEntries: MetadataRoute.Sitemap = kernorte.map((location) => ({
    url: `${company.url}/standorte/${location.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const tradeEntries: MetadataRoute.Sitemap = trades.map((trade) => ({
    url: `${company.url}/handwerk/${trade.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  /** Eigene Primärdaten und damit das Ziel externer Verlinkungen – höher als Leistungsseiten. */
  const studieEntry: MetadataRoute.Sitemap = [
    {
      url: `${company.url}/studie/${studie.slug}`,
      lastModified: new Date(studie.veroeffentlicht),
      changeFrequency: "yearly",
      priority: 0.9,
    },
  ];

  return [
    ...staticEntries,
    ...serviceEntries,
    ...articleEntries,
    ...locationEntries,
    ...tradeEntries,
    ...studieEntry,
  ];
}
