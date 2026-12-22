import gertrudJungeBibliothek from "~/assets/locations/gertrud-junge-bibliothek.jpg";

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
  /** Anreise mit Bus und Bahn */
  transit: string;
  /** Hinweise zur Barrierefreiheit */
  accessibility: string;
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
];

/** Link zur Karte bei OpenStreetMap (ohne eingebettete Karte, also ohne Datenübertragung beim Seitenaufruf) */
export function mapUrl(location: Location) {
  const query = encodeURIComponent(`${location.street}, ${location.city}`);
  return `https://www.openstreetmap.org/search?query=${query}`;
}
