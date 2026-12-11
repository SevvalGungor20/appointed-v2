<script setup lang="ts">
import type { BrandSummary } from '#shared/types/catalog'

const { apiBase } = useRuntimeConfig().public
const handle = String(useRoute().params.handle)
const { filters, request, linkTo, update } = useCatalog(() => ({ brand: handle }))

const [brandRequest, products] = await Promise.all([
  useFetch<BrandSummary>(`${apiBase}/brands/${encodeURIComponent(handle)}`),
  request,
])
const brand = brandRequest.data.value
if (!brand || !products.data.value) throw pageError(brandRequest.error.value ?? products.error.value)

const { data, status } = products
// Sayfa zaten tek markanın: marka filtresi gösterilmez
const results = computed(() => data.value && { ...data.value, facets: { ...data.value.facets, brands: [] } })
usePageSeo({ title: brand.name, description: brand.description })
</script>

<template>
  <CatalogTemplate
    v-if="results"
    :title="brand.name"
    :crumbs="[{ label: 'Home', to: '/' }, { label: 'Brands', to: '/brands' }, { label: brand.name }]"
    :results="results"
    :filters="filters"
    :loading="status === 'pending'"
    :link-to="linkTo"
    @update="update"
  >
    <template #intro><p>{{ brand.description }}</p></template>
  </CatalogTemplate>
</template>
