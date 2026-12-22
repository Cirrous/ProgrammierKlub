<template lang="pug">
article.card(:id="workshop.slug")
  .card__header
    .workshop-card__top
      span.icon-circle.icon-circle--square
        AppIcon.icon-lg(:name="iconName")
      span.badge.badge--secondary {{ workshop.ageMin }}–{{ workshop.ageMax }} Jahre
    h3.card__title {{ workshop.title }}
    p.card__description {{ workshop.summary }}

  .card__content
    p.text-muted(v-if="detailed") {{ workshop.description }}
    .cluster(style="--cluster-gap: 0.5rem")
      span.badge.badge--outline {{ workshop.level }}
      span.badge.badge--outline
        AppIcon(name="clock")
        | {{ workshop.duration }}
    ul.workshop-card__highlights.text-muted(v-if="detailed")
      li(v-for="point in workshop.highlights" :key="point") {{ point }}

  .card__footer
    NuxtLink.link(v-if="detailed" to="/workshops#tickets")
      | Ticket sichern
      AppIcon(name="arrow-right")
    NuxtLink.link(v-else :to="`/workshops#${workshop.slug}`")
      | Mehr erfahren
      AppIcon(name="arrow-right")
</template>

<script setup lang="ts">
import type { IconName } from "~/utils/icons";
import type { Workshop } from "~/utils/workshops";

const props = withDefaults(defineProps<{ workshop: Workshop; detailed?: boolean }>(), {
  detailed: false,
});

const iconName = computed<IconName>(() => props.workshop.icon);
</script>

<style scoped>
.workshop-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.workshop-card__highlights {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding-left: 1rem;
}

.workshop-card__highlights li::marker {
  color: var(--color-primary);
}
</style>
