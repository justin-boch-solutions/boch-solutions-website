import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/sections/article-layout";
import { getArticleBySlug } from "@/lib/articles";

const article = getArticleBySlug("teams-telefonie-handwerk")!;

export const metadata: Metadata = {
  title: { absolute: article.seoTitle },
  description: article.metaDescription,
  alternates: { canonical: `/magazin/${article.slug}` },
};

export default function ArticlePage() {
  return (
    <ArticleLayout article={article}>
      <p>
        <strong>Kurz gesagt:</strong> Mit Microsoft Teams als Telefonanlage klingelt die Büronummer auf PC, Smartphone
        und Tischtelefon gleichzeitig. Die Anlage im Keller fällt weg, die Nummer bleibt. Sinnvoll ist das vor allem für
        Betriebe, die ohnehin Microsoft 365 nutzen und deren Leute viel unterwegs sind.
      </p>

      <h2>Das Problem, das jeder Betrieb kennt</h2>
      <p>
        Das Büro ist ab mittags nicht mehr besetzt, der Chef ist auf der Baustelle, und der Kunde mit dem Rohrbruch
        landet auf dem Anrufbeantworter – oder ruft gleich beim nächsten Betrieb an. Oft steht dazu noch eine
        Telefonanlage im Keller, die vor fünfzehn Jahren eingerichtet wurde und die heute niemand mehr umstellen
        kann.
      </p>

      <h2>Wie Teams-Telefonie funktioniert</h2>
      <p>
        Teams ist in den meisten Microsoft-365-Tarifen enthalten und wird in vielen Betrieben schon für Chats und
        Besprechungen genutzt. Mit der Zusatzlizenz Teams Phone und einem Anschluss ans Telefonnetz wird daraus eine
        vollwertige Telefonanlage:
      </p>
      <ul>
        <li>Jeder Mitarbeiter bekommt eine Durchwahl, die in der Teams-App auf PC und Handy klingelt.</li>
        <li>
          Die Zentrale läuft über eine <strong>automatische Telefonzentrale</strong> („Für Notdienst drücken Sie die
          1“) und <strong>Anrufwarteschleifen</strong>, die Anrufe an eine Gruppe verteilen statt an eine Person.
        </li>
        <li>
          Außerhalb der Geschäftszeiten greifen eigene Regeln, etwa eine Weiterleitung an das Notdienst-Handy.
        </li>
        <li>Verpasste Anrufe und Sprachnachrichten erscheinen in Teams und per E-Mail, auf Wunsch als Text.</li>
      </ul>
      <p>
        Für den Monteur heißt das: Er ruft den Kunden aus der Teams-App an, und beim Kunden erscheint die
        Festnetznummer des Betriebs, nicht die private Handynummer.
      </p>

      <h2>Wie die Verbindung ins Telefonnetz zustande kommt</h2>
      <p>Damit Teams mit normalen Telefonnummern telefonieren kann, gibt es drei Wege:</p>
      <ul>
        <li>
          <strong>Anrufplan von Microsoft:</strong> Microsoft stellt Rufnummern und Minuten direkt bereit. Am
          einfachsten, aber nicht in jedem Fall am günstigsten.
        </li>
        <li>
          <strong>Operator Connect:</strong> Ein Telefonanbieter, der mit Microsoft zusammenarbeitet, liefert Nummern
          und Tarif; Teams bindet ihn mit wenigen Klicks ein. Für die meisten kleinen Betriebe der beste Mittelweg.
        </li>
        <li>
          <strong>Direct Routing:</strong> Ein eigener Anschluss wird über einen sogenannten Session Border Controller
          an Teams angebunden. Flexibel, aber für einen Betrieb mit fünf bis zwanzig Leuten meist zu aufwendig.
        </li>
      </ul>

      <h2>Was bleibt, was wegfällt</h2>
      <p>
        <strong>Die Nummer bleibt.</strong> Ihre Festnetznummer wird zum neuen Anbieter portiert. Bis zum Stichtag läuft
        alles wie bisher, danach klingelt sie in Teams.
      </p>
      <p>
        <strong>Tischtelefone können bleiben</strong>, wenn sie für Teams zugelassen sind. Ältere Geräte der bisherigen
        Anlage passen in der Regel nicht. Für das Büro, wo viel telefoniert wird, ist ein gutes Headset oft die bessere
        Wahl als ein neues Tischtelefon.
      </p>
      <p>
        <strong>Die Anlage im Keller fällt weg</strong> – und mit ihr der Wartungsvertrag und die Frage, wer sie
        eigentlich noch bedienen kann.
      </p>

      <h2>Für wen es sich lohnt – und für wen nicht</h2>
      <p>
        Teams-Telefonie passt gut, wenn der Betrieb schon Microsoft 365 nutzt oder einführen will, wenn mehrere Leute
        regelmäßig unterwegs sind und wenn Anrufe heute verloren gehen, weil sie bei einer einzelnen Person hängen
        bleiben.
      </p>
      <p>
        Weniger geeignet ist sie, wenn im Büro das Internet unzuverlässig ist, wenn eine Branchensoftware fest an der
        bestehenden Anlage hängt (etwa eine Notruf- oder Aufzugsanbindung) oder wenn nur ein einziger Anschluss mit
        einem Telefon gebraucht wird. Dann ist ein einfacher IP-Anschluss beim Telefonanbieter günstiger.
      </p>

      <h2>Und wenn das Internet ausfällt?</h2>
      <p>
        Dann funktionieren PC und Tischtelefon im Büro nicht – genauso wie bei jedem anderen IP-Anschluss, denn
        klassische ISDN- und Analoganschlüsse gibt es bei den großen Anbietern ohnehin kaum noch. Der Unterschied: Die
        Teams-App auf dem Handy telefoniert über Mobilfunk weiter. Zusätzlich lässt sich eine Weiterleitung auf eine
        Handynummer als Rückfallebene einrichten.
      </p>

      <h2>So läuft eine Umstellung ab</h2>
      <ul>
        <li>Bestandsaufnahme: Nummern, Durchwahlen, Geräte, wer wann erreichbar sein muss.</li>
        <li>Anrufablauf festlegen: Zentrale, Gruppen, Geschäftszeiten, Notdienst.</li>
        <li>Lizenzen und Anbieter auswählen, Portierung beauftragen.</li>
        <li>Teams einrichten und mit dem Team testen, solange die alte Nummer noch normal läuft.</li>
        <li>Am Stichtag umschalten, die alte Anlage danach abbauen.</li>
      </ul>
      <p>
        Wie wir das umsetzen, steht auf unserer Seite zur{" "}
        <Link href="/leistungen/teams-telefonie" className="underline hover:text-foreground">
          Teams-Telefonie
        </Link>
        . Wer noch ganz am Anfang steht, findet in unserem Artikel{" "}
        <Link href="/magazin/microsoft-365-statt-einzelloesungen" className="underline hover:text-foreground">
          Microsoft 365 statt Einzellösungen
        </Link>{" "}
        den Überblick, wie Mail, Dateien und Telefonie zusammenspielen.
      </p>
    </ArticleLayout>
  );
}
