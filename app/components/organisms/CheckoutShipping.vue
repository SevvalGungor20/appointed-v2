<script setup lang="ts">
import type { ShippingMethodId } from '#shared/types/order'

const method = defineModel<ShippingMethodId>({ required: true })
defineProps<{ subtotal: number }>()
const emit = defineEmits<{ next: [] }>()

const priceLabel = (id: ShippingMethodId, subtotal: number) => {
  const price = shippingPrice(id, subtotal)
  return price ? formatMoney(price) : 'Free'
}
</script>

<template>
  <FormShell submit-label="Continue" @submit="emit('next')">
    <h2 id="shipping-heading">Shipping method</h2>
    <div role="radiogroup" aria-labelledby="shipping-heading">
      <BaseRadio v-for="option in SHIPPING_METHODS" :key="option.id" v-model="method" name="shipping" :value="option.id">
        <span>{{ option.label }} <small>{{ option.note }}</small></span>
        <span>{{ priceLabel(option.id, subtotal) }}</span>
      </BaseRadio>
    </div>
  </FormShell>
</template>

<style scoped>
h2 { margin-bottom: 4px; font-size: 24px; }
small { margin-left: 6px; font-size: 14px; color: var(--color-ink-muted); }
.form :deep(.btn) { margin-top: 12px; }
</style>
