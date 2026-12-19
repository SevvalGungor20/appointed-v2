<script setup lang="ts">
import type { ProductSummary } from '#shared/types/catalog'

defineProps<{
  title: string
  text: string
  image: string
  to: string
  gridTitle: string
  gridTo: string
  products: ProductSummary[]
}>()
</script>

<template>
  <section class="featured">
    <div class="featured__banner">
      <img :src="image" alt="" loading="lazy">
      <div class="featured__content">
        <h2>{{ title }}</h2>
        <p>{{ text }}</p>
        <BaseButton variant="outline-light" :to="to">Shop now</BaseButton>
      </div>
    </div>
    <div>
      <div class="featured__header">
        <h2>{{ gridTitle }}</h2>
        <ArrowLink :to="gridTo">View all</ArrowLink>
      </div>
      <ProductGrid :products="products" layout="compact" />
    </div>
  </section>
</template>

<style scoped>
.featured {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  max-width: 1384px;
  margin-inline: auto;
  padding: 0 var(--gutter) 80px;
}
.featured__banner { position: relative; display: grid; min-height: 560px; overflow: hidden; }
.featured__banner img { position: absolute; width: 100%; height: 100%; object-fit: cover; }
.featured__banner::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(transparent 35%, rgb(26 25 25 / 0.6));
}
.featured__content {
  position: relative;
  z-index: 1;
  align-self: end;
  max-width: 460px;
  padding: 40px;
  color: var(--color-white);
}
.featured__content h2 { font-size: clamp(28px, 2.5vw, 36px); }
.featured__content p { margin: 14px 0 22px; font-size: 18px; font-weight: 500; }
.featured__header { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 20px; }
.featured__header h2 { font-size: clamp(28px, 2.4vw, 35px); }
@media (max-width: 989px) {
  .featured { grid-template-columns: 1fr; padding-bottom: 56px; }
  .featured__banner { min-height: 440px; }
  .featured__content { padding: 24px; }
}
</style>
