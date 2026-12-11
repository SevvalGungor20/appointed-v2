<script setup lang="ts">
import type { ProductSummary } from '#shared/types/catalog'

/** Ürün kartlarını favori ve sepet store'larına bağlar; kartın kendisi store bilmez. */
const { layout = 'catalog' } = defineProps<{
  products: ProductSummary[]
  /** catalog: tam genişlik, compact: 3 sütun, row: yatay kaydırılan tek satır */
  layout?: 'catalog' | 'compact' | 'row'
}>()

const wishlist = useWishlistStore()
const { toggleWish, quickAdd } = useProductActions()
</script>

<template>
  <ul class="grid" :class="`grid--${layout}`">
    <li v-for="product in products" :key="product.id">
      <ProductCard
        :product="product"
        :wished="wishlist.has(product.handle)"
        :simple="layout === 'compact'"
        @toggle-wish="toggleWish"
        @quick-add="quickAdd"
      />
    </li>
  </ul>
</template>

<style scoped>
.grid { display: grid; gap: 40px 24px; }
.grid--catalog { grid-template-columns: repeat(auto-fill, minmax(max(260px, 22%), 1fr)); }
.grid--compact { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px 16px; }
.grid--row {
  grid-auto-columns: minmax(230px, 22%);
  grid-auto-flow: column;
  overflow-x: auto;
  padding-bottom: 16px;
  scroll-snap-type: x proximity;
}
.grid--row li { scroll-snap-align: start; }
@media (max-width: 640px) {
  .grid--catalog,
  .grid--compact { grid-template-columns: 1fr 1fr; gap: 28px 12px; }
}
</style>
