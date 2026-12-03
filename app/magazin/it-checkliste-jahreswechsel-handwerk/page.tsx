import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/sections/article-layout";
import { getArticleBySlug } from "@/lib/articles";

const article = getArticleBySlug("it-checkliste-jahreswechsel-handwerk")!;

export const metadata: Metadata = {
  title: { absolute: article.seoTitle },
  description: article.metaDescription,
  alternates: { canonical: `/magazin/${article.slug}` },
};

export default function ArticlePage() {
  return (
    <ArticleLayout article={article}>
      <p>
        <strong>Kurz gesagt:</strong> Die Tage zwischen Weihnachten und Neujahr sind für die meisten Betriebe die
        einzige ruhige Zeit im Jahr. Wer sie für zehn kurze IT-Aufgaben nutzt, startet sicherer ins neue Jahr, spart
        Lizenzkosten und ist auf die E-Rechnungspflicht ab 2027 vorbereitet.
      </p>

      <h2>1. Die Datensicherung zurückspielen – nicht nur nachsehen</h2>
      <p>
        Dass eine Sicherung läuft, sagt wenig. Erst wenn Sie eine Datei, einen Ordner oder ein Postfach daraus
        tatsächlich wiederherstellen, wissen Sie, ob sie im Ernstfall hilft. Nehmen Sie sich eine Datei vom Sommer vor
        und holen Sie sie zurück. Klappt das nicht oder dauert es Stunden, haben Sie das wichtigste Ergebnis dieser
        Liste schon gefunden.
      </p>
      <p>
        Wichtig: Auch bei Microsoft 365 ist eine eigene Sicherung sinnvoll. Microsoft sorgt dafür, dass der Dienst
        läuft, aber nicht dafür, dass ein versehentlich gelöschter Ordner nach Monaten noch zurückzuholen ist.
      </p>

      <h2>2. Konten ehemaliger Mitarbeiter schließen</h2>
      <p>
        Gehen Sie die Benutzerliste in Microsoft 365, in der Handwerkersoftware und beim Großhändler-Portal durch. Wer
        nicht mehr im Betrieb ist, wird gesperrt; Postfach und Dateien übergeben Sie an einen Kollegen. Offene
        Altkonten sind ein beliebtes Einfallstor, weil niemand merkt, wenn sich dort jemand anmeldet.
      </p>

      <h2>3. Lizenzen zählen</h2>
      <p>
        Im selben Durchgang zählen Sie die Lizenzen. Jede Microsoft-365-Lizenz, die einem gesperrten Konto zugewiesen
        ist, kostet weiter jeden Monat. Prüfen Sie außerdem, ob alle Mitarbeiter den richtigen Tarif haben –
        Monteure, die nur Mail und Teams auf dem Handy brauchen, kommen oft mit einem günstigeren Tarif aus als das
        Büro. Mehr dazu auf unserer Seite zur{" "}
        <Link href="/leistungen/microsoft-lizenzierung" className="underline hover:text-foreground">
          Microsoft-Lizenzierung
        </Link>
        .
      </p>

      <h2>4. Mehrstufige Anmeldung für alle</h2>
      <p>
        Die mehrstufige Anmeldung (MFA) – Passwort plus Bestätigung in einer App – verhindert die meisten
        Kontoübernahmen. Prüfen Sie, ob sie wirklich für jedes Konto aktiv ist, auch für das gemeinsame Büro-Postfach
        und das Admin-Konto. Gerade diese beiden werden bei der Einführung gern ausgenommen.
      </p>

      <h2>5. Alte Windows-Rechner aussortieren</h2>
      <p>
        Windows 10 erhält seit Oktober 2025 nur noch über das kostenpflichtige Programm für erweiterte
        Sicherheitsupdates Aktualisierungen. Ein Rechner, der weder dort angemeldet ist noch auf Windows 11 umgestellt
        werden kann, sollte nicht mehr am Firmennetz hängen – erst recht nicht der Büro-PC, auf dem Buchhaltung und
        Bankzugang laufen. Machen Sie eine Liste aller Geräte samt Windows-Version; dann wissen Sie, was im neuen Jahr
        zu ersetzen ist.
      </p>

      <h2>6. Domain und Website prüfen</h2>
      <p>
        Bei wem ist Ihre Domain registriert, auf wessen Namen, und wann verlängert sie sich? Läuft sie über einen
        früheren Mitarbeiter oder eine Agentur, die es nicht mehr gibt, ist das ein echtes Risiko – ohne Domain keine
        E-Mail. Und Vorsicht vor Briefen, die wie eine Domain-Rechnung aussehen; wie die Masche funktioniert, steht in{" "}
        <Link href="/magazin/domain-rechnung-betrug-erkennen" className="underline hover:text-foreground">
          diesem Artikel
        </Link>
        . Bei der Website lohnt ein Blick ins Impressum und auf die Öffnungszeiten zwischen den Jahren.
      </p>

      <h2>7. E-Mail-Absicherung kontrollieren</h2>
      <p>
        Prüfen Sie mit unserem{" "}
        <Link href="/email-check" className="underline hover:text-foreground">
          kostenlosen E-Mail-Check
        </Link>
        , ob SPF, DKIM und DMARC für Ihre Domain gesetzt sind. Steht DMARC noch auf „beobachten“, ist der Jahreswechsel
        ein guter Zeitpunkt, die Umstellung anzugehen. Die einzelnen Schritte beschreibt unsere{" "}
        <Link href="/magazin/dmarc-einrichten-anleitung" className="underline hover:text-foreground">
          DMARC-Anleitung
        </Link>
        .
      </p>

      <h2>8. Die E-Rechnung für 2027 vorbereiten</h2>
      <p>
        Ab dem 1. Januar 2027 müssen Unternehmen mit mehr als 800.000 Euro Vorjahresumsatz Rechnungen an andere
        Unternehmen als E-Rechnung ausstellen, ab 2028 alle. Fragen Sie jetzt beim Anbieter Ihrer Handwerkersoftware
        nach, ob XRechnung oder ZUGFeRD schon funktioniert, und schicken Sie testweise eine Rechnung an einen
        Geschäftskunden. Was genau gilt, erklärt unser Artikel zur{" "}
        <Link href="/magazin/e-rechnungspflicht-handwerksbetriebe" className="underline hover:text-foreground">
          E-Rechnungspflicht
        </Link>
        .
      </p>

      <h2>9. Alte Unterlagen nach Frist löschen</h2>
      <p>
        Seit 2025 gilt für Buchungsbelege wie Rechnungen eine Aufbewahrungsfrist von acht statt zehn Jahren. Was
        darüber hinaus liegt, darf in der Regel weg – das schafft Platz auf dem Server und verringert, was bei einem
        Datenleck abfließen kann. Klären Sie die Einzelheiten mit Ihrem Steuerbüro, bevor Sie löschen.
      </p>

      <h2>10. Einen Notfallzettel schreiben</h2>
      <p>
        Eine Seite, ausgedruckt und im Büro abgelegt: Wer ist Ansprechpartner bei IT-Problemen, wo liegen die
        Zugangsdaten zum Admin-Konto, wer verwaltet die Domain, welche Telefonnummer hat der Internetanbieter. Wenn an
        einem Montagmorgen nichts mehr geht, ist dieser Zettel mehr wert als jedes Werkzeug.
      </p>

      <h2>Und wenn die Zeit nicht reicht?</h2>
      <p>
        Die Liste ist so gebaut, dass die meisten Punkte in unter einer Stunde erledigt sind. Wer lieber abgibt: Im
        Rahmen unserer{" "}
        <Link href="/leistungen/it-support-wartung" className="underline hover:text-foreground">
          IT-Betreuung
        </Link>{" "}
        gehen wir diese Punkte regelmäßig für Sie durch. Einen Überblick über den Weg zu einer modernen IT gibt unser{" "}
        <Link href="/magazin/handwerksbetrieb-modernisieren" className="underline hover:text-foreground">
          Fahrplan für Handwerksbetriebe
        </Link>
        .
      </p>
    </ArticleLayout>
  );
}
