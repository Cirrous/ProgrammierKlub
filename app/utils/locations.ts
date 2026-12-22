import gertrudJungeBibliothek from "~/assets/locations/gertrud-junge-bibliothek.jpg";
import sjcMarzahn from "~/assets/locations/sjc-marzahn.jpg";

/**
 * Veranstaltungsorte der Workshops. Welcher Workshop wann wo stattfindet,
 * steht beim jeweiligen Termin in Pretix – hier steht nur die Übersicht.
 */
export type Location = {
  slug: string;
  name: string;
  street: string;
  city: string;
  description: string;
  /** Anreise mit Bus und Bahn (ohne Angabe wird die Zeile ausgeblendet) */
  transit?: string;
  /** Hinweise zur Barrierefreiheit (ohne Angabe wird die Zeile ausgeblendet) */
  accessibility?: string;
  /** Webseite des Ortes */
  website?: string;
  /** Foto des Gebäudes (Bild in assets/locations/ ablegen und hier importieren) */
  image?: string;
};

export const locations: Location[] = [
  {
    slug: "gertrud-junge-bibliothek",
    name: "Gertrud-Junge-Bibliothek",
    street: "Bat-Yam-Platz 1",
    city: "12353 Berlin",
    description:
      "Bibliothek der Stadtbibliothek Neukölln in der Gropiusstadt. Der Eingang befindet sich im Hof des Gemeinschaftshauses.",
    transit: "U7 und Bus 744, Haltestelle U Lipschitzallee (ca. 100\u00a0m)",
    accessibility: "Rollstuhlgerechter Zugang zur Erwachsenenbibliothek",
    website:
      "https://www.berlin.de/stadtbibliothek-neukoelln/bibliotheken/gertrud-junge-bibliothek/",
    image: gertrudJungeBibliothek,
  },
  {
    slug: "sjc-marzahn",
    name: "Schul- und SportJugendClub Marzahn",
    street: "Franz-Stenzer-Straße 39",
    city: "12679 Berlin",
    description:
      "Treffpunkt für Kinder und Jugendliche der GSJ – Gesellschaft für Sport und Jugendsozialarbeit, seit 1993 in Partnerschaft mit den umliegenden Schulen.",
    transit:
      "S7 bis S Ahrensfelde (ca. 700\u00a0m, 10\u00a0Min. zu Fuß) oder Tram 27 bis Freizeitforum Marzahn (ca. 550\u00a0m, 6\u00a0Min. zu Fuß)",
    // Barrierefreiheit steht nicht auf der Webseite des Clubs – bei Bedarf ergänzen
    website: "https://www.sjcmarzahn.de",
    image: sjcMarzahn,
  },
];

/** Link zur Karte bei OpenStreetMap (ohne eingebettete Karte, also ohne Datenübertragung beim Seitenaufruf) */
export function mapUrl(location: Location) {
  const query = encodeURIComponent(`${location.street}, ${location.city}`);
  return `https://www.openstreetmap.org/search?query=${query}`;
}
