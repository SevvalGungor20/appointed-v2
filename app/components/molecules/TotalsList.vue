<script setup lang="ts">
import type { OrderTotals } from '#shared/types/order'

defineProps<{ totals: OrderTotals }>()
</script>

<template>
  <dl>
    <div><dt>Subtotal</dt><dd>{{ formatMoney(totals.subtotal) }}</dd></div>
    <div v-if="totals.discount"><dt>Discount</dt><dd>−{{ formatMoney(totals.discount) }}</dd></div>
    <div><dt>Shipping</dt><dd>{{ totals.shipping ? formatMoney(totals.shipping) : 'Free' }}</dd></div>
    <div><dt>Estimated tax</dt><dd>{{ formatMoney(totals.tax) }}</dd></div>
    <div class="total"><dt>Total</dt><dd>{{ formatMoney(totals.total) }} USD</dd></div>
  </dl>
</template>

<style scoped>
dl { display: grid; gap: 8px; margin: 0; }
dl div { display: flex; justify-content: space-between; }
dd { margin: 0; font-variant-numeric: lining-nums; }
.total { margin-top: 8px; padding-top: 14px; border-top: 1px solid var(--color-border); font-size: 20px; font-weight: 600; }
</style>
