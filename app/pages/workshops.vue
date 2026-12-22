<template lang="pug">
PageHero(title="Unsere Workshops")
  | Vier Einstiege ins Programmieren für alle von {{ siteConfig.ageRange.min }} bis
  | {{ siteConfig.ageRange.max }} Jahren – ganz ohne Kosten.

section.section
  .container
    .grid.grid--sm-2.grid--lg-3
      WorkshopCard(v-for="workshop in workshops" :key="workshop.slug" :workshop="workshop" detailed)

section#tickets.section.section--secondary.tickets
  .container.container--sm
    .section-head
      span.icon-circle.icon-circle--lg.icon-circle--primary
        AppIcon.icon-xl(name="ticket")
      h2.title-lg Tickets sichern
      p.text-soft
        | Hier seht ihr alle aktuell buchbaren Termine. Ein Ticket ist kostenlos, hilft uns
        | aber, genug Plätze und Betreuung einzuplanen.
    .panel.tickets__widget
      PretixWidget
</template>

<script setup lang="ts">
useSeoMeta({
  title: "Workshops",
  description:
    "Alle Programmier-Workshops des ProgrammierKlubs für Kinder und Jugendliche von 7 bis 17 Jahren im Überblick – inklusive Ticket-Buchung über Pretix.",
});
</script>

<style scoped>
.tickets {
  border-bottom: 0;
}

.tickets__widget {
  padding: 0.5rem;
  background-color: var(--color-background);
  color: var(--color-foreground);
}

@media (min-width: 640px) {
  .tickets__widget {
    padding: 1rem;
  }
}
</style>
