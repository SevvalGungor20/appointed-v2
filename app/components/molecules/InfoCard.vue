<script setup lang="ts">
import type { ContentCard } from '#shared/types/content'

defineProps<{
  card: ContentCard
  /** Verilirse kartın üstünde adım numarası çizilir */
  step?: number
}>()
</script>

<template>
  <article class="info-card">
    <img v-if="card.image" :src="card.image" alt="" loading="lazy">
    <span v-if="step" class="info-card__step" aria-hidden="true">{{ step }}</span>
    <h3>{{ card.title }}</h3>
    <p>{{ card.text }}</p>
    <ArrowLink v-if="card.link" :to="card.link.to">
      {{ card.link.label }}<span class="sr-only">: {{ card.title }}</span>
    </ArrowLink>
  </article>
</template>

<style scoped>
.info-card { position: relative; display: grid; justify-items: center; align-content: start; gap: 12px; text-align: center; }
img { width: 100%; margin-bottom: 8px; aspect-ratio: 4 / 5; object-fit: cover; }
.info-card__step {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1px solid currentColor;
  border-radius: 50%;
  font-family: var(--font-heading);
  font-size: 18px;
}
h3 { font-size: 24px; }
p { max-width: 34ch; font-size: 18px; }
</style>
