<script setup lang="ts">
const printPage = () => window.print()
</script>

<template>
  <div>
    <nav aria-label="Print">
      <NuxtLink to="/pages/digital-downloads">Back to downloads</NuxtLink>
      <BaseButton @click="printPage">Print or save as PDF</BaseButton>
    </nav>
    <main><slot /></main>
  </div>
</template>

<style scoped>
nav { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; max-width: 800px; margin-inline: auto; padding: 24px 20px; }
a { text-decoration: underline; text-underline-offset: 4px; }
main { padding-bottom: 64px; }
@media print {
  nav { display: none; }
  main { padding: 0; }
}
</style>
