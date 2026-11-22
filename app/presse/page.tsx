import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, FileText, Image as ImageIcon, Mail, Phone, Quote } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { Section } from "@/components/sections/section";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { company } from "@/lib/constants";
import { bezirke, branchen, handwerkBefunde, organisationen, prozent, studie, zahl } from "@/lib/studie";

export const metadata: Metadata = {
  title: "Presse",
  description:
    "Pressebereich von Justin Boch - Solutions: Pressemitteilung zur Studie E-Mail-Sicherheit NRW 2026, Kernzahlen zum Zitieren, Downloads als PDF und Word, Logo und Pressekontakt.",
  alternates: { canonical: "/presse" },
};

/** Versanddatum der Pressemitteilung – steht so auch im PDF und im Word-Dokument. */
const PM_DATUM = "22. Oktober 2026";

const handwerk = branchen.find((b) => b.istKernzielgruppe)!;
const muenster = bezirke.find((b) => b.istEigenerBezirk)!;
const nieScharf = handwerkBefunde.find((b) => b.istKernbefund)!;

const kernzahlen = [
  { wert: zahl(studie.domainsGesamt), text: "Unternehmen und Einrichtungen in NRW geprüft" },
  { wert: prozent(studie.kritischGesamtProzent), text: "haben eine kritische Lücke – E-Mails im Firmennamen lassen sich fälschen" },
  { wert: prozent(studie.vollstaendigAbgesichertProzent), text: "sind vollständig abgesichert" },
  { wert: prozent(handwerk.kritischProzent), text: `der ${zahl(handwerk.geprueft)} Handwerksbetriebe mit kritischer Lücke` },
  { wert: prozent(nieScharf.prozent), text: "der Handwerksbetriebe haben den Schutz eingerichtet, aber nie scharf gestellt" },
  { wert: prozent(muenster.kritischProzent), text: "im Regierungsbezirk Münster – letzter Platz der fünf Bezirke" },
];

const zitate = [
  "Die meisten Betriebe haben in den letzten Jahren viel für ihre IT getan – neue Rechner, Cloud, digitale Zeiterfassung. Die E-Mail ist dabei so geblieben, wie sie vor zehn Jahren eingerichtet wurde.",
  "Am schlechtesten stehen die Betriebe da, die angefangen und nicht beendet haben. Der Schutz ist eingerichtet, er läuft auf Beobachten, und niemand hat ihn je scharf gestellt. Die halten sich für geschützt und sind es nicht.",
];

const downloads = [
  {
    icon: FileText,
    titel: "Pressemitteilung als PDF",
    hinweis: "Druckfertig, A4",
    href: "/downloads/pressemitteilung-email-sicherheit-nrw-2026.pdf",
  },
  {
    icon: FileText,
    titel: "Pressemitteilung als Word",
    hinweis: "Zum Übernehmen und Kürzen",
    href: "/downloads/pressemitteilung-email-sicherheit-nrw-2026.docx",
  },
  {
    icon: ImageIcon,
    titel: "Logo (SVG)",
    hinweis: "Vektor, für dunklen Hintergrund",
    href: "/images/logo.svg",
  },
  {
    icon: ImageIcon,
    titel: "Logo (SVG, hell)",
    hinweis: "Vektor, für hellen Hintergrund",
    href: "/images/logo-on-light.svg",
  },
];

export default function PressePage() {
  const studieUrl = `/studie/${studie.slug}`;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Startseite", url: company.url },
          { name: "Presse", url: `${company.url}/presse` },
        ]}
      />
      <Hero
        eyebrow="Presse"
        title="Pressebereich"
        subtitle="Pressemitteilungen, Zahlen zum Zitieren, Downloads und ein direkter Ansprechpartner – alles, was Sie für einen Beitrag brauchen."
        breadcrumb={[{ name: "Startseite", href: "/" }, { name: "Presse" }]}
        size="compact"
      />

      <Section eyebrow={`Pressemitteilung · ${PM_DATUM}`} title="Jede zweite Firmen-E-Mail in NRW lässt sich fälschen, ohne dass es auffällt">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-4 text-base leading-relaxed text-muted">
            <p className="font-semibold text-foreground">
              Eine Untersuchung von {zahl(studie.domainsGesamt)} Unternehmen in Nordrhein-Westfalen zeigt: Bei{" "}
              {Math.round(studie.kritischGesamtProzent)} Prozent kann ein Fremder eine E-Mail im Namen des
              Unternehmens verschicken, ohne dass der empfangende Mailserver sie zuverlässig abweisen würde. Das
              Handwerk liegt dabei im Mittelfeld – schlechter stehen Arztpraxen und Schulen da.
            </p>
            <p>
              Geprüft wurden die öffentlich abrufbaren E-Mail-Einstellungen von Unternehmen und Einrichtungen aus{" "}
              {studie.branchenAnzahl} Branchen, erhoben am 14. und 15. Oktober 2026. Auffälligster Befund:{" "}
              {zahl(nieScharf.anzahl)} Handwerksbetriebe ({prozent(nieScharf.prozent)}) haben eine Abwehrregel
              hinterlegt, sie aber auf „nur beobachten“ belassen – gefälschte Nachrichten werden erkannt und trotzdem
              zugestellt.
            </p>
            <p>
              Auch die Organisationen des Handwerks sind betroffen: Von {organisationen.geprueft} geprüften
              Handwerkskammern, Kreishandwerkerschaften und Innungen haben {organisationen.kritisch} eine kritische
              Lücke. Vollständig abgesichert sind {organisationen.vollstaendigNamen.join(" und ")}.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={studieUrl}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent to-accent-secondary px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
              >
                Alle Zahlen und Methodik <ArrowRight className="size-4" />
              </Link>
              <a
                href="/downloads/pressemitteilung-email-sicherheit-nrw-2026.pdf"
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium text-foreground hover:border-accent-secondary/60"
              >
                <Download className="size-4" /> Volltext als PDF
              </a>
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-border bg-surface p-6">
            <h3 className="font-display text-lg font-bold text-foreground">Pressekontakt</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {company.owner}
              <br />
              Inhaber, {company.name}, Münster
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <a href={company.phoneHref} className="flex items-center gap-2 text-foreground hover:text-accent-secondary">
                <Phone className="size-4 text-accent-secondary" />
                {company.phone}
              </a>
              <a href={company.emailHref} className="flex items-center gap-2 text-foreground hover:text-accent-secondary">
                <Mail className="size-4 text-accent-secondary" />
                {company.email}
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              Interviews und Hintergrundgespräche kurzfristig möglich. Die Ergebnisse je Unternehmen stellen wir
              Redaktionen auf Anfrage in anonymisierter Form zur Prüfung zur Verfügung.
            </p>
          </aside>
        </div>
      </Section>

      <Section eyebrow="Zum Zitieren" title="Die Kernzahlen" className="border-t border-border bg-surface/30">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {kernzahlen.map((k) => (
            <div key={k.text} className="rounded-xl border border-border bg-surface p-5">
              <p className="font-display text-3xl font-bold text-foreground">{k.wert}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{k.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          Quelle: {company.name}, „{studie.titel}“, Münster, Oktober 2026. Datenbasis: {studie.datenquelle}. Die
          Zahlen dürfen mit Quellenangabe frei verwendet werden.
        </p>
      </Section>

      <Section eyebrow="O-Töne" title="Zitate von Justin Boch" className="border-t border-border">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {zitate.map((z) => (
            <figure key={z} className="rounded-2xl border border-border bg-surface p-6">
              <Quote className="size-6 text-accent-secondary" />
              <blockquote className="mt-3 text-base leading-relaxed text-foreground">„{z}“</blockquote>
              <figcaption className="mt-4 text-sm text-muted">
                {company.owner}, Inhaber von {company.name}, Münster
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section eyebrow="Downloads" title="Material für Ihren Beitrag" className="border-t border-border bg-surface/30">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {downloads.map((d) => (
            <a
              key={d.href}
              href={d.href}
              download
              className="group flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent-secondary/50"
            >
              <d.icon className="size-6 text-accent-secondary" />
              <span className="mt-3 font-display text-base font-semibold text-foreground">{d.titel}</span>
              <span className="mt-1 text-xs text-muted">{d.hinweis}</span>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent-secondary group-hover:underline">
                <Download className="size-4" /> Herunterladen
              </span>
            </a>
          ))}
        </div>
      </Section>

      <Section eyebrow="Unternehmen" title={`Über ${company.name}`} className="border-t border-border">
        <p className="max-w-3xl text-base leading-relaxed text-muted">
          {company.name} ist ein IT-Dienstleister aus Münster mit Schwerpunkt auf Handwerksbetrieben in Münster und
          im Münsterland. Das Leistungsspektrum umfasst Einrichtung und Betreuung von Microsoft 365, die Absicherung
          von Firmen-E-Mail sowie Konzeption und Entwicklung von Unternehmenswebseiten. Inhaber {company.owner} ist
          gelernter Anlagenmechaniker SHK. Das Unternehmen besteht seit 2025.
        </p>
        <p className="mt-4 text-sm text-muted">
          Mehr über uns auf der Seite{" "}
          <Link href="/agentur" className="underline hover:text-foreground">
            Agentur
          </Link>
          , echte Projekte unter{" "}
          <Link href="/referenzen" className="underline hover:text-foreground">
            Referenzen
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
