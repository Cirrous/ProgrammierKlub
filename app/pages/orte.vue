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
        //- Ohne Foto: farbige Fläche, damit die Karten gleich aufgebaut sind
        .location__image.location__image--placeholder(v-else aria-hidden="true")
          AppIcon(name="map-pin")
        .location__head
          h2.title-sm {{ location.name }}
          address.location__address.text-sm
            AppIcon.text-primary(name="map-pin")
            span {{ location.street }}, {{ location.city }}

        p.text-sm.text-muted {{ location.description }}

        ul.location__facts.text-sm(v-if="location.transit || location.accessibility")
          li(v-if="location.transit")
            AppIcon.text-primary(name="bus")
            span {{ location.transit }}
          li(v-if="location.accessibility")
            AppIcon.text-primary(name="accessibility")
            span {{ location.accessibility }}

        .cluster.location__links
          a.link(:href="mapUrl(location)" target="_blank" rel="noreferrer")
            | Auf der Karte ansehen
            AppIcon(name="external-link")
          a.link(v-if="location.website" :href="location.website" target="_blank" rel="noreferrer")
            | Webseite
            AppIcon(name="external-link")

section.section.section--primary.location-cta
  .container.container--sm.stack.text-center
    h2.title-lg Ort gefunden?
    p.text-soft
      | Dann sucht euch jetzt einen Termin aus – die Tickets sind kostenlos.
    NuxtLink.btn.btn--lg.btn--secondary(to="/workshops#tickets")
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
  flex-direction: column;
  gap: 0.375rem;
}

/* Adresszeile im gleichen Stil wie Anreise und Barrierefreiheit */
.location__address {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-style: normal;
}

.location__address .app-icon {
  margin-top: 0.125rem;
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

.location__image--placeholder {
  display: grid;
  place-items: center;
  background-color: var(--color-accent);
  color: var(--color-accent-foreground);
}

.location__image--placeholder .app-icon {
  width: 3.5rem;
  height: 3.5rem;
  stroke-width: 1.5;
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
