<template lang="pug">
.mascot(ref="root" :class="{ 'mascot--talking': jokeIndex !== null }")
  button.mascot__button(
    type="button"
    :aria-label="jokeIndex === null ? 'Klick mich – der Affe erzählt einen Informatikwitz' : 'Nächster Witz'"
    @click="tellJoke"
  )
    span.mascot__frame
      img.mascot__logo--light(
        src="@/assets/logos/Logo.png"
        alt="ProgrammierKlub-Maskottchen tippt fröhlich am Laptop"
        width="1162"
        height="1158"
      )
      img.mascot__logo--dark(
        src="@/assets/logos/Logo_Dark2.png"
        alt="ProgrammierKlub-Maskottchen tippt fröhlich am Laptop"
        width="1162"
        height="1158"
      )

  //- Sprechblase: "Klick mich!" beim Hovern, nach dem Klick der Witz
  .mascot__bubble(aria-live="polite")
    template(v-if="jokeIndex === null")
      p.mascot__hint Klick mich!
    template(v-else)
      p.mascot__joke {{ codingJokes[jokeIndex] }}
      p.mascot__next Nochmal klicken für den nächsten Witz
</template>

<script setup lang="ts">
const root = ref<HTMLElement | null>(null);
const jokeIndex = ref<number | null>(null);

/** Zufälliger Witz, aber nie zweimal derselbe hintereinander */
function tellJoke() {
  let next = Math.floor(Math.random() * codingJokes.length);
  while (codingJokes.length > 1 && next === jokeIndex.value) {
    next = Math.floor(Math.random() * codingJokes.length);
  }
  jokeIndex.value = next;
}

function stopTalking() {
  jokeIndex.value = null;
}

function onDocumentClick(event: MouseEvent) {
  if (root.value && !root.value.contains(event.target as Node)) stopTalking();
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") stopTalking();
}

onMounted(() => {
  document.addEventListener("click", onDocumentClick);
  document.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", onDocumentClick);
  document.removeEventListener("keydown", onKeydown);
});
</script>

<style scoped>
.mascot {
  position: relative;
  width: 85%;
  max-width: 24rem;
  /* Platz nach oben, damit lange Witze auf dem Handy nicht die Buttons verdecken */
  margin: 6rem auto 1rem;
}

@media (min-width: 768px) {
  .mascot {
    width: 100%;
    margin-top: 1rem;
  }
}

.mascot__button {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: var(--cursor-pointer);
}

.mascot__button:focus-visible {
  outline: none;
}

.mascot__button:focus-visible .mascot__frame {
  outline: 3px solid var(--color-ring);
  outline-offset: 4px;
}

/* Leicht schräges Rechteck mit hartem Schatten */
.mascot__frame {
  display: block;
  padding: 8%;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-xl);
  background-color: var(--color-card);
  box-shadow: var(--shadow-xl);
  transform: rotate(-3deg);
  transition: transform var(--transition-base);
}

.mascot:hover .mascot__frame,
.mascot--talking .mascot__frame {
  transform: rotate(-1deg);
}

.mascot__button:active .mascot__frame {
  transform: rotate(-1deg) scale(0.98);
}

.mascot__frame img {
  width: 100%;
  height: auto;
}

.mascot__logo--dark {
  display: none;
}

:global(.dark) .mascot__logo--light {
  display: none;
}

:global(.dark) .mascot__logo--dark {
  display: block;
}

/* Sprechblase oben über dem Rahmen, mit Spitze Richtung Affenkopf */
.mascot__bubble {
  position: absolute;
  bottom: calc(100% - 1.5rem);
  left: 50%;
  z-index: 1;
  width: max-content;
  max-width: min(20rem, 100%);
  padding: 0.75rem 1rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-xl);
  background-color: var(--color-card);
  box-shadow: var(--shadow-md);
  text-align: center;
  opacity: 0;
  pointer-events: none;
  transform: translate(-50%, 0.5rem) scale(0.9);
  transform-origin: bottom center;
  transition:
    opacity 200ms ease,
    transform 200ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.mascot__bubble::after {
  content: "";
  position: absolute;
  top: 100%;
  left: 50%;
  width: 0.875rem;
  height: 0.875rem;
  border-right: 2px solid var(--color-border);
  border-bottom: 2px solid var(--color-border);
  background-color: var(--color-card);
  transform: translate(-50%, -50%) rotate(45deg);
}

.mascot:hover .mascot__bubble,
.mascot:focus-within .mascot__bubble,
.mascot--talking .mascot__bubble {
  opacity: 1;
  transform: translate(-50%, 0) scale(1);
}

/* Ohne Maus (Handy, Tablet) gibt es kein Hovern – dann den Hinweis immer zeigen */
@media (hover: none) {
  .mascot__bubble {
    opacity: 1;
    transform: translate(-50%, 0) scale(1);
  }
}

.mascot__hint {
  font-family: var(--font-head);
  font-weight: 700;
  color: var(--color-primary);
  white-space: nowrap;
}

.mascot__joke {
  font-size: 0.875rem;
  line-height: 1.5;
  text-wrap: pretty;
}

.mascot__next {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: var(--color-muted-foreground);
}

@media (prefers-reduced-motion: reduce) {
  .mascot__frame,
  .mascot__bubble {
    transition: none;
  }
}
</style>
