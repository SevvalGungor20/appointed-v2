<script setup lang="ts">
/** Sepet, ödeme ve onay sayfalarının ortak iskeleti: solda içerik, sağda özet kutusu */
defineProps<{ title: string }>()
</script>

<template>
  <div class="summary-page">
    <h1>{{ title }}</h1>
    <div class="summary-page__columns">
      <div><slot /></div>
      <aside aria-label="Order summary"><slot name="summary" /></aside>
    </div>
  </div>
</template>

<style scoped>
.summary-page { max-width: 1200px; margin-inline: auto; padding: 48px var(--gutter) 96px; }
h1 { margin-bottom: 32px; font-size: clamp(30px, 3.4vw, 40px); }
.summary-page__columns {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(300px, 380px);
  align-items: start;
  gap: 32px clamp(32px, 6vw, 80px);
}
aside { display: grid; gap: 20px; padding: 28px; background: var(--color-surface); }
@media (max-width: 860px) {
  .summary-page__columns { grid-template-columns: minmax(0, 1fr); }
  aside { padding: 20px; }
}
</style>
