<script setup lang="ts">
const page = await useContentPage('policies')
usePageSeo({ title: page.title, description: page.description })
</script>

<template>
  <ContentTemplate :title="page.title" :intro="page.intro">
    <ContentBlocks :blocks="page.blocks" />
  </ContentTemplate>
</template>
