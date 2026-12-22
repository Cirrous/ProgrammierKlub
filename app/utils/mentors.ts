/**
 * Mentor:innen für die "Über uns"-Seite.
 *
 * PLATZHALTER: Rolle, Text und Themen vor dem Livegang ausfüllen.
 * Für ein Foto: Bild in assets/mentors/ ablegen, oben importieren und bei
 * "image" eintragen – ohne Foto werden die Initialen angezeigt.
 */
export type Mentor = {
  name: string;
  role: string;
  bio: string;
  topics: string[];
  image?: string;
};

export const mentors: Mentor[] = [
  {
    name: "Christian",
    role: "[PLATZHALTER: Rolle, z. B. Webentwicklung]",
    bio: "[PLATZHALTER: Zwei, drei Sätze – was macht Christian beruflich und was gefällt am Unterrichten?]",
    topics: ["[PLATZHALTER: Thema]"],
  },
  {
    name: "Emilija",
    role: "[PLATZHALTER: Rolle, z. B. Python & Daten]",
    bio: "[PLATZHALTER: Zwei, drei Sätze – was macht Emilija beruflich und was gefällt am Unterrichten?]",
    topics: ["[PLATZHALTER: Thema]"],
  },
  {
    name: "Bruno",
    role: "[PLATZHALTER: Rolle, z. B. Robotik & Hardware]",
    bio: "[PLATZHALTER: Zwei, drei Sätze – was macht Bruno beruflich und was gefällt am Unterrichten?]",
    topics: ["[PLATZHALTER: Thema]"],
  },
];
