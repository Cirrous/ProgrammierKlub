<template lang="pug">
form.form(novalidate @submit.prevent="handleSubmit")
  .field
    label.field__label(for="name") Name
    input.input#name(v-model="name" name="name" autocomplete="name" required)

  .field
    label.field__label(for="email") E-Mail-Adresse
    input.input#email(v-model="email" name="email" type="email" autocomplete="email" required)
    p.field__description
      | Für Rückfragen zu Workshops eurer Kinder gerne die E-Mail-Adresse der
      | Erziehungsberechtigten angeben.

  .field
    label.field__label(for="message") Nachricht
    textarea.textarea#message(v-model="message" name="message" rows="5" required)

  .form-check
    input.checkbox#consent(v-model="consent" type="checkbox" required)
    label(for="consent")
      | Ich bin einverstanden, dass meine Angaben zur Beantwortung dieser Anfrage genutzt
      | werden (siehe
      |
      NuxtLink(to="/datenschutz") Datenschutzerklärung
      | ).

  button.btn.btn--lg(type="submit")
    AppIcon(name="mail")
    | Nachricht senden
</template>

<script setup lang="ts">
const toast = useToast();

const name = ref("");
const email = ref("");
const message = ref("");
const consent = ref(false);

function handleSubmit() {
  if (!consent.value) {
    toast.error("Bitte bestätigt, dass wir euch antworten dürfen.");
    return;
  }

  const subject = `Kontaktanfrage von ${name.value}`;
  const body = `${message.value}\n\n---\n${name.value}\n${email.value}`;
  const mailto = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;

  toast.success("Euer E-Mail-Programm öffnet sich gleich mit der ausgefüllten Nachricht.");
  window.location.href = mailto;
}
</script>
