<template lang="pug">
svg.app-icon(
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
  v-html="paths"
)
</template>

<script setup lang="ts">
import type { IconName } from "~/utils/icons";

const props = defineProps<{ name: IconName }>();
const paths = computed(() => icons[props.name]);
</script>
