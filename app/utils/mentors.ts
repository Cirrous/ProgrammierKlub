import bruno from "~/assets/mentors/bruno.jpg";
import christian from "~/assets/mentors/christian.jpg";
import emilija from "~/assets/mentors/emilija.jpg";

/**
 * Mentor:innen für die "Über uns"-Seite.
 *
 * PLATZHALTER: Texte vor dem Livegang ausfüllen.
 * Für ein Foto: Bild in assets/mentors/ ablegen, oben importieren und bei
 * "image" eintragen – ohne Foto werden die Initialen angezeigt.
 */
export type Mentor = {
  name: string;
  bio: string;
  /** Lieblingszitat – ohne Angabe wird der Bereich ausgeblendet */
  quote?: {
    text: string;
    author: string;
    /** Sprache des Zitats, z. B. "en" für englische Zitate (für Screenreader) */
    lang?: string;
  };
  image?: string;
};

export const mentors: Mentor[] = [
  {
    name: "Christian",
    bio: "Linux-Fanatiker und Dozent an der HTW. Spielt in seiner Freizeit gerne Retro-Games auf seinem Anbernic RG35XXSP.",
    quote: {
      text: "If you love life, don't waste time, for time is what life is made up of.",
      author: "Bruce Lee",
      lang: "en",
    },
    image: christian,
  },
  {
    name: "Emilija",
    bio: "[PLATZHALTER: Zwei, drei Sätze – was macht Emilija beruflich und was gefällt am Unterrichten?]",
    // quote: { text: "…", author: "…" },
    image: emilija,
  },
  {
    name: "Bruno",
    bio: "[PLATZHALTER: Zwei, drei Sätze – was macht Bruno beruflich und was gefällt am Unterrichten?]",
    // quote: { text: "…", author: "…" },
    image: bruno,
  },
];
