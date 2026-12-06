<script setup lang="ts">
import type { Cents } from '#shared/types/catalog'

const { from = false, size = 'small' } = defineProps<{
  amount: Cents
  /** Seçime göre fiyat değişiyorsa başına "From" yazar */
  from?: boolean
  size?: 'small' | 'large'
}>()
</script>

<template>
  <span class="price label-text" :class="`price--${size}`">
    <template v-if="from">From </template>{{ formatMoney(amount) }} USD
  </span>
</template>

<style scoped>
.price { white-space: nowrap; }
.price--small { font-size: 10px; color: var(--color-ink-muted); }
.price--large { font-size: 13px; }
</style>
