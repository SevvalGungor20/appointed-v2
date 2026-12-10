<script setup lang="ts">
import type { AddressForm } from '#shared/types/order'

defineProps<{ address: AddressForm }>()
</script>

<template>
  <address>
    {{ address.firstName }} {{ address.lastName }}<br>
    {{ address.address }}<br>
    {{ address.city }}, {{ address.state }} {{ address.zip }}
  </address>
</template>

<style scoped>
address { font-style: normal; overflow-wrap: anywhere; }
</style>
