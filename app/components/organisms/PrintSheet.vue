<script setup lang="ts">
defineProps<{ printable: Printable }>()
</script>

<template>
  <article class="sheet">
    <header>
      <h1>{{ printable.title }}</h1>
      <p class="label-text">Date</p>
    </header>
    <div class="sheet__sections">
      <section v-for="section in printable.sections" :key="section.title" :class="{ 'is-wide': section.wide }">
        <h2 class="label-text">{{ section.title }}</h2>
        <div v-for="line in section.lines" :key="line" class="sheet__line" />
      </section>
    </div>
  </article>
</template>

<style scoped>
.sheet { max-width: 800px; margin-inline: auto; padding: 48px; background: var(--color-white); }
header { display: flex; align-items: end; justify-content: space-between; margin-bottom: 28px; padding-bottom: 14px; border-bottom: 1px solid var(--color-ink); }
header p { width: 180px; font-size: 10px; }
h1 { font-size: 32px; }
.sheet__sections { display: grid; grid-template-columns: 1fr 1fr; gap: 22px 36px; }
.is-wide { grid-column: 1 / -1; }
h2 { font-size: 10px; }
.sheet__line { height: 25px; border-bottom: 1px solid var(--color-border); }
@media (max-width: 640px) { .sheet { padding: 24px 20px; } .sheet__sections { gap: 22px 18px; } }
@media print {
  .sheet { max-width: none; padding: 0; }
  .sheet__line { border-color: #999; }
  section { break-inside: avoid; }
}
</style>
