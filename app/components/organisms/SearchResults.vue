<script setup lang="ts">
import type { ProductListResponse, SuggestionResponse } from '#shared/types/catalog'

/** Yazdıkça ürün, koleksiyon ve marka önerir; arama boşken en çok satanları gösterir. */
const { query } = defineProps<{ query: string }>()

const { apiBase } = useRuntimeConfig().public
const { data, status, error } = useAsyncData(
  () => `suggestions-${query}`,
  async (): Promise<SuggestionResponse> => {
    if (query) return $fetch<SuggestionResponse>(`${apiBase}/suggestions`, { query: { q: query, limit: 4 } })
    const { items, total } = await $fetch<ProductListResponse>(`${apiBase}/products`, {
      query: { collection: 'best-sellers', limit: 4 },
    })
    return { products: items, total, links: [] }
  },
  { server: false, lazy: true },
)
</script>

<template>
  <div class="results" :aria-busy="status === 'pending'">
    <p role="status">
      <template v-if="error">Search is unavailable right now. Please try again.</template>
      <template v-else-if="!data">Loading…</template>
      <template v-else-if="!query">Popular right now</template>
      <template v-else-if="data.total">{{ data.total }} result{{ data.total === 1 ? '' : 's' }}</template>
      <template v-else>No results for “{{ query }}”</template>
    </p>
    <ul v-if="data?.links.length" class="results__links">
      <li v-for="link in data.links" :key="link.to"><NuxtLink :to="link.to">{{ link.label }}</NuxtLink></li>
    </ul>
    <div v-if="data && !error" class="results__grid">
      <MenuProductCard v-for="product in data.products" :key="product.id" :product="product" />
    </div>
    <NuxtLink
      v-if="query && data && data.total > data.products.length"
      :to="{ path: '/search', query: { q: query } }"
      class="results__all"
    >
      View all results
    </NuxtLink>
  </div>
</template>

<style scoped>
.results { margin-top: 12px; }
.results :deep(img) { height: 120px; }
.results > p { color: var(--color-ink-muted); }
.results__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-top: 16px;
}
.results__links { display: flex; flex-wrap: wrap; gap: 4px 20px; margin-top: 10px; }
.results__links a { display: block; padding: 4px 0; text-decoration: underline; text-underline-offset: 4px; }
.results__all {
  display: block;
  width: fit-content;
  margin: 24px auto 0;
  text-decoration: underline;
  text-underline-offset: 4px;
}
@media (max-width: 640px) {
  .results__grid { grid-template-columns: 1fr 1fr; }
}
</style>
