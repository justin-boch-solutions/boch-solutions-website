import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/hero";
import { Section } from "@/components/sections/section";
import { ServiceGrid } from "@/components/sections/service-grid";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { CtaSection } from "@/components/sections/cta-section";
import { BreadcrumbJsonLd, FaqJsonLd, ServiceJsonLd } from "@/components/seo/json-ld";
import { company } from "@/lib/constants";
import { services } from "@/lib/services";
import { getLocationBySlug, locations } from "@/lib/locations";
import { referenzen } from "@/lib/referenzen";
import { ReferenzScreens } from "@/components/sections/referenz-showcase";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const huesmann = referenzen.find((r) => r.slug === "huesmann")!;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return locations.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};

  return {
    title: { absolute: `IT und Webdesign für Handwerksbetriebe in ${location.name}` },
    description: `Microsoft 365, SEO/GEO, Google-Unternehmensprofil und Webdesign für Handwerksbetriebe in ${location.name} – betreut von Justin Boch - Solutions aus Münster.`,
    alternates: { canonical: `/standorte/${location.slug}` },
    ...(location.kernort ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function LocationPage({ params }: PageProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) notFound();

  const url = `${company.url}/standorte/${location.slug}`;

  // Am eigenen Standort ergibt "liegt rund 0 km entfernt" keinen Sinn.
  const lage = location.isHeadquarters
    ? `${location.name} ist unser eigener Standort – kurze Wege, Vor-Ort-Termine ohne Anfahrtsaufwand.`
    : `${location.name} liegt rund ${location.distanceKm} km ${location.direction} von unserem Standort Münster entfernt.`;

  const faq = [
    {
      question: `Betreuen Sie Handwerksbetriebe auch in ${location.name}?`,
      answer: location.isHeadquarters
        ? `Ja – ${location.name} ist unser Sitz. Vor-Ort-Termine sind hier jederzeit möglich, ebenso eine vollständig remote umgesetzte IT-Modernisierung.`
        : `Ja. ${lage} Vor-Ort-Termine sind dort ebenso möglich wie eine vollständig remote umgesetzte IT-Modernisierung.`,
    },
    {
      question: "Ist mein Betrieb zu klein für Microsoft 365 und professionelle IT?",
      answer:
        "Nein. Microsoft-365-Lizenzen und die begleitenden Leistungen skalieren nach Nutzerzahl. Auch Betriebe mit 2–3 Mitarbeitenden profitieren von einer zentralen, sicheren E-Mail- und Dateiverwaltung, ohne einen eigenen Server zu benötigen.",
    },
    {
      question: `Wie werde ich in ${location.name} bei Google besser gefunden?`,
      answer: `Über ein vollständig gepflegtes Google-Unternehmensprofil, lokale SEO-Signale mit klarem Bezug zu ${location.name} und der Region sowie eine technisch saubere Webseite – alles Teil unserer SEO- & GEO-Optimierung.`,
    },
  ];

  return (
    <>
      <ServiceJsonLd
        name="IT-Modernisierung für Handwerksbetriebe"
        description={`Microsoft 365, SEO/GEO, Google-Unternehmensprofil und Webdesign für Handwerksbetriebe in ${location.name}.`}
        url={url}
        areaServed={location.name}
        areaServedType="City"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: company.url },
          { name: "Standorte", url: `${company.url}/standorte` },
          { name: location.name, url },
        ]}
      />
      <FaqJsonLd faq={faq} />

      <Hero
        eyebrow="Standort"
        title={`IT-Modernisierung für Handwerksbetriebe in ${location.name}`}
        subtitle={`${lage} Wir modernisieren die IT von Handwerksbetrieben ${location.isHeadquarters ? "hier" : "dort"} auf Basis von Microsoft 365 – vor Ort oder remote – und bauen Webseiten, die Anfragen und Mitarbeitende bringen.`}
        breadcrumb={[
          { name: "Startseite", href: "/" },
          { name: "Standorte", href: "/standorte" },
          { name: location.name },
        ]}
        size="compact"
      />

      <Section
        eyebrow={location.name}
        title={`Handwerk in ${location.name}`}
        subtitle={`${location.blurb} Besonders stark vertreten: ${location.schwerpunkt}.`}
      />

      <Section
        eyebrow="Leistungen"
        title={`Unsere Leistungen für Betriebe in ${location.name}`}
        subtitle={`Von der Microsoft-365-Grundlage über die laufende EDV-Betreuung bis zur individuellen Software – für Betriebe in ${location.name} aus einer Hand.`}
        className="border-t border-border bg-surface/30"
      >
        <ServiceGrid services={services} />
      </Section>

      {location.kernort ? (
        <Section
          eyebrow="Referenz in der Region"
          title={
            location.slug === "altenberge"
              ? `Ein Projekt direkt aus ${location.name}`
              : `Ein Projekt, das in ${location.name} gefunden wird`
          }
          className="border-t border-border"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <ReferenzScreens referenz={huesmann} />
            <div>
              <p className="text-base leading-relaxed text-muted">
                {location.slug === "altenberge"
                  ? `Für den SHK-Fachbetrieb ${huesmann.kunde} mit Sitz in Altenberge haben wir die komplette Website gebaut – mit eigenen Seiten für Altenberge und zehn weitere Orte im Einzugsgebiet.`
                  : `Für den SHK-Fachbetrieb ${huesmann.kunde} aus Altenberge haben wir die komplette Website gebaut. ${location.name} hat dort eine eigene Seite, kombiniert mit allen Leistungen des Betriebs – damit Kunden aus ${location.name} ihn bei der Suche nach Heizung, Sanitär oder Wärmepumpe finden.`}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`${huesmann.url}/region/${location.slug}`}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent to-accent-secondary px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                >
                  Seite für {location.name} ansehen <ArrowUpRight className="size-4" />
                </a>
                <Link
                  href={`/referenzen#${huesmann.slug}`}
                  className="inline-flex items-center rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium text-foreground hover:border-accent-secondary/60"
                >
                  Zum ganzen Projekt
                </Link>
              </div>
            </div>
          </div>
        </Section>
      ) : null}

      <Section eyebrow="FAQ" title={`Fragen zu ${location.name}`}>
        <div className="mx-auto max-w-3xl">
          <FaqAccordion items={faq} />
        </div>
      </Section>

      <CtaSection
        title={`Bereit für den nächsten Schritt in ${location.name}?`}
        subtitle="Im kostenlosen Strategie-Call besprechen wir, wo die größten Hebel für Ihren Betrieb liegen."
      />
    </>
  );
}
