<template lang="pug">
.toaster(aria-live="polite" role="status")
  TransitionGroup(name="toast")
    .toast(v-for="toast in toasts" :key="toast.id" :class="`toast--${toast.type}`")
      AppIcon(:name="toast.type === 'success' ? 'check' : 'triangle-alert'")
      p {{ toast.message }}
      button.toast__close(type="button" aria-label="Schließen" @click="dismiss(toast.id)")
        AppIcon.icon-sm(name="x")
</template>

<script setup lang="ts">
const { toasts, dismiss } = useToast();
</script>

<style scoped>
.toaster {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: min(22rem, calc(100vw - 2rem));
}

.toast {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-sm);
  background-color: var(--color-card);
  color: var(--color-card-foreground);
  box-shadow: var(--shadow-md);
  font-size: 0.875rem;
}

.toast > .app-icon {
  margin-top: 0.125rem;
}

.toast p {
  flex: 1;
}

.toast--success > .app-icon {
  color: #15803d;
}

.toast--error > .app-icon {
  color: var(--color-destructive);
}

.toast__close {
  padding: 0.125rem;
  border: 0;
  background: none;
  cursor: var(--cursor-pointer);
  opacity: 0.6;
}

.toast__close:hover {
  opacity: 1;
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity var(--transition-base),
    transform var(--transition-base);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(0.5rem);
}
</style>
