<script setup lang="ts">
import type { CatalogFacets } from '#shared/types/catalog'

/** Dikey filtre listesi: geniş ekranda sol sütunda, telefonda çekmecenin içinde durur. */
const { filters, facets } = defineProps<{
  filters: CatalogFilters
  facets: CatalogFacets
}>()
const emit = defineEmits<{ update: [patch: Partial<CatalogFilters>] }>()

type ListFilter = 'colors' | 'brands' | 'layouts'

function toggle(name: ListFilter, value: string, checked: boolean) {
  const selected = filters[name].filter((v) => v !== value)
  emit('update', { [name]: checked ? [...selected, value] : selected })
}

// Tek seçenekli grup daraltma sağlamaz; seçiliyken yine de kaldırılabilsin diye görünür
const isUseful = (name: ListFilter) => facets[name].length > 1 || filters[name].length > 0
</script>

<template>
  <div class="filters">
    <AccordionItem title="Monogram" open>
      <BaseCheckbox :model-value="filters.monogram" @update:model-value="emit('update', { monogram: $event })">
        Can be monogrammed
      </BaseCheckbox>
    </AccordionItem>

    <AccordionItem v-if="isUseful('colors')" title="Color" open>
      <ul class="filters__scroll">
        <li v-for="color in facets.colors" :key="color.value">
          <BaseCheckbox
            :model-value="filters.colors.includes(color.value)"
            @update:model-value="toggle('colors', color.value, $event)"
          >
            <span class="filters__color"><ColorSwatch :color="color.value" /> {{ color.label }} ({{ color.count }})</span>
          </BaseCheckbox>
        </li>
      </ul>
    </AccordionItem>

    <AccordionItem title="Availability" open>
      <BaseCheckbox :model-value="filters.available" @update:model-value="emit('update', { available: $event })">
        In stock only
      </BaseCheckbox>
    </AccordionItem>

    <AccordionItem v-if="isUseful('layouts')" title="Planner layout" open>
      <ul>
        <li v-for="layout in facets.layouts" :key="layout.value">
          <BaseCheckbox
            :model-value="filters.layouts.includes(layout.value)"
            @update:model-value="toggle('layouts', layout.value, $event)"
          >
            {{ layout.label }} ({{ layout.count }})
          </BaseCheckbox>
        </li>
      </ul>
    </AccordionItem>

    <AccordionItem v-if="isUseful('brands')" title="Brand">
      <ul>
        <li v-for="brand in facets.brands" :key="brand.value">
          <BaseCheckbox
            :model-value="filters.brands.includes(brand.value)"
            @update:model-value="toggle('brands', brand.value, $event)"
          >
            {{ brand.label }} ({{ brand.count }})
          </BaseCheckbox>
        </li>
      </ul>
    </AccordionItem>

    <AccordionItem title="Price">
      <PriceRangeForm :min="filters.minPrice" :max="filters.maxPrice" @apply="emit('update', $event)" />
    </AccordionItem>
  </div>
</template>

<style scoped>
.filters { border-top: 1px solid var(--color-border); }
ul { display: grid; gap: 8px; }
.filters__scroll { max-height: 300px; overflow-y: auto; padding: 2px; }
.filters__color { display: flex; align-items: center; gap: 8px; }
</style>
