<script setup lang="ts">
const route = useRoute()
const query = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))

const { filters, request, linkTo, update } = useCatalog(() => (query.value ? { q: query.value } : {}))
const { data: results, error, status } = await request
if (!results.value) throw pageError(error.value)

const text = ref(query.value)
watch(query, (value) => (text.value = value))

usePageSeo(() => ({
  title: query.value ? `Search: ${query.value}` : 'Search',
  description: query.value
    ? `Planners, notebooks, and desk tools matching “${query.value}”.`
    : 'Search planners, notebooks, and desk tools.',
}))
useSeoMeta({ robots: 'noindex' })
</script>

<template>
  <CatalogTemplate
    v-if="results"
    :title="query ? `Results for “${query}”` : 'Search'"
    :crumbs="[{ label: 'Home', to: '/' }, { label: 'Search' }]"
    :results="results"
    :filters="filters"
    :loading="status === 'pending'"
    :link-to="linkTo"
    @update="update"
  >
    <template #intro>
      <SearchBar v-model="text" @submit="navigateTo({ path: '/search', query: { q: $event } })" />
    </template>
    <template #empty>Nothing found. Try a shorter word or fewer filters.</template>
  </CatalogTemplate>
</template>
