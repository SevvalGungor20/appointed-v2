<script setup lang="ts">
import type { PostResponse } from '#shared/types/content'

const { apiBase } = useRuntimeConfig().public
const slug = encodeURIComponent(String(useRoute().params.slug))
const { data, error } = await useFetch<PostResponse>(`${apiBase}/posts/${slug}`)
const post = data.value
if (!post) throw pageError(error.value)

usePageSeo({ title: post.title, description: post.excerpt, type: 'article' })

// Saat dilimi sabit: yoksa sunucu ve tarayıcı farklı gün yazabilirdi
const date = new Date(post.publishedAt).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })
</script>

<template>
  <article>
    <ContentTemplate :title="post.title" :eyebrow="`${post.category} · ${date}`" :intro="post.excerpt" :image="post.image">
      <ContentBlocks :blocks="post.blocks" />
      <section class="related">
        <h2>Keep Reading</h2>
        <ul><li v-for="item in post.related" :key="item.slug"><PostCard :post="item" /></li></ul>
      </section>
    </ContentTemplate>
  </article>
</template>

<style scoped>
.related { max-width: 1180px; margin: 96px auto 0; padding-top: 56px; border-top: 1px solid var(--color-border); }
h2 { margin-bottom: 36px; font-size: clamp(28px, 3vw, 36px); text-align: center; }
ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px 32px; }
@media (max-width: 640px) { ul { grid-template-columns: minmax(0, 1fr); } }
</style>
