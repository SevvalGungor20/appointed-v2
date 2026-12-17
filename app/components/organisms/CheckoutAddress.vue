<script setup lang="ts">
import type { Address, CheckoutForm } from '#shared/types/order'

const form = defineModel<CheckoutForm>('form', { required: true })
const saveAddress = defineModel<boolean>('saveAddress', { required: true })
const { addresses } = defineProps<{
  errors: CheckoutErrors
  /** Üyenin adres defteri; misafirde boştur */
  addresses: Address[]
  shippable: boolean
  signedIn: boolean
}>()
const emit = defineEmits<{ next: [] }>()

const savedId = ref('')
const savedOptions = computed(() => [
  { value: '', label: 'Enter a new address' },
  ...addresses.map((a) => ({ value: a.id, label: `${a.firstName} ${a.lastName}, ${a.address}, ${a.city}` })),
])
watch(savedId, (id) => {
  const saved = addresses.find((a) => a.id === id)
  Object.assign(form.value, saved ? pickAddress(saved) : emptyAddress())
  if (saved) saveAddress.value = false
})
</script>

<template>
  <FormShell submit-label="Continue" @submit="emit('next')">
    <h2>Contact</h2>
    <FormField v-model="form.email" label="Email" type="email" autocomplete="email" :error="errors.email" />
    <h2>{{ shippable ? 'Shipping address' : 'Billing address' }}</h2>
    <FormField v-if="addresses.length" v-model="savedId" label="Saved addresses" :options="savedOptions" />
    <AddressFields :form="form" :errors="errors" />
    <BaseCheckbox v-if="signedIn && !savedId" v-model="saveAddress">Save this address to my account</BaseCheckbox>
  </FormShell>
</template>

<style scoped>
h2 { margin: 12px 0 4px; font-size: 24px; }
h2:first-child { margin-top: 0; }
.form :deep(.btn) { margin-top: 12px; }
</style>
