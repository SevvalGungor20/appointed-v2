<script setup lang="ts">
usePageSeo({ title: 'Brands', description: 'The makers behind our planners, pens, and desk pieces.' })

const { loadBrands } = useCatalogLists()
const { data: brands, error } = await useAsyncData('brands', loadBrands)
if (!brands.value) throw pageError(error.value)
</script>

<template>
  <ContentTemplate title="Brands" intro="The makers behind our planners, pens, and desk pieces.">
    <ul>
      <li v-for="brand in brands" :key="brand.handle"><BrandCard :brand="brand" /></li>
    </ul>
  </ContentTemplate>
</template>

<style scoped>
ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
  gap: 16px;
  max-width: 1200px;
  margin-inline: auto;
}
</style>
