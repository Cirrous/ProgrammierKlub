<template lang="pug">
PageHero(title="Über uns" size="md")
  | {{ siteConfig.name }} bringt Kindern und Jugendlichen das Programmieren näher – kostenlos,
  | praxisnah und mit jeder Menge Spaß.

section.section
  .container.container--sm
    .panel.motto
      p.motto__label Unser Motto
      h2.title-lg.title-lg--grow
        span.text-primary Kreieren
        |
        | statt Konsumieren
      p.text-muted
        | Wir sind der Meinung: In unserer heutigen digitalen Welt sind Kinder und Jugendliche
        | oft reine Konsumenten von Medien. Unsere Idee ist es, den Kindern die Möglichkeit zu
        | geben, nicht nur zu konsumieren, sondern auch zu erschaffen und dabei eigene
        | Fähigkeiten zu erwerben.

section.section.team
  .container
    .section-head
      h2.title-md Unser Team
      p.text-muted Diese Mentor:innen begleiten euch durch die Workshops.
    .grid.grid--sm-3
      MentorCard(
        v-for="(mentor, index) in mentors"
        :key="mentor.name"
        :mentor="mentor"
        :color="avatarColors[index % avatarColors.length]"
      )

section.section.mission
  .container.container--sm
    h2.title-md.mission__title Unsere Mission
    .stack.text-muted
      p
        | Programmieren gehört heute zu den wichtigsten Zukunftskompetenzen – trotzdem haben
        | längst nicht alle Kinder und Jugendlichen die Möglichkeit, es kennenzulernen. Genau
        | hier setzt der {{ siteConfig.name }} an: Wir bieten kostenlose Workshops für alle von
        | {{ siteConfig.ageRange.min }} bis {{ siteConfig.ageRange.max }} Jahren, unabhängig von
        | Vorwissen oder Ausstattung zuhause.
      p
        | Unser Team besteht aus ehrenamtlichen Mentor:innen mit Erfahrung in der
        | Softwareentwicklung, die ihr Wissen weitergeben möchten. In kleinen Gruppen und mit
        | praxisnahen Projekten – vom ersten Scratch-Spiel bis zur eigenen Website – begleiten
        | wir Kinder und Jugendliche bei ihren ersten Schritten im Code.

section.section.section--muted.section--bordered
  .container
    .section-head
      h2.title-md Wofür wir stehen
    .grid.grid--sm-2
      .panel.value(v-for="value in values" :key="value.title")
        span.icon-circle
          AppIcon.icon-lg(:name="value.icon")
        div
          h3.value__title {{ value.title }}
          p.text-sm.text-muted {{ value.description }}

section.section
  .container.container--sm.text-center
    AppIcon.icon-3xl.text-primary.mx-auto.mentor__icon(name="users")
    h2.title-md Mach mit als Mentor:in
    p.text-muted.mentor__text
      | Du hast Erfahrung im Programmieren und Lust, dein Wissen an die nächste Generation
      | weiterzugeben? Wir freuen uns immer über neue ehrenamtliche Mentor:innen.
    NuxtLink.btn.btn--lg.mentor__button(to="/kontakt") Kontakt aufnehmen
</template>

<script setup lang="ts">
import type { IconName } from "~/utils/icons";

useSeoMeta({
  title: "Über uns",
  description:
    "Der ProgrammierKlub ermöglicht Kindern und Jugendlichen einen kostenlosen, niedrigschwelligen Einstieg ins Programmieren – ehrenamtlich und mit viel Freude an der Wissensvermittlung.",
});

const avatarColors = ["primary", "secondary", "accent"] as const;

const values: { title: string; description: string; icon: IconName }[] = [
  {
    title: "Zugänglich für alle",
    description:
      "Kostenlose Workshops ohne Vorkenntnisse, damit finanzielle oder technische Hürden niemanden ausschließen.",
    icon: "heart-handshake",
  },
  {
    title: "Kindgerecht vermittelt",
    description:
      "Wir erklären Konzepte altersgerecht, mit viel Geduld und ohne erhobenen Zeigefinger.",
    icon: "lightbulb",
  },
  {
    title: "Sicher & betreut",
    description:
      "Kleine Gruppen und feste Ansprechpersonen sorgen für eine geschützte Lernumgebung.",
    icon: "shield-check",
  },
  {
    title: "Vom Fach",
    description:
      "Unsere Mentor:innen bringen echte Praxiserfahrung aus der Softwareentwicklung mit.",
    icon: "graduation-cap",
  },
];
</script>

<style scoped>
/* Team und Mission folgen direkt auf den vorherigen hellen Abschnitt,
   dessen Abstand nach unten reicht schon */
.team,
.mission {
  padding-top: 0;
}

.motto {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 2rem 1.5rem;
  text-align: center;
}

@media (min-width: 640px) {
  .motto {
    padding: 2.5rem 3rem;
  }
}

.motto__label {
  padding: 0.125rem 0.75rem;
  border: 2px solid var(--color-border);
  border-radius: 999px;
  background-color: var(--color-accent);
  color: var(--color-accent-foreground);
  font-family: var(--font-head);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.mission__title {
  margin-bottom: 1rem;
}

.value {
  display: flex;
  gap: 1rem;
}

.value__title {
  margin-bottom: 0.25rem;
  font-size: 1rem;
}

.mentor__icon {
  margin-bottom: 1rem;
}

.mentor__text {
  max-width: 36rem;
  margin: 0.75rem auto 0;
}

.mentor__button {
  margin-top: 1.5rem;
}
</style>
