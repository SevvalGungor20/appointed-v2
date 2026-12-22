<script setup lang="ts">
definePageMeta({
  layout: 'print',
  validate: (route) => Object.hasOwn(PRINTABLES, String(route.params.slug)),
})
const printable = PRINTABLES[String(useRoute().params.slug)]!
usePageSeo({ title: printable.title, description: `A free ${printable.title.toLowerCase()} page to print at home.` })
</script>

<template>
  <PrintSheet :printable="printable" />
</template>
