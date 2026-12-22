<template lang="pug">
article.panel.mentor
  img.mentor__avatar(v-if="mentor.image" :src="mentor.image" :alt="mentor.name" loading="lazy")
  span.mentor__avatar.mentor__avatar--initials(v-else :class="`mentor__avatar--${color}`" aria-hidden="true")
    | {{ mentor.name.charAt(0) }}
  h3.title-sm {{ mentor.name }}
  p.mentor__role {{ mentor.role }}
  p.text-sm.text-muted {{ mentor.bio }}
  .cluster.mentor__topics(v-if="mentor.topics.length")
    span.badge.badge--outline(v-for="topic in mentor.topics" :key="topic") {{ topic }}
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

.mentor__role {
  font-family: var(--font-head);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-primary);
}

.mentor__topics {
  --cluster-gap: 0.5rem;
  justify-content: center;
  margin-top: auto;
  padding-top: 0.5rem;
}
</style>
