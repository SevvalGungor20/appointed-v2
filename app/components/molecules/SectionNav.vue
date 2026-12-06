<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

/** Gri şeritte yan yana bağlantılar: yardım sayfaları ve blog kategorileri */
defineProps<{
  label: string
  links: { label: string; to: RouteLocationRaw; active: boolean }[]
}>()
</script>

<template>
  <nav :aria-label="label" class="section-nav">
    <ul>
      <li v-for="link in links" :key="link.label">
        <NuxtLink :to="link.to" class="label-text" :class="{ 'is-active': link.active }" :aria-current="link.active ? 'page' : undefined">
          {{ link.label }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.section-nav { background: var(--color-surface); }
ul { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 34px; padding: 12px 20px; }
a { display: block; padding: 8px 0; font-size: 11px; }
.is-active { text-decoration: underline; text-underline-offset: 6px; }
@media (max-width: 640px) {
  ul { flex-wrap: nowrap; justify-content: flex-start; gap: 26px; overflow-x: auto; }
  a { white-space: nowrap; }
}
</style>
