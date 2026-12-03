import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/sections/article-layout";
import { getArticleBySlug } from "@/lib/articles";
import { formatEuro, pricing } from "@/lib/constants";
import { handwerkBefunde, prozent, studie } from "@/lib/studie";

const nieScharf = handwerkBefunde.find((b) => b.istKernbefund)!;

const article = getArticleBySlug("dmarc-einrichten-anleitung")!;

export const metadata: Metadata = {
  title: { absolute: article.seoTitle },
  description: article.metaDescription,
  alternates: { canonical: `/magazin/${article.slug}` },
};

export default function ArticlePage() {
  return (
    <ArticleLayout article={article}>
      <p>
        <strong>Kurz gesagt:</strong> Damit niemand E-Mails im Namen Ihres Betriebs verschicken kann, braucht Ihre
        Domain drei DNS-Einträge: SPF, DKIM und DMARC. Die Reihenfolge ist entscheidend, und DMARC muss am Ende auf{" "}
        <code>quarantine</code> oder <code>reject</code> stehen. Ein DMARC-Eintrag mit <code>p=none</code> schützt
        nicht.
      </p>

      <h2>Warum das Thema gerade jetzt drängt</h2>
      <p>
        In unserer{" "}
        <Link href={`/studie/${studie.slug}`} className="underline hover:text-foreground">
          Untersuchung von 15.452 Firmen-Domains in NRW
        </Link>{" "}
        hatten {prozent(studie.kritischGesamtProzent)} eine kritische Lücke: Ein Fremder kann dort eine Mail mit der
        Firmenadresse als Absender verschicken, ohne dass der Empfänger sie zuverlässig abweist. Vollständig
        abgesichert waren nur {prozent(studie.vollstaendigAbgesichertProzent)}.
      </p>
      <p>
        Gleichzeitig verschärfen die großen Postfachanbieter ihre Regeln. Google und Yahoo verlangen seit 2024 von
        Absendern größerer Mengen einen DMARC-Eintrag, Microsoft zieht für Outlook.com seit 2025 nach. Für einen
        Handwerksbetrieb mit ein paar Dutzend Mails am Tag gelten diese Schwellen zwar nicht, die Richtung ist aber
        klar: Mails ohne saubere Absenderprüfung landen immer öfter im Spam.
      </p>

      <h2>Schritt 1: Alle Absender auflisten</h2>
      <p>
        Bevor Sie einen Eintrag setzen, schreiben Sie auf, wer alles Mails mit Ihrer Domain verschickt. Das ist fast
        immer mehr, als man denkt:
      </p>
      <ul>
        <li>das eigentliche Postfach, zum Beispiel Microsoft 365 oder das Mailpaket beim Hoster,</li>
        <li>die Handwerkersoftware, die Angebote und Rechnungen direkt versendet,</li>
        <li>das Kontaktformular der Website,</li>
        <li>Newsletter-Tools, Online-Terminbuchung, Buchhaltungsprogramme,</li>
        <li>der Scanner oder Kopierer im Büro, der „Scan an E-Mail“ kann.</li>
      </ul>
      <p>
        Jeder Dienst, der hier fehlt, landet später im Spam oder wird abgewiesen, sobald DMARC scharf geschaltet ist.
      </p>

      <h2>Schritt 2: SPF – wer darf in Ihrem Namen senden?</h2>
      <p>
        SPF ist ein TXT-Eintrag direkt auf Ihrer Domain. Er listet die Server, die Mails mit Ihrer Absenderadresse
        verschicken dürfen. Für einen Betrieb, der nur Microsoft 365 nutzt, sieht er so aus:
      </p>
      <pre>
        <code>v=spf1 include:spf.protection.outlook.com -all</code>
      </pre>
      <p>
        Weitere Dienste kommen als zusätzliches <code>include:</code> dazu – die genaue Angabe steht in der Hilfe des
        jeweiligen Anbieters. Zwei Fehler sehen wir dabei regelmäßig:
      </p>
      <ul>
        <li>
          <strong>Zwei SPF-Einträge.</strong> Pro Domain darf es nur einen geben. Bei zwei Einträgen ist SPF ungültig,
          als gäbe es gar keinen.
        </li>
        <li>
          <strong>Zu viele Verweise.</strong> SPF erlaubt höchstens zehn DNS-Abfragen. Wer jahrelang Dienste ergänzt
          und nie aufräumt, überschreitet die Grenze, und der Eintrag schlägt fehl.
        </li>
      </ul>

      <h2>Schritt 3: DKIM – die digitale Unterschrift</h2>
      <p>
        DKIM signiert jede ausgehende Mail. Der Empfänger prüft die Signatur mit einem öffentlichen Schlüssel aus Ihrem
        DNS und weiß dann, dass die Mail wirklich von Ihnen kommt und unterwegs nicht verändert wurde.
      </p>
      <p>
        In Microsoft 365 ist DKIM enthalten, aber für die eigene Domain meist nicht eingeschaltet. Im Microsoft
        Defender-Portal unter „E-Mail-Authentifizierung“ zeigt Microsoft für Ihre Domain zwei CNAME-Einträge an (
        <code>selector1._domainkey</code> und <code>selector2._domainkey</code>). Diese tragen Sie bei Ihrem
        Domain-Anbieter ein, warten, bis sie abrufbar sind, und schalten dann die Signierung ein.
      </p>
      <p>
        Ein Zustand, den wir in der Praxis oft finden: Die CNAME-Einträge sind gesetzt, die Signierung im Portal aber
        nie aktiviert worden. Von außen sieht das fertig aus, signiert wird trotzdem nichts.
      </p>

      <h2>Schritt 4: DMARC im Beobachtungsmodus starten</h2>
      <p>
        DMARC verbindet SPF und DKIM und legt fest, was mit Mails passieren soll, die beide Prüfungen nicht bestehen.
        Der Eintrag ist ein TXT-Eintrag unter <code>_dmarc.ihre-domain.de</code>. Zum Start:
      </p>
      <pre>
        <code>v=DMARC1; p=none; rua=mailto:dmarc@ihre-domain.de</code>
      </pre>
      <p>
        <code>p=none</code> blockiert noch nichts. Über die Adresse hinter <code>rua</code> schicken Ihnen die großen
        Mailanbieter aber täglich Berichte: welche Server Mails mit Ihrer Domain verschickt haben und ob SPF und DKIM
        gepasst haben. Die Berichte sind XML-Dateien und ohne Auswertungswerkzeug kaum lesbar – eine eigene Adresse
        oder ein Auswertungsdienst ist sinnvoll, damit das Hauptpostfach nicht vollläuft.
      </p>

      <h2>Schritt 5: Berichte lesen und Lücken schließen</h2>
      <p>
        Nach zwei bis vier Wochen sehen Sie, welche Absender noch durchfallen. Typisch: Die Handwerkersoftware
        verschickt Rechnungen über einen eigenen Server, der im SPF fehlt, oder das Kontaktformular sendet mit Ihrer
        Adresse als Absender. Jeden dieser Dienste nehmen Sie in SPF auf oder richten dort DKIM ein. Unbekannte
        Absender aus dem Ausland sind dagegen genau die Fälschungsversuche, die DMARC künftig blocken soll.
      </p>

      <h2>Schritt 6: Scharf stellen</h2>
      <p>
        Erst wenn alle legitimen Absender sauber durchkommen, verschärfen Sie die Regel – zuerst auf Quarantäne, also
        Zustellung in den Spam-Ordner, nach einigen Wochen ohne Auffälligkeiten auf Abweisung:
      </p>
      <pre>
        <code>v=DMARC1; p=quarantine; rua=mailto:dmarc@ihre-domain.de</code>
      </pre>
      <pre>
        <code>v=DMARC1; p=reject; rua=mailto:dmarc@ihre-domain.de</code>
      </pre>
      <p>
        Genau dieser letzte Schritt fehlt in sehr vielen Betrieben. In unserer Studie hatten {prozent(nieScharf.prozent)} der
        geprüften Handwerksbetriebe DMARC zwar eingerichtet, aber nie über <code>p=none</code> hinaus verschärft. Gefälschte
        Mails werden dort erkannt – und trotzdem zugestellt.
      </p>

      <h2>Eine Sonderregel für Domains ohne E-Mail</h2>
      <p>
        Viele Betriebe besitzen zusätzliche Domains, etwa die alte Firmenadresse oder eine Schreibvariante, über die
        nie Mails verschickt werden. Auch diese lassen sich als Absender missbrauchen. Für sie gilt die kurze Variante:
      </p>
      <pre>
        <code>v=spf1 -all</code>
      </pre>
      <p>
        als SPF-Eintrag und <code>v=DMARC1; p=reject</code> als DMARC-Eintrag. Damit erklären Sie: Von dieser Domain
        kommt nie eine echte Mail.
      </p>

      <h2>Selbst prüfen oder machen lassen</h2>
      <p>
        Mit unserem{" "}
        <Link href="/email-check" className="underline hover:text-foreground">
          kostenlosen E-Mail-Sicherheits-Check
        </Link>{" "}
        sehen Sie in Sekunden, ob SPF, DKIM und DMARC bei Ihrer Domain gesetzt sind und auf welcher Stufe DMARC steht.
        Geprüft werden nur öffentliche DNS-Einträge.
      </p>
      <p>
        Wer die Einrichtung samt Beobachtungsphase abgeben möchte: Unser{" "}
        <Link href="/leistungen/email-optimierung" className="underline hover:text-foreground">
          E-Mail-Schutz
        </Link>{" "}
        kostet einmalig {formatEuro(pricing.emailProtection)} zum Festpreis – inklusive Auswertung der Berichte und
        Umstellung bis zur strengsten Stufe.
      </p>
    </ArticleLayout>
  );
}
