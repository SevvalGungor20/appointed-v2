<script setup lang="ts">
defineProps<{
  title: string
  cards: { title: string; image: string; to: string }[]
}>()
</script>

<template>
  <section class="row">
    <h2 v-reveal:title>{{ title }}</h2>
    <div class="row__cards">
      <CollectionCard v-for="(card, i) in cards" :key="card.to" v-reveal:card="i + 1" v-bind="card" />
    </div>
  </section>
</template>

<style scoped>
.row { max-width: 1384px; margin-inline: auto; padding: 80px var(--gutter); }
h2 { margin-bottom: 40px; font-size: clamp(30px, 3.4vw, 40px); text-align: center; }
.row__cards { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; }
@media (max-width: 989px) {
  .row__cards { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 640px) {
  .row { padding-block: 56px; }
  .row__cards { gap: 28px 12px; }
  .row :deep(.collection-card__title) { gap: 6px; font-size: 16px; }
}
</style>
