<script setup lang="ts">
import type { Address, AddressForm } from '#shared/types/order'

/** Adres ekleme ve düzenleme penceresi. Kaydetmeyi açan sayfa üstlenir. */
const { address, pending = false } = defineProps<{
  /** Verilirse düzenlenir, null ise yeni adres eklenir */
  address: Address | null
  pending?: boolean
}>()
const emit = defineEmits<{ save: [form: AddressForm] }>()

const ui = useUiStore()
const form = reactive<AddressForm>(emptyAddress())
const { errors, check, reset } = useFormValidation(form, validateAddress)

const isOpen = computed(() => ui.activePanel === 'address')
watch(isOpen, (open) => {
  if (!open) return
  Object.assign(form, pickAddress(address ?? emptyAddress()))
  reset()
}, { immediate: true })

function submit() {
  if (check()) emit('save', { ...form })
}
</script>

<template>
  <BaseDialog :open="isOpen" :label="address ? 'Edit address' : 'Add an address'" placement="small" @close="ui.close('address')">
    <div class="modal">
      <h2>{{ address ? 'Edit address' : 'Add an address' }}</h2>
      <FormShell submit-label="Save address" :pending="pending" @submit="submit">
        <AddressFields :form="form" :errors="errors" />
      </FormShell>
    </div>
  </BaseDialog>
</template>

<style scoped>
.modal { padding: 32px; }
h2 { margin-bottom: 20px; padding-right: 40px; font-size: 26px; }
</style>
