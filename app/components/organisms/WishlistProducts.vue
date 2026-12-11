<script setup lang="ts">
import type { ProductListResponse } from '#shared/types/catalog'

const wishlist = useWishlistStore()
const { apiBase } = useRuntimeConfig().public

const { data, error } = useFetch<ProductListResponse>(`${apiBase}/products`, {
  // Son eklenen önce
  query: computed(() => ({ handles: wishlist.handles.toReversed().join(','), limit: 60 })),
  server: false,
  lazy: true,
})
// Kalbi kaldırılan ürün, yeni yanıt beklenmeden listeden düşer
const products = computed(() => data.value?.items.filter((p) => wishlist.has(p.handle)) ?? [])
</script>

<template>
  <p v-if="error" role="alert">Your wishlist could not be loaded. Please try again.</p>
  <BaseSpinner v-else-if="!data" label="Loading your wishlist…" />
  <ProductGrid v-else :products="products" />
</template>

<style scoped>
p { text-align: center; }
</style>
