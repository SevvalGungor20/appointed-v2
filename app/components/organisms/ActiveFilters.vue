<script setup lang="ts">
import type { CatalogFacets } from '#shared/types/catalog'

/** Seçili filtreler, tek tek kaldırılabilen etiketler olarak */
const { filters, facets } = defineProps<{
  filters: CatalogFilters
  facets: CatalogFacets
}>()
const emit = defineEmits<{ update: [patch: Partial<CatalogFilters>] }>()

const tags = computed(() => {
  const list: { label: string; patch: Partial<CatalogFilters> }[] = []
  for (const name of ['colors', 'brands', 'layouts'] as const) {
    for (const value of filters[name]) {
      const label = facets[name].find((f) => f.value === value)?.label ?? value
      list.push({ label, patch: { [name]: filters[name].filter((v) => v !== value) } })
    }
  }
  if (filters.monogram) list.push({ label: 'Monogram', patch: { monogram: false } })
  if (filters.available) list.push({ label: 'In stock', patch: { available: false } })
  const { minPrice, maxPrice } = filters
  if (minPrice !== null || maxPrice !== null) {
    const label = maxPrice === null
      ? `From ${formatMoney(minPrice ?? 0)}`
      : minPrice === null ? `Up to ${formatMoney(maxPrice)}` : `${formatMoney(minPrice)} – ${formatMoney(maxPrice)}`
    list.push({ label, patch: { minPrice: null, maxPrice: null } })
  }
  return list
})
</script>

<template>
  <div v-if="tags.length" class="active">
    <BaseTag v-for="tag in tags" :key="tag.label" :label="tag.label" @remove="emit('update', tag.patch)" />
    <button type="button" @click="emit('update', NO_FILTERS)">Clear all</button>
  </div>
</template>

<style scoped>
.active { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
.active > button:last-child { min-height: 34px; padding: 0 8px; text-decoration: underline; text-underline-offset: 4px; }
</style>
