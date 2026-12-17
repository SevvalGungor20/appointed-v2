<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Your orders', robots: 'noindex' })
</script>

<template>
  <AccountTemplate title="Your orders">
    <OrderList />
  </AccountTemplate>
</template>
