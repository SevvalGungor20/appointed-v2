<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

defineProps<{
  page: number
  pageCount: number
  linkTo: (page: number) => RouteLocationRaw
}>()
</script>

<template>
  <nav v-if="pageCount > 1" class="pages label-text" aria-label="Pagination">
    <NuxtLink v-if="page > 1" :to="linkTo(page - 1)" rel="prev">Previous</NuxtLink>
    <NuxtLink
      v-for="n in pageCount"
      :key="n"
      :to="linkTo(n)"
      :aria-label="`Page ${n}`"
      :aria-current="n === page ? 'page' : undefined"
    >
      {{ n }}
    </NuxtLink>
    <NuxtLink v-if="page < pageCount" :to="linkTo(page + 1)" rel="next">Next</NuxtLink>
  </nav>
</template>

<style scoped>
.pages { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 56px; font-size: 11px; }
a { min-width: 40px; padding: 12px; text-align: center; }
a:hover { text-decoration: underline; text-underline-offset: 5px; }
[aria-current='page'] { background: var(--color-widget); }
</style>
