<script setup lang="ts">
const { limit = 0 } = defineProps<{
  /** Verilirse yalnızca son birkaç sipariş gösterilir */
  limit?: number
}>()

const { data, status, refresh } = useOrders()
const orders = computed(() => (limit ? data.value?.slice(0, limit) : data.value) ?? [])
</script>

<template>
  <LoadState
    :status="status"
    :empty="!orders.length"
    what="Your orders"
    empty-text="You haven't placed any orders yet."
    @retry="refresh()"
  >
    <ul>
      <li v-for="order in orders" :key="order.number">
        <NuxtLink :to="`/account/orders/${order.number}`">
          <span class="orders__images" aria-hidden="true">
            <img v-for="line in order.lines.slice(0, 3)" :key="line.key" :src="line.image" alt="" width="44" height="55">
          </span>
          <span>
            <strong>{{ order.number }}</strong>
            <span class="orders__date">{{ formatDate(order.createdAt) }}</span>
          </span>
          <span class="orders__total">{{ formatMoney(order.totals.total) }}</span>
          <BaseIcon name="arrow-right" :size="16" />
        </NuxtLink>
      </li>
    </ul>
  </LoadState>
</template>

<style scoped>
ul { border-top: 1px solid var(--color-border); }
li { border-bottom: 1px solid var(--color-border); }
a { display: grid; grid-template-columns: 148px 1fr auto auto; align-items: center; gap: 20px; padding: 14px 0; }
a:hover strong { text-decoration: underline; text-underline-offset: 4px; }
.orders__images { display: flex; gap: 4px; }
img { width: 44px; height: 55px; object-fit: contain; background: var(--color-surface); }
strong { font-weight: 500; }
.orders__date { display: block; color: var(--color-ink-muted); }
.orders__total { font-variant-numeric: lining-nums; }
@media (max-width: 640px) {
  a { grid-template-columns: 48px 1fr auto auto; gap: 14px; }
  .orders__images img:not(:first-child) { display: none; }
}
</style>
