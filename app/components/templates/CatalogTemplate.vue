<script setup lang="ts">
/** Koleksiyon, marka ve arama sayfalarının ortak iskeleti: başlık, solda filtreler, ürünler, sayfalama */
import type { ProductListResponse } from '#shared/types/catalog'
import type { RouteLocationRaw } from 'vue-router'
import type { Crumb } from '~/components/molecules/BreadcrumbNav.vue'

const { results } = defineProps<{
  title: string
  crumbs: Crumb[]
  results: ProductListResponse
  filters: CatalogFilters
  loading: boolean
  linkTo: (patch: Partial<CatalogFilters>) => RouteLocationRaw
}>()
const emit = defineEmits<{ update: [patch: Partial<CatalogFilters>] }>()

// Yalnızca adresin sorgusu değiştiği için Nuxt sayfayı kendiliğinden başa almaz
watch(() => results.page, () => window.scrollTo(0, 0))
</script>

<template>
  <div class="catalog">
    <BreadcrumbNav :items="crumbs" />
    <h1>{{ title }}</h1>
    <div class="catalog__intro"><slot name="intro" /></div>

    <div class="catalog__columns">
      <aside aria-label="Filters">
        <CatalogFilters :filters="filters" :facets="results.facets" @update="emit('update', $event)" />
      </aside>
      <div>
        <CatalogControls :filters="filters" :results="results" @update="emit('update', $event)" />
        <h2 class="sr-only">Products</h2>
        <ProductGrid v-if="results.items.length" :products="results.items" :class="{ 'is-loading': loading }" />
        <p v-else class="catalog__empty"><slot name="empty">No products match these filters.</slot></p>

        <PaginationNav
          :page="results.page"
          :page-count="results.pageCount"
          :link-to="(page) => linkTo({ page })"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.catalog { max-width: 1440px; margin-inline: auto; padding: 24px var(--gutter) 96px; }
h1 { margin: 24px 0 12px; font-size: clamp(32px, 3.4vw, 40px); }
.catalog__intro { max-width: 640px; margin-bottom: 36px; font-size: 18px; }
.catalog__columns { display: grid; grid-template-columns: 230px minmax(0, 1fr); align-items: start; gap: 48px; }
.catalog__empty { padding: 80px 0; font-family: var(--font-heading); font-size: 22px; font-weight: 300; text-align: center; }
.is-loading { opacity: 0.5; transition: opacity var(--t-fast); }
@media (max-width: 960px) {
  .catalog__columns { grid-template-columns: minmax(0, 1fr); }
  aside { display: none; }
}
</style>
