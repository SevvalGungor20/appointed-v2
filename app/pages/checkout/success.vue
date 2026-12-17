<script setup lang="ts">
definePageMeta({ layout: 'checkout' })
useSeoMeta({ title: 'Order confirmed', robots: 'noindex' })

const { lastOrder: order, saveStatus } = useOrderStore()
</script>

<template>
  <SummaryTemplate v-if="order" :title="`Thank you, ${order.customer.firstName}`">
    <div class="details">
      <p>Order <strong>{{ order.number }}</strong> is confirmed. This is a demo, so no payment was taken and no email was sent.</p>
      <p v-if="saveStatus === 'saved'">
        It's saved to <NuxtLink :to="`/account/orders/${order.number}`">your account</NuxtLink>.
      </p>
      <p v-else-if="saveStatus === 'failed'" role="alert">It could not be saved to your account.</p>
      <div>
        <h2>{{ needsShipping(order.lines) ? 'Shipping to' : 'Billing address' }}</h2>
        <AddressBlock :address="order.customer" />
      </div>
      <BaseButton :to="SHOP_ALL.to">Continue shopping</BaseButton>
    </div>
    <template #summary>
      <OrderLines :lines="order.lines" />
      <TotalsList :totals="order.totals" />
    </template>
  </SummaryTemplate>

  <EmptyState v-else title="No recent order" text="Order details are only shown right after checkout." />
</template>

<style scoped>
.details { display: grid; justify-items: start; gap: 28px; font-size: 18px; }
h2 { margin-bottom: 8px; font-size: 24px; }
p a { text-decoration: underline; text-underline-offset: 4px; }
</style>
