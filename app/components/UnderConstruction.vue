<template lang="pug">
.panel.construction
  img.construction__image(
    src="@/assets/under-construction.jpg"
    alt="Figur mit Bauhelm und Warnweste hält ein Schild: Under Construction"
    width="600"
    height="577"
  )
  .construction__text
    p.construction__label Baustelle
    h2.title-sm {{ title }}
    p.text-sm.text-muted
      slot
</template>

<script setup lang="ts">
defineProps<{ title: string }>();
</script>

<style scoped>
.construction {
  display: grid;
  align-items: center;
  gap: 1.5rem;
  text-align: center;
}

@media (min-width: 640px) {
  .construction {
    grid-template-columns: 11rem 1fr;
    text-align: left;
  }
}

.construction__image {
  width: 100%;
  max-width: 11rem;
  height: auto;
  margin-inline: auto;
  /* Den leicht grauen Fotohintergrund mit dem weißen Kasten verschmelzen */
  mix-blend-mode: multiply;
}

.construction__text {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.construction__label {
  align-self: center;
  padding: 0.125rem 0.75rem;
  border: 2px solid var(--color-border);
  border-radius: 999px;
  background-color: #ffdf20;
  color: #733e0a;
  font-family: var(--font-head);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

@media (min-width: 640px) {
  .construction__label {
    align-self: flex-start;
  }
}
</style>
