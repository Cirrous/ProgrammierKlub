<template lang="pug">
PageHero(title="Veranstaltungsorte")
  | Hier finden unsere Workshops statt. An welchem Ort ein Termin genau ist, seht ihr
  | bei der Ticketbuchung in Pretix.

section.section
  .container
    .grid.grid--sm-2
      article.panel.location(v-for="location in locations" :id="location.slug" :key="location.slug")
        img.location__image(
          v-if="location.image"
          :src="location.image"
          :alt="`Außenansicht: ${location.name}`"
          loading="lazy"
        )
        .location__head
          span.icon-circle.icon-circle--primary
            AppIcon.icon-lg(name="map-pin")
          div
            h2.title-sm {{ location.name }}
            address.text-sm.text-muted
              | {{ location.street }}
              br
              | {{ location.city }}

        p.text-sm.text-muted {{ location.description }}

        ul.location__facts.text-sm
          li
            AppIcon.text-primary(name="bus")
            span {{ location.transit }}
          li
            AppIcon.text-primary(name="accessibility")
            span {{ location.accessibility }}

        .cluster.location__links
          a.link(:href="mapUrl(location)" target="_blank" rel="noreferrer")
            | Auf der Karte ansehen
            AppIcon(name="external-link")
          a.link(v-if="location.website" :href="location.website" target="_blank" rel="noreferrer")
            | Webseite
            AppIcon(name="external-link")

section.section.section--secondary.location-cta
  .container.container--sm.stack.text-center
    h2.title-lg Ort gefunden?
    p.text-soft
      | Dann sucht euch jetzt einen Termin aus – die Tickets sind kostenlos.
    NuxtLink.btn.btn--lg(to="/workshops#tickets")
      AppIcon(name="ticket")
      | Tickets sichern
</template>

<script setup lang="ts">
useSeoMeta({
  title: "Veranstaltungsorte",
  description:
    "Hier finden die kostenlosen Programmier-Workshops des ProgrammierKlubs statt – mit Adresse, Anreise und Hinweisen zur Barrierefreiheit.",
});
</script>

<style scoped>
.location {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.location__head {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.location__head h2 {
  margin-bottom: 0.25rem;
}

.location__head address {
  font-style: normal;
}

.location__facts {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0;
  list-style: none;
}

.location__facts li {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

.location__facts .app-icon {
  margin-top: 0.125rem;
}

/* Foto randlos oben in der Karte */
.location__image {
  width: calc(100% + 3rem);
  max-width: none;
  height: auto;
  aspect-ratio: 2 / 1;
  margin: -1.5rem -1.5rem 0;
  border-bottom: 2px solid var(--color-border);
  object-fit: cover;
}

.location__links {
  --cluster-gap: 1.25rem;
  margin-top: auto;
}

.location-cta {
  border-bottom: 0;
}

.location-cta .stack {
  align-items: center;
  gap: 1.5rem;
}
</style>
