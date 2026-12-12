<script setup lang="ts">
/** Ürün sayfasının iskeleti: sol yarı gri zeminde galeri, sağ yarı satın alma alanı, altta ek bölümler */
import type { Crumb } from '~/components/molecules/BreadcrumbNav.vue'

defineProps<{ crumbs: Crumb[] }>()
</script>

<template>
  <div>
    <div class="product">
      <div class="product__gallery">
        <BreadcrumbNav :items="crumbs" />
        <slot name="gallery" />
      </div>
      <div class="product__info"><slot name="info" /></div>
    </div>
    <slot />
  </div>
</template>

<style scoped>
.product { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
/* Kenar boşluğu, soldaki sabit "15% off" sekmesinin okların üstüne binmesini önler */
.product__gallery { padding: 24px var(--gutter) 40px; background: var(--color-surface); }
.product__info { padding: 40px clamp(32px, 9.5vw, 180px) 72px; }
@media (max-width: 1100px) {
  .product__info { padding-inline: 32px var(--gutter); }
}
@media (max-width: 860px) {
  .product { grid-template-columns: minmax(0, 1fr); }
  .product__gallery { padding-block: 16px 24px; }
  .product__info { padding: 28px var(--gutter) 56px; }
}
</style>
