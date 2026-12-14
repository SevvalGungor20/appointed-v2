<script setup lang="ts">
import type { CartLine } from '#shared/types/cart'

/** Değiştirilemeyen kısa ürün listesi: ödeme ve onay sayfaları */
defineProps<{ lines: CartLine[] }>()
</script>

<template>
  <ul>
    <li v-for="line in lines" :key="line.key">
      <img :src="line.image" alt="" width="56" height="70">
      <div>
        <p class="title">{{ line.title }} × {{ line.quantity }}</p>
        <p v-if="line.options.length" class="muted">{{ lineDetails(line).join(' / ') }}</p>
      </div>
      <span>{{ formatMoney(line.unitPrice * line.quantity) }}</span>
    </li>
  </ul>
</template>

<style scoped>
ul { display: grid; gap: 14px; }
li { display: grid; grid-template-columns: 56px 1fr auto; gap: 14px; align-items: start; font-variant-numeric: lining-nums; }
img { width: 56px; height: 70px; object-fit: contain; background: var(--color-white); }
.title { font-family: var(--font-heading); font-weight: 300; }
.muted { color: var(--color-ink-muted); }
</style>
