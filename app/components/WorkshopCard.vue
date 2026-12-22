<template lang="pug">
component.workshop-card(
  :is="detailed ? 'article' : NuxtLink"
  :id="detailed ? workshop.slug : undefined"
  :to="detailed ? undefined : `/workshops#${workshop.slug}`"
  :class="{ 'workshop-card--link': !detailed }"
)
  .workshop-card__media(:class="`workshop-card__media--${workshop.color}`")
    img(v-if="workshop.image" :src="workshop.image" alt="" loading="lazy")
    AppIcon(v-else :name="iconName")

  h3.workshop-card__title {{ workshop.title }}
  p.workshop-card__text {{ detailed ? workshop.description : workshop.summary }}

  .workshop-card__pills
    span.workshop-card__tag(v-for="tag in workshop.tags" :key="tag") {{ tag }}

  .workshop-card__pills
    span.workshop-card__meta {{ workshop.ageMin }} – {{ workshop.ageMax }} Jahre
    span.workshop-card__meta {{ workshop.duration }}
    span.workshop-card__meta(v-if="detailed") {{ workshop.level }}
</template>

<script setup lang="ts">
import { NuxtLink } from "#components";
import type { IconName } from "~/utils/icons";
import type { Workshop } from "~/utils/workshops";

// detailed: ausführliche Beschreibung (Workshops-Seite), sonst Kurzfassung
// als klickbare Karte, die zum Workshop auf der Workshops-Seite springt
const props = withDefaults(defineProps<{ workshop: Workshop; detailed?: boolean }>(), {
  detailed: false,
});

const iconName = computed<IconName>(() => props.workshop.icon);
</script>

<style scoped>
.workshop-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 0.75rem 0.75rem 1.25rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  background-color: var(--color-card);
  color: var(--color-card-foreground);
  box-shadow: var(--shadow-md);
  text-align: center;
}

.workshop-card--link {
  transition:
    transform var(--transition-fast),
    box-shadow var(--transition-fast);
}

.workshop-card--link:hover {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-lg);
}

/* Bildfläche oben, mit Innenabstand und abgerundet */
.workshop-card__media {
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
}

.workshop-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.workshop-card__media .app-icon {
  width: 3.5rem;
  height: 3.5rem;
  stroke-width: 1.5;
}

.workshop-card__media--primary {
  background-color: var(--color-primary);
  color: var(--color-primary-foreground);
}

.workshop-card__media--secondary {
  background-color: var(--color-secondary);
  color: var(--color-secondary-foreground);
}

.workshop-card__media--accent {
  background-color: var(--color-accent);
  color: var(--color-accent-foreground);
}

.workshop-card__title {
  margin-top: 0.5rem;
  padding-inline: 0.5rem;
  font-size: 1.125rem;
  line-height: 1.35;
  text-wrap: balance;
}

.workshop-card__text {
  flex: 1;
  padding-inline: 0.5rem;
  font-size: 0.875rem;
  color: var(--color-muted-foreground);
}

.workshop-card__pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.375rem;
}

.workshop-card__tag,
.workshop-card__meta {
  padding: 0.125rem 0.625rem;
  border-radius: 999px;
  font-family: var(--font-head);
  font-size: 0.75rem;
  font-weight: 700;
  white-space: nowrap;
}

.workshop-card__tag {
  background-color: var(--color-accent);
  color: var(--color-accent-foreground);
}

.workshop-card__meta {
  background-color: var(--color-foreground);
  color: var(--color-background);
}
</style>
