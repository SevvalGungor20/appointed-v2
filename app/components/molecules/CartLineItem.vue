<script setup lang="ts">
import type { CartLine } from '#shared/types/cart'

const { line } = defineProps<{ line: CartLine }>()
const emit = defineEmits<{
  updateQuantity: [quantity: number]
  remove: []
}>()

const details = computed(() => lineDetails(line))
</script>

<template>
  <li class="line">
    <NuxtLink :to="`/products/${line.handle}`" class="line__media">
      <img :src="line.image" :alt="line.title" width="88" height="110">
    </NuxtLink>
    <div class="line__info">
      <h3><NuxtLink :to="`/products/${line.handle}`">{{ line.title }}</NuxtLink></h3>
      <p v-if="details.length" class="line__details">{{ details.join(' / ') }}</p>
      <PriceTag :amount="line.unitPrice * line.quantity" />
      <div class="line__actions">
        <QuantitySelector
          :model-value="line.quantity"
          @update:model-value="emit('updateQuantity', $event)"
        />
        <button type="button" :aria-label="`Remove ${line.title}`" @click="emit('remove')">Remove</button>
      </div>
    </div>
  </li>
</template>

<style scoped>
.line {
  display: grid;
  grid-template-columns: 88px 1fr;
  gap: 16px;
  padding-block: 20px;
  border-bottom: 1px solid var(--color-border);
}
.line__media { height: 110px; background: var(--color-surface); }
.line__media img { width: 100%; height: 100%; object-fit: contain; }
h3 { font-size: 17px; line-height: 1.3; }
.line__details { color: var(--color-ink-muted); }
.line__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
}
.line__actions > button { padding: 8px 0; text-decoration: underline; text-underline-offset: 3px; }
</style>
