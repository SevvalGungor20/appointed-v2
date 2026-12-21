<script setup lang="ts">
const page = await useContentPage('pages')
usePageSeo({ title: page.title, description: page.description })

const helpLinks = HELP_NAV.some((l) => l.to === page.path)
  ? HELP_NAV.map((l) => ({ ...l, active: l.to === page.path }))
  : null
</script>

<template>
  <ContentTemplate :title="page.title" :eyebrow="page.eyebrow" :intro="page.intro" :image="page.image">
    <template v-if="helpLinks" #nav><SectionNav label="Company and help" :links="helpLinks" /></template>
    <ContentBlocks :blocks="page.blocks" />
  </ContentTemplate>
</template>
