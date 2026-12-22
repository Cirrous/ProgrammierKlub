/**
 * Zentrale Stelle für Werte, die spezifisch für den ProgrammierKlub sind.
 * Vor dem Livegang nach "PLATZHALTER" suchen.
 */
export const siteConfig = {
  name: "ProgrammierKlub",
  tagline: "Kostenlose Programmier-Workshops für Kinder & Jugendliche",
  description:
    "Der ProgrammierKlub bietet kostenlose Programmier-Workshops für Kinder und Jugendliche von 7 bis 17 Jahren. Vom ersten Scratch-Projekt bis zur eigenen Web-App.",
  url: "https://programmierklub.de",
  // PLATZHALTER: echte Kontaktadresse eintragen.
  contactEmail: "info@programmierklub.de",
  ageRange: { min: 7, max: 17 },

  // PLATZHALTER: Organizer-Slug aus eurem Pretix-Konto. Ohne Event-Slug zeigt
  // das Widget automatisch alle öffentlichen, aktiven Termine aus Pretix an –
  // neue Termine nur in Pretix anlegen, hier muss nichts angepasst werden.
  pretix: {
    organizerSlug: "programmierclub",
    baseUrl: "https://pretix.eu",
    locale: "de",
  },
} as const;

export type NavLink = { href: string; label: string };

export const mainNav: NavLink[] = [
  { href: "/", label: "Startseite" },
  { href: "/workshops", label: "Workshops" },
  { href: "/orte", label: "Orte" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

export const legalNav: NavLink[] = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
];
