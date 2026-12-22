<template lang="pug">
section.section.section--muted
  .container.text-center(:class="size && `container--${size}`")
    h1.title-xl {{ title }}
    p.lead.page-hero__lead(v-if="$slots.default")
      slot
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  size?: "sm" | "md" | "lg";
}>();
</script>

<style scoped>
.page-hero__lead {
  max-width: 42rem;
  margin: 1rem auto 0;
}
</style>
