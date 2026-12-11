<script setup lang="ts">
import type { ProductListResponse } from '#shared/types/catalog'

/** Ürün listesinin üstü: ürün sayısı, sıralama, seçili filtreler ve telefonda filtre çekmecesi */
defineProps<{
  filters: CatalogFilters
  results: ProductListResponse
}>()
const emit = defineEmits<{ update: [patch: Partial<CatalogFilters>] }>()
const ui = useUiStore()
</script>

<template>
  <div>
    <CatalogToolbar
      :sort="filters.sort"
      :total="results.total"
      :active="countFilters(filters)"
      @update:sort="emit('update', { sort: $event })"
      @open-filters="ui.open('filters')"
    />
    <ActiveFilters :filters="filters" :facets="results.facets" @update="emit('update', $event)" />
    <FilterDrawer :filters="filters" :facets="results.facets" :total="results.total" @update="emit('update', $event)" />
  </div>
</template>
