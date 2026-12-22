<template lang="pug">
//- Hero
section.section--muted
  .container.section.hero
    .stack(style="--stack-gap: 1.5rem")
      span.badge.badge--lg
        AppIcon(name="sparkles")
        | Kostenlos für Kinder & Jugendliche
      h1.title-xl
        | Programmieren lernen,
        |
        span.text-primary Spaß haben
      p.lead.hero__lead
        | {{ siteConfig.tagline }} von {{ siteConfig.ageRange.min }} bis {{ siteConfig.ageRange.max }}
        | Jahren.
      .cluster
        NuxtLink.btn.btn--lg(to="/workshops#tickets")
          AppIcon(name="ticket")
          | Tickets sichern
        NuxtLink.btn.btn--lg.btn--outline(to="/workshops")
          | Workshops entdecken
          AppIcon(name="arrow-right")

    .hero__image
      .hero__frame
        img.hero__logo--light(
          src="@/assets/logos/Logo.png"
          alt="ProgrammierKlub-Maskottchen tippt fröhlich am Laptop"
          width="1162"
          height="1158"
        )
        img.hero__logo--dark(
          src="@/assets/logos/Logo_Dark2.png"
          alt="ProgrammierKlub-Maskottchen tippt fröhlich am Laptop"
          width="1162"
          height="1158"
        )

//- So funktioniert's
section.section
  .container
    .section-head
      h2.title-lg So funktioniert's
      p.text-muted In drei Schritten von der Idee zum eigenen Workshop-Platz.
    .grid.grid--sm-3
      .panel.step(v-for="(step, index) in steps" :key="step.title")
        span.icon-circle.icon-circle--primary.step__icon
          AppIcon.icon-lg(:name="step.icon")
        span.step__number.text-muted 0{{ index + 1 }}
        h3.title-sm {{ step.title }}
        p.text-sm.text-muted {{ step.description }}

//- Workshops
section.section.section--secondary
  .container
    .section-head
      AppIcon.icon-2xl(name="calendar-days")
      h2.title-lg Unsere Workshops
      p.text-soft
        | Für jede Altersstufe von {{ siteConfig.ageRange.min }} bis {{ siteConfig.ageRange.max }}
        | Jahren der passende Einstieg.
    .grid.grid--sm-2.grid--lg-4
      WorkshopCard(v-for="workshop in workshops" :key="workshop.slug" :workshop="workshop")
    .text-center.more
      NuxtLink.btn(to="/workshops")
        | Alle Workshops ansehen
        AppIcon(name="arrow-right")

//- Warum
section.section
  .container
    .section-head
      h2.title-lg Warum der ProgrammierKlub?
    .grid.grid--sm-3
      .text-center(v-for="point in trustPoints" :key="point.title")
        span.icon-circle.icon-circle--lg.mx-auto.trust__icon
          AppIcon.icon-xl(:name="point.icon")
        h3.title-sm {{ point.title }}
        p.text-sm.text-muted {{ point.description }}

//- FAQ
section.section
  .container.container--sm
    .section-head
      h2.title-lg Häufige Fragen
    .accordion
      details.accordion__item(v-for="faq in faqs" :key="faq.question" name="faq")
        summary.accordion__trigger
          | {{ faq.question }}
          AppIcon.accordion__icon(name="chevron-down")
        .accordion__content {{ faq.answer }}

//- Call to Action
section.section.section--primary
  .container.stack.cta
    h2.title-lg.title-lg--grow Bereit, den ersten Code zu schreiben?
    p.text-soft Sichert jetzt ein kostenloses Ticket für den nächsten Workshop.
    NuxtLink.btn.btn--lg.btn--secondary(to="/workshops#tickets")
      AppIcon(name="ticket")
      | Zu den Tickets
</template>

<script setup lang="ts">
import type { IconName } from "~/utils/icons";

type Point = { title: string; description: string; icon: IconName };

const steps: Point[] = [
  {
    title: "Workshop aussuchen",
    description:
      "Auf der Workshops-Seite findet ihr das passende Thema für das Alter eures Kindes.",
    icon: "graduation-cap",
  },
  {
    title: "Ticket über Pretix sichern",
    description:
      "Alle Termine und freien Plätze seht ihr direkt in unserem Ticket-Shop – kostenlos, aber mit Anmeldung.",
    icon: "ticket",
  },
  {
    title: "Vorbeikommen & loslegen",
    description: "Laptops stellen wir – mitbringen müssen die Teilnehmenden nur Neugier.",
    icon: "sparkles",
  },
];

const trustPoints: Point[] = [
  {
    title: "Kostenlos",
    description: "Alle Workshops sind für Kinder und Jugendliche kostenfrei.",
    icon: "heart-handshake",
  },
  {
    title: "Erfahrene Mentor:innen",
    description:
      "Unser Team hat selbst Erfahrung in der Softwareentwicklung und Freude an der Wissensvermittlung.",
    icon: "users",
  },
  {
    title: "Kleine Gruppen",
    description: "So bleibt Zeit für individuelle Fragen und echtes Verständnis.",
    icon: "shield-check",
  },
];

const faqs = [
  {
    question: "Was kosten die Workshops?",
    answer:
      "Nichts – alle Workshops des ProgrammierKlubs sind für Kinder und Jugendliche kostenlos. Über Pretix ist trotzdem eine Anmeldung nötig, damit wir genug Plätze und Betreuung einplanen können.",
  },
  {
    question: "Braucht mein Kind Vorkenntnisse?",
    answer:
      "Nein. Für jede Altersgruppe gibt es passende Einstiegs-Workshops. Wer schon Erfahrung hat, findet bei uns auch fortgeschrittene Themen.",
  },
  {
    question: "Was müssen die Teilnehmenden mitbringen?",
    answer:
      "Nur gute Laune und Neugier. Laptops und alles weitere Material stellen wir vor Ort zur Verfügung.",
  },
  {
    question: "Wie melde ich mein Kind an?",
    answer:
      "Über den Button „Tickets sichern“ gelangt ihr zu unserem Pretix-Ticketshop. Dort wählt ihr den gewünschten Termin und sichert ein kostenloses Ticket.",
  },
];
</script>

<style scoped>
/* Hero füllt den Bildschirm unter dem Header (je 2px Rand oben und unten abgezogen) */
.hero {
  display: grid;
  align-content: center;
  align-items: center;
  gap: 2.5rem;
  min-height: calc(100svh - var(--header-height) - 4px);
}

@media (min-width: 768px) {
  .hero {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding-block: 6rem;
  }
}

.hero__lead {
  max-width: 32rem;
}

.hero__image {
  position: relative;
  width: 85%;
  max-width: 24rem;
  margin: 1rem auto;
}

@media (min-width: 768px) {
  .hero__image {
    width: 100%;
  }
}

/* Leicht schräges Rechteck mit hartem Schatten */
.hero__frame {
  padding: 8%;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-xl);
  background-color: var(--color-card);
  box-shadow: var(--shadow-xl);
  transform: rotate(-3deg);
  transition: transform var(--transition-base);
}

.hero__image:hover .hero__frame {
  transform: rotate(-1deg);
}

@media (prefers-reduced-motion: reduce) {
  .hero__frame {
    transition: none;
  }
}

.hero__frame img {
  width: 100%;
  height: auto;
}

.hero__image .hero__logo--dark {
  display: none;
}

:global(.dark) .hero__image .hero__logo--light {
  display: none;
}

:global(.dark) .hero__image .hero__logo--dark {
  display: block;
}

.step {
  position: relative;
}

.step__icon {
  margin-bottom: 1rem;
}

.step__number {
  position: absolute;
  top: 1rem;
  right: 1rem;
  font-family: var(--font-head);
  font-size: 0.875rem;
}

.step h3,
.trust__icon {
  margin-bottom: 0.25rem;
}

.trust__icon {
  margin-bottom: 1rem;
}

.more {
  margin-top: 2.5rem;
}

.cta {
  align-items: center;
  gap: 1.5rem;
  text-align: center;
}

.cta p {
  max-width: 36rem;
}
</style>
