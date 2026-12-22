<template lang="pug">
NuxtLink.logo(to="/" aria-label="ProgrammierKlub – zur Startseite" :class="{ 'logo--badge': badge }")
  span.logo__frame
    img.logo__img.logo__img--light(src="@/assets/logos/Logo.png" alt="" width="1162" height="1158")
    img.logo__img.logo__img--dark(src="@/assets/logos/Logo_Dark2.png" alt="" width="1162" height="1158")
  span.logo__text Programmier
    span.logo__accent Klub
</template>

<script setup lang="ts">
// badge: Logo in einem hellen Kreis, z. B. auf dunklem Hintergrund im Footer
defineProps<{ badge?: boolean }>();
</script>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-head);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.logo__frame {
  display: flex;
  transition: transform var(--transition-fast);
}

.logo:hover .logo__frame {
  transform: translateY(-2px);
}

.logo__img {
  width: auto;
  height: 3rem;
}

.logo__img--dark {
  display: none;
}

:global(.dark) .logo__img--light {
  display: none;
}

:global(.dark) .logo__img--dark {
  display: block;
}

.logo--badge .logo__frame {
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  padding: 0.25rem;
  border: 2px solid var(--color-border);
  border-radius: 999px;
  background-color: #ffffff;
  box-shadow: var(--shadow-sm);
}

.logo--badge .logo__img {
  height: 100%;
}

.logo__accent {
  color: var(--color-primary);
}

.logo--badge .logo__accent {
  color: var(--color-accent);
}
</style>
