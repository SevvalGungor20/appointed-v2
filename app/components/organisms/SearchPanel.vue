<script setup lang="ts">
const ui = useUiStore()
const text = ref('')
const query = useDebounce(computed(() => text.value.trim()), 250)

function goToResults(q: string) {
  ui.close('search')
  return navigateTo({ path: '/search', query: { q } })
}
</script>

<template>
  <BaseDialog :open="ui.activePanel === 'search'" label="Search" placement="top" @close="ui.close('search')">
    <div class="search-panel">
      <SearchBar v-model="text" autofocus @submit="goToResults" />
      <SearchResults :query="query" />
    </div>
  </BaseDialog>
</template>

<style scoped>
/* Pencerenin kapatma düğmesine yer bırakır */
.search-panel :deep(.search) { padding-right: 40px; }
.search-panel {
  padding: 12px 20px 24px;
}
</style>
