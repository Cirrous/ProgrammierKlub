<template lang="pug">
.app
  Header
  main.app__main
    NuxtPage
  SiteFooter
  AppToaster
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (title) =>
    title
      ? `${title} · ${siteConfig.name}`
      : `${siteConfig.name} – Programmier-Workshops für Kinder & Jugendliche`,
});

useSeoMeta({
  description:
    "Der ProgrammierKlub bietet kostenlose Programmier-Workshops für Kinder und Jugendliche von 7 bis 17 Jahren. Jetzt Workshop entdecken und Ticket über Pretix sichern.",
});
</script>
