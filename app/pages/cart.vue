<script setup lang="ts">
const cart = useCartStore()
const invalidCode = ref(false)

const totals = computed(() => calculateTotals({
  subtotal: cart.subtotal,
  discountCode: cart.discountCode,
  shippingMethod: 'standard',
  shippable: cart.shippable,
}))

useSeoMeta({ title: 'Your Bag', robots: 'noindex' })
</script>

<template>
  <BaseSpinner v-if="!cart.restored" class="state" label="Loading your bag…" />
  <EmptyState v-else-if="!cart.lines.length" title="Your bag is empty" />

  <SummaryTemplate v-else title="Your Bag">
    <FreeShippingBar v-if="cart.shippable" :remaining="cart.freeShippingRemaining" :threshold="FREE_SHIPPING_THRESHOLD" />
    <ul>
      <CartLineItem
        v-for="line in cart.lines"
        :key="line.key"
        :line="line"
        @update-quantity="cart.setQuantity(line.key, $event)"
        @remove="cart.remove(line.key)"
      />
    </ul>
    <template #summary>
      <DiscountForm
        :applied="cart.discountCode"
        :invalid="invalidCode"
        @apply="invalidCode = !cart.applyDiscount($event)"
        @remove="cart.removeDiscount"
      />
      <TotalsList :totals="totals" />
      <BaseButton full to="/checkout">Checkout</BaseButton>
    </template>
  </SummaryTemplate>
</template>

<style scoped>
.state { padding: 120px 24px; }
</style>
