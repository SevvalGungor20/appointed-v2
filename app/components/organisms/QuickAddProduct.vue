<script setup lang="ts">
import type { Product } from '#shared/types/catalog'

const { product } = defineProps<{ product: Product }>()
const { selection, variant, image } = useVariantSelection(() => product)
</script>

<template>
  <div class="quick">
    <div class="quick__media">
      <img v-if="image" :src="image.src" :alt="image.alt" :width="image.width" :height="image.height">
    </div>
    <div class="quick__info">
      <h2>{{ product.title }}</h2>
      <PriceTag v-if="variant" :amount="variant.price" size="large" />
      <VariantForm v-model="selection" :product="product" :variant="variant" />
      <NuxtLink :to="`/products/${product.handle}`">View full details</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.quick { display: grid; grid-template-columns: 1fr 1fr; }
.quick__media { background: var(--color-surface); }
.quick__media img { width: 100%; height: 100%; object-fit: contain; }
.quick__info { display: grid; align-content: center; gap: 16px; padding: 56px 32px 32px; }
h2 { font-size: 28px; }
.quick__info > a { text-decoration: underline; text-underline-offset: 4px; }
@media (max-width: 640px) {
  .quick { grid-template-columns: 1fr; }
  .quick__media img { height: 220px; }
  .quick__info { padding: 24px 20px; }
}
</style>
