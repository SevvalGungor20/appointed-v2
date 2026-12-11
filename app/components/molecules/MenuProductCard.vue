<script setup lang="ts">
import type { MenuProduct } from '#shared/types/catalog'

defineProps<{ product: MenuProduct }>()
</script>

<template>
  <NuxtLink :to="`/products/${product.handle}`" class="menu-product">
    <img :src="product.image.src" alt="" :width="product.image.width" :height="product.image.height">
    <span>{{ product.title }}</span>
  </NuxtLink>
</template>

<style scoped>
.menu-product {
  display: grid;
  gap: 12px;
  justify-items: center;
  text-align: center;
  font-family: var(--font-heading);
  font-weight: 300;
}
img {
  width: 100%;
  height: 190px;
  object-fit: contain;
  transition: scale var(--t-base) var(--ease);
}
.menu-product:hover img { scale: 1.04; }
</style>
