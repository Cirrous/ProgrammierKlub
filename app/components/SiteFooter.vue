<template lang="pug">
footer.site-footer
  .container.site-footer__grid
    .stack(style="--stack-gap: 0.75rem")
      Logo(badge)
      p.site-footer__text
        | {{ siteConfig.tagline }} – für alle von {{ siteConfig.ageRange.min }} bis
        | {{ siteConfig.ageRange.max }} Jahren.

    nav(aria-label="Navigation (Fußzeile)")
      h2.site-footer__heading Navigation
      ul.site-footer__list
        li(v-for="link in mainNav" :key="link.href")
          NuxtLink.site-footer__link(:to="link.href") {{ link.label }}

    nav(aria-label="Rechtliches")
      h2.site-footer__heading Rechtliches
      ul.site-footer__list
        li(v-for="link in legalNav" :key="link.href")
          NuxtLink.site-footer__link(:to="link.href") {{ link.label }}

    div
      h2.site-footer__heading Kontakt
      a.site-footer__link.site-footer__mail(:href="`mailto:${siteConfig.contactEmail}`")
        AppIcon(name="mail")
        | {{ siteConfig.contactEmail }}

  .site-footer__bottom
    | © {{ year }} {{ siteConfig.name }}. Alle Rechte vorbehalten.
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<style scoped>
.site-footer {
  border-top: 2px solid var(--color-border);
  background-color: var(--color-secondary);
  color: var(--color-secondary-foreground);
}

.site-footer__grid {
  display: grid;
  gap: 2.5rem;
  padding-block: 3rem;
}

/* Zwei Spalten auf Tablets, vier erst ab 1024px – sonst passt die E-Mail-Adresse nicht */
@media (min-width: 640px) {
  .site-footer__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .site-footer__grid {
    grid-template-columns: 1.3fr 1fr 1fr 1.2fr;
  }
}

.site-footer__text {
  max-width: 20rem;
  font-size: 0.875rem;
  color: color-mix(in srgb, currentColor 85%, transparent);
}

.site-footer__heading {
  margin-bottom: 0.75rem;
  font-size: 0.875rem;
  letter-spacing: 0.025em;
  text-transform: uppercase;
}

.site-footer__list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0;
  list-style: none;
}

.site-footer__link {
  font-size: 0.875rem;
  color: color-mix(in srgb, var(--color-secondary-foreground) 85%, transparent);
  text-underline-offset: 4px;
  transition: color var(--transition-fast);
}

.site-footer__link:hover,
.site-footer__link.router-link-exact-active {
  color: var(--color-secondary-foreground);
  text-decoration: underline;
}

.site-footer__mail {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.site-footer__bottom {
  padding: 1rem;
  border-top: 2px solid color-mix(in srgb, var(--color-border) 40%, transparent);
  font-size: 0.75rem;
  text-align: center;
  color: color-mix(in srgb, var(--color-secondary-foreground) 70%, transparent);
}
</style>
