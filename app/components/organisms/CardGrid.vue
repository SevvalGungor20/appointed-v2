<script setup lang="ts">
import type { ContentCard } from '#shared/types/content'

defineProps<{
  heading?: string
  items: ContentCard[]
  numbered?: boolean
}>()
</script>

<template>
  <section>
    <h2 v-if="heading">{{ heading }}</h2>
    <ul :style="{ '--columns': Math.min(items.length, 4) }">
      <li v-for="(card, i) in items" :key="card.title"><InfoCard :card="card" :step="numbered ? i + 1 : undefined" /></li>
    </ul>
  </section>
</template>

<style scoped>
h2 { margin-bottom: 40px; font-size: clamp(28px, 3vw, 36px); text-align: center; }
ul { display: grid; grid-template-columns: repeat(var(--columns), minmax(0, 1fr)); gap: 40px 32px; }
@media (max-width: 767px) {
  ul { grid-template-columns: minmax(0, 1fr); }
}
</style>
