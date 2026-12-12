<script setup lang="ts">
import type { Product, ProductSummary } from '#shared/types/catalog'

const { apiBase } = useRuntimeConfig().public
const handle = String(useRoute().params.handle)
const url = `${apiBase}/products/${encodeURIComponent(handle)}`

const [{ data, error }, { data: related }] = await Promise.all([
  useFetch<Product>(url),
  useFetch<ProductSummary[]>(`${url}/related`),
])
const product = data.value
if (!product) throw pageError(error.value)

const { selection, variant } = useVariantSelection(product)
const imageIndex = ref(0)
watch(() => variant.value?.imageIndex, (index) => {
  if (typeof index === 'number') imageIndex.value = index
}, { immediate: true })

usePageSeo({ title: product.title, description: product.description })
</script>

<template>
  <ProductTemplate
    :crumbs="[{ label: 'Home', to: '/' }, { label: 'Shop All', to: SHOP_ALL.to }, { label: product.title }]"
  >
    <template #gallery>
      <ProductGallery v-model="imageIndex" :images="product.images" />
    </template>
    <template #info>
      <ProductInfo v-model:selection="selection" :product="product" :variant="variant" />
    </template>

    <section v-if="related?.length" class="related">
      <h2>You May Also Like</h2>
      <ProductGrid :products="related" layout="row" />
    </section>
    <ProductReviews :product="product" />
  </ProductTemplate>
</template>

<style scoped>
.related { padding: 72px max(var(--gutter), calc((100% - 1336px) / 2)); }
h2 { margin-bottom: 36px; font-size: clamp(30px, 3.4vw, 40px); text-align: center; }
</style>
