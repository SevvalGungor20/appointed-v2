<script setup lang="ts">
import type { Address } from '#shared/types/order'

/** Adres kartları. Düzenleme penceresini ve silmeyi sayfa üstlenir. */
defineProps<{ addresses: Address[] }>()
const emit = defineEmits<{
  edit: [address: Address]
  remove: [address: Address]
}>()
</script>

<template>
  <ul>
    <li v-for="address in addresses" :key="address.id">
      <AddressBlock :address="address" />
      <div class="book__actions">
        <button type="button" :aria-label="`Edit address in ${address.city}`" @click="emit('edit', address)">Edit</button>
        <button type="button" :aria-label="`Remove address in ${address.city}`" @click="emit('remove', address)">Remove</button>
      </div>
    </li>
  </ul>
</template>

<style scoped>
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px; }
li { display: grid; align-content: space-between; gap: 16px; padding: 22px; background: var(--color-surface); }
.book__actions { display: flex; gap: 20px; }
.book__actions button { min-height: 32px; text-decoration: underline; text-underline-offset: 4px; }
</style>
