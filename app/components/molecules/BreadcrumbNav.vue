<script setup lang="ts">
export interface Crumb {
  label: string
  /** Son öğede (bulunulan sayfa) boş bırakılır */
  to?: string
}

defineProps<{ items: Crumb[] }>()
</script>

<template>
  <nav aria-label="Breadcrumb">
    <ol>
      <li v-for="item in items" :key="item.label">
        <NuxtLink v-if="item.to" :to="item.to">{{ item.label }}</NuxtLink>
        <span v-else aria-current="page">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
ol {
  display: flex;
  flex-wrap: wrap;
  color: var(--color-ink-muted);
}
li + li::before { content: '/'; margin-inline: 6px; }
a:hover { text-decoration: underline; }
[aria-current] { color: var(--color-ink); }
</style>
