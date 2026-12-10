<script setup lang="ts">
import type { Address, AddressForm } from '#shared/types/order'

definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Your addresses', robots: 'noindex' })

const ui = useUiStore()
const { addresses, status, refresh, save, remove } = useAddresses()

/** Düzenlenen adres; null ise pencere yeni adres ekler */
const editing = shallowRef<Address | null>(null)
const pending = ref(false)

function openModal(address: Address | null) {
  editing.value = address
  ui.open('address')
}
async function onSave(form: AddressForm) {
  pending.value = true
  if (await save(form, editing.value?.id)) ui.close('address')
  pending.value = false
}
</script>

<template>
  <AccountTemplate title="Your addresses" text="Saved addresses can be picked at checkout.">
    <template #actions>
      <BaseButton @click="openModal(null)">Add an address</BaseButton>
    </template>
    <LoadState
      :status="status"
      :empty="!addresses.length"
      what="Your addresses"
      empty-text="No saved addresses yet."
      @retry="refresh()"
    >
      <AddressBook :addresses="addresses" @edit="openModal" @remove="remove($event.id)" />
    </LoadState>
    <AddressModal :address="editing" :pending="pending" @save="onSave" />
  </AccountTemplate>
</template>
