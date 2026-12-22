<template lang="pug">
section.section
  .container.container--sm
    h1.title-xl.legal-title Datenschutzerklärung

    .alert.alert--warning.legal-alert(role="alert")
      AppIcon(name="triangle-alert")
      p.alert__title Vor Veröffentlichung anpassen
      p.alert__description
        | Dieser Text ist eine Vorlage und enthält Platzhalter (
        code [PLATZHALTER]
        | ), z. B. für den genauen Hosting-Anbieter. Lasst die Erklärung vor Veröffentlichung
        | von einer Rechtsberatung prüfen und an eure tatsächliche Datenverarbeitung anpassen.

    .legal
      div
        h2 1. Verantwortlicher
        p
          | Verantwortlich für die Datenverarbeitung auf dieser Website ist:
          br
          | [PLATZHALTER: Name des Vereins/Unternehmens, Anschrift]
          br
          | E-Mail: {{ siteConfig.contactEmail }}

      div
        h2 2. Hosting
        p
          | Diese Website wird bei [PLATZHALTER: Hosting-Anbieter, z. B. GitHub Pages]
          | gehostet. Beim Aufruf der Website verarbeitet der Hosting-Anbieter automatisch
          | technische Daten (z. B. IP-Adresse, Datum und Uhrzeit des Zugriffs) in sogenannten
          | Server-Logfiles, um den Betrieb der Seite sicherzustellen. Details dazu findet ihr in
          | der Datenschutzerklärung des jeweiligen Anbieters.

      div
        h2 3. Kontaktformular
        p
          | Das Kontaktformular auf dieser Website öffnet euer eigenes E-Mail-Programm mit einer
          | vorausgefüllten Nachricht an {{ siteConfig.contactEmail }}. Die eingegebenen Daten
          | (Name, E-Mail-Adresse, Nachricht) werden dabei nicht an unseren Server übertragen
          | oder von der Website gespeichert, sondern direkt per E-Mail von eurem Gerät an uns
          | versendet. Rechtsgrundlage für die anschließende Verarbeitung eurer Anfrage per
          | E-Mail ist Art. 6 Abs. 1 lit. b bzw. f DSGVO (Bearbeitung eurer Anfrage bzw. unser
          | berechtigtes Interesse an der Kommunikation).

      div
        h2 4. Ticketbuchung über Pretix
        p
          | Für die Buchung von Workshop-Tickets binden wir auf der Workshops-Seite den
          | Ticketshop des Anbieters Pretix (pretix.eu) als Widget ein. Beim Aufruf der Seite
          | wird eine Verbindung zu den Servern von Pretix hergestellt und es können Skripte
          | sowie technisch notwendige Cookies geladen werden. Wenn ihr über das Widget ein
          | Ticket bucht, verarbeitet Pretix die dafür notwendigen Daten (z. B. Name,
          | E-Mail-Adresse) direkt in eigener Verantwortung. Informationen dazu findet ihr in der
          |
          a(href="https://pretix.eu/about/de/privacy" target="_blank" rel="noreferrer") Datenschutzerklärung von Pretix
          | .

      div
        h2 5. Schriftarten
        p
          | Diese Website lädt die Schriftart „JetBrains Mono“ von Google Fonts. Dabei wird
          | eine Verbindung zu Servern von Google hergestellt und eure IP-Adresse übertragen.
          | [PLATZHALTER: Rechtsgrundlage prüfen oder Schrift lokal einbinden.]

      div
        h2 6. Cookies
        p
          | Diese Website selbst setzt keine Analyse- oder Marketing-Cookies. Das eingebundene
          | Pretix-Widget kann technisch notwendige Cookies für den Ticketkauf setzen (siehe
          | Punkt 4).

      div
        h2 7. Angaben von Kindern und Jugendlichen
        p
          | Unsere Workshops richten sich an Kinder und Jugendliche von
          | {{ siteConfig.ageRange.min }} bis {{ siteConfig.ageRange.max }} Jahren. Die Anmeldung
          | und Ticketbuchung über Pretix sowie die Kontaktaufnahme über diese Website sollen
          | durch die Erziehungsberechtigten erfolgen.

      div
        h2 8. Eure Rechte
        p
          | Ihr habt das Recht auf Auskunft, Berichtigung, Löschung oder Einschränkung der
          | Verarbeitung eurer personenbezogenen Daten sowie ein Widerspruchsrecht gegen die
          | Verarbeitung und ein Recht auf Datenübertragbarkeit. Zudem könnt ihr euch bei einer
          | Datenschutzaufsichtsbehörde über die Verarbeitung eurer Daten beschweren. Wendet
          | euch dazu gerne zunächst an {{ siteConfig.contactEmail }}.

      div
        h2 9. Änderungen dieser Erklärung
        p
          | Wir passen diese Datenschutzerklärung an, sobald sich unsere Datenverarbeitung oder
          | die Rechtslage ändert. Es gilt jeweils die zuletzt veröffentlichte Fassung.
</template>

<script setup lang="ts">
useSeoMeta({
  title: "Datenschutz",
  description: "Datenschutzerklärung des ProgrammierKlubs.",
});
</script>

<style scoped>
.legal-title,
.legal-alert {
  margin-bottom: 2rem;
}
</style>
