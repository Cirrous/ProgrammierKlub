<template lang="pug">
section.section
  .container.container--lg
    .contact__head.text-center
      h1.title-xl Kontakt
      p.lead.contact__lead
        | Fragen zu Workshops, Anmeldung oder Mitmachen als Mentor:in? Schreibt uns gerne.

    .contact__grid
      .stack(style="--stack-gap: 1.5rem")
        .panel
          h2.title-sm.contact__title Direkt erreichbar
          a.contact__mail(:href="`mailto:${siteConfig.contactEmail}`")
            AppIcon.text-primary(name="mail")
            | {{ siteConfig.contactEmail }}

        .panel
          h2.title-sm.contact__title.contact__title--icon
            AppIcon.text-primary(name="map-pin")
            | Wo findet ihr uns?
          p.text-sm.text-muted
            | Alle Orte mit Adresse und Anreise findet ihr unter
            |
            NuxtLink.underline(to="/orte") Veranstaltungsorte
            | . Wo ein Termin genau stattfindet, steht beim Workshop in unserem Pretix-Ticketshop.

      .panel.contact__form
        ContactForm
</template>

<script setup lang="ts">
useSeoMeta({
  title: "Kontakt",
  description:
    "Fragen zu Workshops, Anmeldung oder Mitmachen als Mentor:in? Kontaktiert den ProgrammierKlub – wir melden uns gerne zurück.",
});
</script>

<style scoped>
.contact__head {
  margin-bottom: 3rem;
}

.contact__lead {
  max-width: 42rem;
  margin: 1rem auto 0;
}

.contact__grid {
  display: grid;
  gap: 2.5rem;
}

@media (min-width: 768px) {
  .contact__grid {
    grid-template-columns: 1fr 1.3fr;
    align-items: start;
  }
}

.contact__title {
  margin-bottom: 1rem;
}

.contact__title--icon {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.contact__mail {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.875rem;
  text-underline-offset: 4px;
}

.contact__mail:hover {
  text-decoration: underline;
}

@media (min-width: 640px) {
  .contact__form {
    padding: 2rem;
  }
}
</style>
