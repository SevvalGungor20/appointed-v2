<script setup lang="ts">
import type { CatalogFacets } from '#shared/types/catalog'

/** Telefonda filtreler: soldan açılan çekmece */
defineProps<{
  filters: CatalogFilters
  facets: CatalogFacets
  total: number
}>()
const emit = defineEmits<{ update: [patch: Partial<CatalogFilters>] }>()
const ui = useUiStore()
</script>

<template>
  <BaseDialog :open="ui.activePanel === 'filters'" label="Filters" placement="left" @close="ui.close('filters')">
    <div class="drawer">
      <h2>Filters</h2>
      <div class="drawer__body">
        <CatalogFilters :filters="filters" :facets="facets" @update="emit('update', $event)" />
      </div>
      <BaseButton full @click="ui.close('filters')">Show {{ total }} product{{ total === 1 ? '' : 's' }}</BaseButton>
    </div>
  </BaseDialog>
</template>

<style scoped>
.drawer { display: grid; grid-template-rows: auto minmax(0, 1fr) auto; gap: 16px; height: 100%; padding: 22px 24px 24px; }
h2 { font-size: 26px; }
/* Döndürülen artı ikonu satırdan bir iki piksel taşar, yatay kaydırma çubuğu çıkmasın */
.drawer__body { overflow: hidden auto; padding-right: 12px; }
</style>
