<script setup lang="ts">
import type { ContentLink } from '#shared/types/content'

defineProps<{
  heading: string
  paragraphs: string[]
  image: string
  imageAlt: string
  reverse?: boolean
  link?: ContentLink
}>()
</script>

<template>
  <section class="media-split" :class="{ 'is-reverse': reverse }">
    <img :src="image" :alt="imageAlt" loading="lazy">
    <TextBlock :heading="heading" :paragraphs="paragraphs" :link="link" />
  </section>
</template>

<style scoped>
.media-split { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: clamp(32px, 6vw, 88px); }
img { width: 100%; aspect-ratio: 5 / 4; object-fit: cover; }
.is-reverse img { order: 1; }
@media (max-width: 767px) {
  .media-split { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .is-reverse img { order: 0; }
}
</style>
