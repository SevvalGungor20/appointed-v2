<script setup lang="ts">
import type { AddressForm } from '#shared/types/order'

/** Adres alanları: ödeme sayfası ve adres defteri penceresi ortak kullanır. */
const form = defineModel<AddressForm>('form', { required: true })
defineProps<{ errors: AddressFormErrors }>()

const states = [{ value: '', label: 'State' }, ...US_STATES.map((s) => ({ value: s, label: s }))]
</script>

<template>
  <div class="address">
    <FormField v-model="form.firstName" label="First name" autocomplete="given-name" :error="errors.firstName" />
    <FormField v-model="form.lastName" label="Last name" autocomplete="family-name" :error="errors.lastName" />
    <FormField v-model="form.address" class="address__wide" label="Address" autocomplete="street-address" :error="errors.address" />
    <FormField v-model="form.city" class="address__wide" label="City" autocomplete="address-level2" :error="errors.city" />
    <FormField v-model="form.state" label="State" :options="states" autocomplete="address-level1" :error="errors.state" />
    <FormField v-model="form.zip" label="ZIP code" inputmode="numeric" autocomplete="postal-code" :error="errors.zip" />
  </div>
</template>

<style scoped>
.address { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; gap: 12px; }
.address :deep(.address__wide) { grid-column: 1 / -1; }
</style>
