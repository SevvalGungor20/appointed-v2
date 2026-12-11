<script setup lang="ts">
import type { ProductListResponse } from '#shared/types/catalog'

const { collection, handles } = defineProps<{
  heading: string
  collection?: string
  handles?: string[]
}>()

const { apiBase } = useRuntimeConfig().public
const { data } = await useFetch<ProductListResponse>(`${apiBase}/products`, {
  query: { collection, handles: handles?.join(','), limit: 8 },
})
</script>

<template>
  <section v-if="data?.items.length">
    <h2>{{ heading }}</h2>
    <ProductGrid :products="data.items" layout="row" />
  </section>
</template>

<style scoped>
h2 { margin-bottom: 32px; font-size: clamp(28px, 3vw, 36px); text-align: center; }
</style>
