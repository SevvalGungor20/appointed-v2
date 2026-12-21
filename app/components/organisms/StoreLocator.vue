<script setup lang="ts">
import type { StoreLocation } from '#shared/types/content'

const { items } = defineProps<{ items: StoreLocation[] }>()

const search = ref('')
const matches = computed(() => {
  const term = search.value.trim().toLowerCase()
  return items.filter((s) => `${s.name} ${s.city} ${s.state} ${s.kind}`.toLowerCase().includes(term))
})
</script>

<template>
  <section class="stores">
    <BaseInput v-model="search" type="search" label="Search by city, state, or shop type" />
    <p role="status">{{ matches.length }} {{ matches.length === 1 ? 'location' : 'locations' }}</p>
    <ul>
      <li v-for="store in matches" :key="store.name">
        <h2>{{ store.name }}</h2>
        <p>{{ store.city }}, {{ store.state }}</p>
        <p class="label-text">{{ store.kind }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.stores { display: grid; gap: 16px; }
ul { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 16px; }
li { display: grid; gap: 6px; padding: 24px; background: var(--color-surface); }
h2 { font-size: 22px; }
.label-text { color: var(--color-ink-muted); font-size: 11px; }
</style>
