<script setup lang="ts">
import type { ContentBlock } from '#shared/types/content'

/** Veri blokları ile bileşenlerin eşleştiği tek yer */
defineProps<{ blocks: ContentBlock[] }>()

const isWide = (block: ContentBlock) => !['text', 'table', 'contact'].includes(block.type)
</script>

<template>
  <div class="blocks">
    <div v-for="(block, i) in blocks" :key="i" :class="isWide(block) ? 'blocks__wide' : 'blocks__narrow'">
      <TextBlock v-if="block.type === 'text'" :heading="block.heading" :paragraphs="block.paragraphs" :link="block.link" />
      <MediaSplit
        v-else-if="block.type === 'split'"
        :heading="block.heading"
        :paragraphs="block.paragraphs"
        :image="block.image"
        :image-alt="block.imageAlt"
        :reverse="block.reverse"
        :link="block.link"
      />
      <CardGrid v-else-if="block.type === 'cards'" :heading="block.heading" :items="block.items" :numbered="block.numbered" />
      <FaqSection v-else-if="block.type === 'faq'" :groups="block.groups" />
      <InfoTable v-else-if="block.type === 'table'" :heading="block.heading" :columns="block.columns" :rows="block.rows" />
      <ProductStrip v-else-if="block.type === 'products'" :heading="block.heading" :collection="block.collection" :handles="block.handles" />
      <PressStrip v-else-if="block.type === 'press'" :names="PRESS_NAMES" />
      <ContactForm v-else-if="block.type === 'contact'" />
      <StoreLocator v-else-if="block.type === 'stores'" :items="block.items" />
    </div>
  </div>
</template>

<style scoped>
.blocks { display: grid; grid-template-columns: minmax(0, 1fr); gap: 72px; }
.blocks__wide,
.blocks__narrow { width: 100%; margin-inline: auto; }
.blocks__wide { max-width: 1180px; }
.blocks__narrow { max-width: 720px; }
/* Peş peşe gelen metinler tek yazı gibi okunsun */
.blocks__narrow + .blocks__narrow { margin-top: -28px; }
@media (max-width: 640px) { .blocks { gap: 56px; } }
</style>
