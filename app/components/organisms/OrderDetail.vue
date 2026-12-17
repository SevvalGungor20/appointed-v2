<script setup lang="ts">
import type { Order } from '#shared/types/order'

const { order } = defineProps<{ order: Order }>()

const shippable = computed(() => needsShipping(order.lines))
const method = computed(() => SHIPPING_METHODS.find((m) => m.id === order.shippingMethod))
</script>

<template>
  <div class="detail">
    <section>
      <h2>Items</h2>
      <OrderLines :lines="order.lines" />
    </section>
    <div class="detail__side">
      <section>
        <h2>{{ shippable ? 'Shipping to' : 'Billing address' }}</h2>
        <AddressBlock :address="order.customer" />
        <p>{{ order.customer.email }}</p>
      </section>
      <section v-if="shippable && method">
        <h2>Shipping method</h2>
        <p>{{ method.label }} ({{ method.note }})</p>
      </section>
      <section>
        <h2>Summary</h2>
        <TotalsList :totals="order.totals" />
      </section>
    </div>
  </div>
</template>

<style scoped>
.detail { display: grid; grid-template-columns: minmax(0, 1fr) minmax(240px, 300px); align-items: start; gap: 40px clamp(28px, 5vw, 64px); }
.detail__side { display: grid; gap: 28px; padding: 24px; background: var(--color-surface); }
h2 { margin-bottom: 14px; font-size: 22px; }
@media (max-width: 1000px) {
  .detail { grid-template-columns: minmax(0, 1fr); }
}
</style>
