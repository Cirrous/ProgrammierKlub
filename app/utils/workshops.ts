/**
 * Beispiel-Workshopprogramm. Passt Titel, Altersgruppen und Beschreibungen
 * gerne an euer tatsächliches Angebot an — Termine und Tickets kommen
 * automatisch aus Pretix (siehe PretixWidget), hier steht nur die Übersicht.
 */
export type Workshop = {
  slug: string;
  title: string;
  ageMin: number;
  ageMax: number;
  level: "Einsteiger" | "Fortgeschritten";
  duration: string;
  summary: string;
  description: string;
  highlights: string[];
  /** Themen-Schlagwörter, als Pills auf der Karte angezeigt */
  tags: string[];
  icon: "blocks" | "code" | "globe" | "cpu";
  /** Farbe der Bildfläche, solange kein Foto da ist */
  color: "primary" | "secondary" | "accent";
  /** Optionales Foto: Bild in assets/workshops/ ablegen, oben importieren und hier eintragen */
  image?: string;
};

export const workshops: Workshop[] = [
  {
    slug: "scratch-einstieg",
    title: "Scratch: Meine erste Spiel-Idee",
    ageMin: 7,
    ageMax: 10,
    level: "Einsteiger",
    duration: "3 Stunden",
    summary: "Erste Schritte im Programmieren – spielerisch mit bunten Blöcken.",
    description:
      "In diesem Workshop bauen Kinder mit der visuellen Programmiersprache Scratch ihr eigenes kleines Spiel oder ihre eigene Animation. Ganz ohne Tipparbeit lernen sie, wie man Abläufe in Schleifen, Bedingungen und Ereignisse zerlegt – die Grundlage jeder Programmiersprache.",
    highlights: [
      "Keine Vorkenntnisse nötig",
      "Eigenes Spiel zum Mitnehmen (als Link)",
      "Grundlagen: Schleifen, Bedingungen, Variablen",
    ],
    tags: ["scratch", "spiele", "animation"],
    icon: "blocks",
    color: "primary",
  },
  {
    slug: "python-einsteiger",
    title: "Python für Einsteiger:innen",
    ageMin: 10,
    ageMax: 13,
    level: "Einsteiger",
    duration: "4 Stunden",
    summary: "Der erste Kontakt mit einer „echten“ Programmiersprache.",
    description:
      "Wir steigen gemeinsam in Python ein, eine der beliebtesten Programmiersprachen der Welt. Die Teilnehmenden schreiben eigene kleine Programme wie einen Taschenrechner oder ein Quiz und lernen dabei Variablen, Verzweigungen und Funktionen kennen.",
    highlights: [
      "Erste eigene Textprogramme",
      "Vorkenntnisse aus Scratch hilfreich, aber kein Muss",
      "Laptops werden gestellt",
    ],
    tags: ["python", "quiz", "rechner"],
    icon: "code",
    color: "secondary",
  },
  {
    slug: "webentwicklung",
    title: "Webentwicklung: HTML, CSS & JavaScript",
    ageMin: 12,
    ageMax: 15,
    level: "Fortgeschritten",
    duration: "1 Tag (2 × 3 Stunden)",
    summary: "Die eigene Website von Grund auf selbst gebaut.",
    description:
      "Wie entsteht eigentlich eine Website? In diesem Workshop gestalten die Teilnehmenden ihre eigene kleine Website mit HTML und CSS und hauchen ihr mit JavaScript Interaktivität ein – zum Beispiel einen Klick-Zähler oder ein kleines Spiel im Browser.",
    highlights: [
      "Eigene Website zum Mitnehmen",
      "Grundlagen von HTML, CSS und JavaScript",
      "Für Teilnehmende mit erster Programmiererfahrung",
    ],
    tags: ["html", "css", "javascript"],
    icon: "globe",
    color: "accent",
  },
  {
    slug: "robotik-microcontroller",
    title: "Robotik mit Microcontrollern",
    ageMin: 13,
    ageMax: 17,
    level: "Fortgeschritten",
    duration: "1 Tag (2 × 3 Stunden)",
    summary: "Code trifft Hardware: Sensoren, LEDs und kleine Roboter steuern.",
    description:
      "Hier verlässt der Code den Bildschirm: Mit Microcontrollern wie dem micro:bit oder Arduino programmieren die Teilnehmenden Sensoren, Lichter und kleine Motoren und bauen so ihr erstes eigenes Hardware-Projekt.",
    highlights: [
      "Programmieren mit echter Hardware zum Anfassen",
      "Grundlagen in C-ähnlicher Syntax",
      "Ideal nach einem Scratch- oder Python-Workshop",
    ],
    tags: ["micro:bit", "arduino", "sensoren"],
    icon: "cpu",
    color: "primary",
  },
];
