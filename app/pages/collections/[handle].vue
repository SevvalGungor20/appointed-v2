<script setup lang="ts">
import type { CollectionSummary } from '#shared/types/catalog'

const { apiBase } = useRuntimeConfig().public
const handle = String(useRoute().params.handle)
const { filters, request, linkTo, update } = useCatalog(() => ({ collection: handle }))

const [collectionRequest, products] = await Promise.all([
  useFetch<CollectionSummary>(`${apiBase}/collections/${encodeURIComponent(handle)}`),
  request,
])
const collection = collectionRequest.data.value
if (!collection || !products.data.value) throw pageError(collectionRequest.error.value ?? products.error.value)

const { data: results, status } = products
usePageSeo({ title: collection.title, description: collection.description })
</script>

<template>
  <CatalogTemplate
    v-if="results"
    :title="collection.title"
    :crumbs="[{ label: 'Home', to: '/' }, { label: collection.title }]"
    :results="results"
    :filters="filters"
    :loading="status === 'pending'"
    :link-to="linkTo"
    @update="update"
  >
    <template #intro><p>{{ collection.description }}</p></template>
  </CatalogTemplate>
</template>
