<script setup lang="ts">
import type { PostListResponse } from '#shared/types/content'

const INTRO = 'Notes on planning, paper, and a calmer desk.'
usePageSeo({ title: 'Noteworthy', description: INTRO })

const { apiBase } = useRuntimeConfig().public
const route = useRoute()
const category = computed(() => (typeof route.query.category === 'string' ? route.query.category : undefined))

const { data, error } = await useFetch<PostListResponse>(`${apiBase}/posts`, { query: { category } })
if (!data.value) throw pageError(error.value)

const links = computed(() => [
  { label: 'All', to: '/blog', active: !category.value },
  ...(data.value?.categories ?? []).map((name) => ({
    label: name,
    to: { path: '/blog', query: { category: name } },
    active: name === category.value,
  })),
])
// "Hepsi" görünümünde en yeni yazı büyük gösterilir
const featured = computed(() => (category.value ? undefined : data.value?.items[0]))
const posts = computed(() => data.value?.items.filter((p) => p !== featured.value) ?? [])
</script>

<template>
  <div>
    <header>
      <h1>Noteworthy</h1>
      <p>{{ INTRO }}</p>
    </header>
    <NuxtLink v-if="featured" :to="`/blog/${featured.slug}`" class="featured">
      <img :src="featured.image" alt="">
      <div class="featured__text">
        <span class="label-text">{{ featured.category }}</span>
        <h2>{{ featured.title }}</h2>
        <span class="label-text featured__more">Read now <BaseIcon name="arrow-right" :size="16" /></span>
      </div>
    </NuxtLink>
    <SectionNav label="Categories" :links="links" />
    <ul class="posts">
      <li v-for="post in posts" :key="post.slug"><PostCard :post="post" /></li>
    </ul>
    <p v-if="!data?.items.length" class="empty">No posts in this category yet.</p>
  </div>
</template>

<style scoped>
header { padding: 56px 24px 32px; text-align: center; }
h1 { margin-bottom: 12px; font-size: clamp(34px, 3.6vw, 44px); }
header p { font-family: var(--font-heading); font-size: 19px; font-weight: 300; }
.featured { display: grid; grid-template-columns: 1fr 1fr; align-items: center; max-width: 1180px; margin: 0 auto 64px; padding-inline: var(--gutter); }
.featured img { width: 100%; aspect-ratio: 8 / 7; object-fit: cover; }
.featured__text { display: grid; gap: 14px; padding: 32px clamp(24px, 6vw, 96px); }
.featured .label-text { font-size: 11px; }
.featured__more { display: inline-flex; align-items: center; gap: 10px; margin-top: 10px; }
h2 { font-size: clamp(26px, 2.6vw, 34px); }
.posts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 56px 48px; max-width: 1220px; margin-inline: auto; padding: 56px var(--gutter) 112px; }
.empty { padding: 0 24px 112px; text-align: center; }
@media (max-width: 860px) {
  .posts { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 24px; }
}
@media (max-width: 640px) {
  .featured,
  .posts { grid-template-columns: minmax(0, 1fr); }
  .featured__text { padding: 24px 0 0; }
}
</style>
