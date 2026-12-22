<template lang="pug">
section.section
  .container.container--sm.stack.not-found
    span.not-found__code 404
    h1.title-md Seite nicht gefunden
    p.text-muted
      | Diese Seite gibt es nicht (mehr) – vielleicht ist sie umgezogen oder der Link war
      | fehlerhaft.
    NuxtLink.btn.btn--lg(to="/") Zur Startseite
</template>

<script setup lang="ts">
useSeoMeta({ title: "Seite nicht gefunden" });
</script>

<style scoped>
.not-found {
  align-items: center;
  max-width: 36rem;
  padding-block: 2rem;
  text-align: center;
}

.not-found__code {
  font-family: var(--font-head);
  font-size: 3.75rem;
  font-weight: 700;
  line-height: 1;
  color: var(--color-primary);
}
</style>
