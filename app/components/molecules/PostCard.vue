<script setup lang="ts">
import type { PostSummary } from '#shared/types/content'

defineProps<{ post: PostSummary }>()
</script>

<template>
  <NuxtLink :to="`/blog/${post.slug}`" class="post-card">
    <img :src="post.image" alt="" loading="lazy">
    <span class="label-text">{{ post.category }}</span>
    <h3>{{ post.title }}</h3>
    <p>{{ post.excerpt }}</p>
  </NuxtLink>
</template>

<style scoped>
.post-card { display: grid; align-content: start; gap: 10px; }
img { width: 100%; margin-bottom: 8px; aspect-ratio: 11 / 10; object-fit: cover; }
.label-text { color: var(--color-ink-muted); font-size: 11px; }
h3 { font-size: 23px; }
.post-card:hover h3 { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; }
p { font-size: 17px; }
</style>
