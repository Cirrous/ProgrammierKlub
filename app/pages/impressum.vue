<template lang="pug">
section.section
  .container.container--sm
    h1.title-xl.legal-title Impressum

    UnderConstruction.legal-alert(title="Christian ist dran!")
      | Das Impressum steht ganz oben auf Christians To-do-Liste – gleich nach dem nächsten
      | Level auf seinem Anbernic. Bis dahin stehen unten noch Platzhalter, die er bald durch
      | die echten Angaben ersetzt.

    .legal
      div
        h2 Angaben gemäß § 5 TMG
        p
          | [PLATZHALTER: Name des Vereins/Unternehmens]
          br
          | [PLATZHALTER: Straße und Hausnummer]
          br
          | [PLATZHALTER: Postleitzahl und Ort]

      div
        h2 Vertreten durch
        p [PLATZHALTER: Namen der vertretungsberechtigten Personen]

      div
        h2 Kontakt
        p
          | E-Mail: {{ siteConfig.contactEmail }}
          br
          | Telefon: [PLATZHALTER: Telefonnummer]

      div
        h2 Registereintrag
        p
          | [PLATZHALTER: z. B. Eintragung im Vereinsregister/Handelsregister, Registergericht
          | und Registernummer – falls zutreffend]

      div
        h2 Umsatzsteuer-ID
        p
          | [PLATZHALTER: Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz –
          | falls vorhanden]

      div
        h2 Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
        p [PLATZHALTER: Name und Anschrift]

      div
        h2 Streitschlichtung
        p
          | Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS)
          | bereit:
          |
          a(href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noreferrer") https://ec.europa.eu/consumers/odr/
          | . Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor
          | einer Verbraucherschlichtungsstelle teilzunehmen.

      div
        h2 Haftungshinweis
        p
          | Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die
          | Inhalte externer Links. Für den Inhalt der verlinkten Seiten sind ausschließlich
          | deren Betreiber verantwortlich.
</template>

<script setup lang="ts">
useSeoMeta({
  title: "Impressum",
  description: "Impressum des ProgrammierKlubs gemäß § 5 TMG.",
});
</script>

<style scoped>
.legal-title,
.legal-alert {
  margin-bottom: 2rem;
}
</style>
