<script setup lang="ts">
import type { ContentLink } from '#shared/types/content'

defineProps<{
  heading?: string
  paragraphs: string[]
  link?: ContentLink
}>()
</script>

<template>
  <section class="text-block">
    <h2 v-if="heading">{{ heading }}</h2>
    <p v-for="paragraph in paragraphs" :key="paragraph">{{ paragraph }}</p>
    <ArrowLink v-if="link" :to="link.to">{{ link.label }}</ArrowLink>
  </section>
</template>

<style scoped>
.text-block { display: grid; justify-items: start; gap: 16px; }
h2 { font-size: clamp(24px, 2.4vw, 30px); }
p { font-size: 19px; line-height: 1.5; }
</style>
