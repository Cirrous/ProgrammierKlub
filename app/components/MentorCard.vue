<template lang="pug">
article.panel.mentor
  img.mentor__avatar(v-if="mentor.image" :src="mentor.image" :alt="mentor.name" loading="lazy")
  span.mentor__avatar.mentor__avatar--initials(v-else :class="`mentor__avatar--${color}`" aria-hidden="true")
    | {{ mentor.name.charAt(0) }}
  h3.title-sm {{ mentor.name }}
  p.text-sm.text-muted {{ mentor.bio }}
  figure.mentor__quote(v-if="mentor.quote")
    blockquote(:lang="mentor.quote.lang")
      p „{{ mentor.quote.text }}“
    figcaption – {{ mentor.quote.author }}
</template>

<script setup lang="ts">
import type { Mentor } from "~/utils/mentors";

withDefaults(defineProps<{ mentor: Mentor; color?: "primary" | "secondary" | "accent" }>(), {
  color: "primary",
});
</script>

<style scoped>
.mentor {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  text-align: center;
}

/* Rechteckiges Bild über die ganze Kartenbreite, Hochformat für Porträts */
.mentor__avatar {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  margin-bottom: 0.5rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  object-fit: cover;
}

.mentor__avatar--initials {
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-head);
  font-size: 4rem;
  font-weight: 700;
}

.mentor__avatar--primary {
  background-color: var(--color-primary);
  color: var(--color-primary-foreground);
}

.mentor__avatar--secondary {
  background-color: var(--color-secondary);
  color: var(--color-secondary-foreground);
}

.mentor__avatar--accent {
  background-color: var(--color-accent);
  color: var(--color-accent-foreground);
}

/* Zitat unten in der Karte, abgesetzt durch eine Linie */
.mentor__quote {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  width: 100%;
  margin: auto 0 0;
  padding-top: 0.875rem;
  border-top: 2px dashed color-mix(in srgb, var(--color-border) 25%, transparent);
}

.mentor__quote blockquote {
  margin: 0;
  font-size: 0.875rem;
  font-style: italic;
  color: var(--color-foreground);
}

.mentor__quote figcaption {
  font-family: var(--font-head);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--color-primary);
}
</style>
