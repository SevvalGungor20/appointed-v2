<script setup lang="ts">
import { PRODUCT_SORTS, type ProductSort } from '#shared/types/catalog'

const sort = defineModel<ProductSort>('sort', { required: true })
defineProps<{
  total: number
  /** Seçili filtre sayısı, telefondaki düğmede görünür */
  active: number
}>()
const emit = defineEmits<{ openFilters: [] }>()

const options = PRODUCT_SORTS.map((value) => ({ value, label: SORT_LABELS[value] }))
</script>

<template>
  <div class="toolbar">
    <button type="button" class="toolbar__filters label-text" @click="emit('openFilters')">
      Filter<template v-if="active"> ({{ active }})</template>
    </button>
    <p role="status">{{ total }} product{{ total === 1 ? '' : 's' }}</p>
    <BaseSelect
      :model-value="sort"
      label="Sort by"
      variant="plain"
      :options="options"
      @update:model-value="sort = PRODUCT_SORTS.find((s) => s === $event) ?? 'featured'"
    />
  </div>
</template>

<style scoped>
.toolbar { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 16px; }
p { color: var(--color-ink-muted); }
.toolbar__filters { display: none; min-height: 44px; padding: 0 20px; border: 1px solid var(--color-ink); font-size: 11px; }
@media (max-width: 960px) {
  .toolbar__filters { display: block; }
}
@media (max-width: 640px) {
  .toolbar { flex-wrap: wrap; gap: 0 20px; }
  p { order: 1; width: 100%; }
}
</style>
