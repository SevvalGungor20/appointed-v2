<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <!-- Ödemede dikkat dağıtan menü ve pencereler yoktur, orijinaldeki gibi sade bir başlık kalır -->
  <div>
    <header>
      <NuxtLink to="/" aria-label="Appointed home"><BrandLogo /></NuxtLink>
      <NuxtLink v-if="route.path === '/checkout'" to="/cart" class="back">Back to bag</NuxtLink>
    </header>
    <main><slot /></main>
  </div>
</template>

<style scoped>
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px var(--gutter);
  border-bottom: 1px solid var(--color-border);
}
.back { padding: 10px 0; text-decoration: underline; text-underline-offset: 4px; }
</style>
