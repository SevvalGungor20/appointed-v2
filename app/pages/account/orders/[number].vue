<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const number = String(useRoute().params.number)
useSeoMeta({ title: `Order ${number}`, robots: 'noindex' })

const { data: order, status, refresh } = useOrder(number)
</script>

<template>
  <AccountTemplate :title="`Order ${number}`" :text="order ? `Placed on ${formatDate(order.createdAt)}` : undefined">
    <template #actions>
      <BaseButton variant="widget" to="/account/orders">All orders</BaseButton>
    </template>
    <LoadState
      :status="status"
      :empty="!order"
      what="This order"
      empty-text="There is no order with this number in your account."
      @retry="refresh()"
    >
      <OrderDetail v-if="order" :order="order" />
    </LoadState>
  </AccountTemplate>
</template>
