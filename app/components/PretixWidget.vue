<template lang="pug">
div
  pretix-widget(:event="eventUrl")
  noscript
    .pretix-widget
      .pretix-widget-info-message
        | Für den Ticketkauf wird JavaScript benötigt. Ihr könnt unseren Shop auch direkt besuchen:
        |
        a(target="_blank" rel="noreferrer" :href="eventUrl") zum Pretix-Shop
        | .
</template>

<script setup lang="ts">
/**
 * Bindet das Pretix-Ticketshop-Widget ein (https://docs.pretix.eu/guides/widget/).
 * Ohne eventSlug werden alle öffentlichen, aktiven Termine des Organizers angezeigt.
 */
const props = defineProps<{ eventSlug?: string }>();

const { baseUrl, organizerSlug, locale } = siteConfig.pretix;
const path = props.eventSlug ? `${organizerSlug}/${props.eventSlug}` : organizerSlug;
const eventUrl = `${baseUrl}/${path}/`;

useHead({
  link: [{ rel: "stylesheet", type: "text/css", href: `${baseUrl}/${path}/widget/v2.css` }],
});

onMounted(() => {
  const pretix = (window as { PretixWidget?: { buildWidgets: () => void } }).PretixWidget;

  // Skript schon geladen (z. B. nach Seitenwechsel): Widget neu aufbauen
  if (pretix) {
    pretix.buildWidgets();
    return;
  }

  const script = document.createElement("script");
  script.src = `${baseUrl}/widget/v2.${locale}.js`;
  script.async = true;
  document.body.appendChild(script);
});
</script>
