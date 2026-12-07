<script setup lang="ts">
import type { BrandSummary } from '#shared/types/catalog'

defineProps<{ brand: BrandSummary }>()
</script>

<template>
  <NuxtLink :to="`/brands/${brand.handle}`" class="brand">
    <h2>{{ brand.name }}</h2>
    <p>{{ brand.description }}</p>
    <span class="label-text">{{ brand.productCount }} product{{ brand.productCount === 1 ? '' : 's' }}</span>
  </NuxtLink>
</template>

<style scoped>
.brand { display: grid; align-content: start; gap: 10px; height: 100%; padding: 28px; background: var(--color-surface); }
.brand:hover h2 { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px; }
h2 { font-size: 26px; }
span { font-size: 11px; color: var(--color-ink-muted); }
</style>
