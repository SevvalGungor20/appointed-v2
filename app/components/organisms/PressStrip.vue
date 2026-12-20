<script setup lang="ts">
defineProps<{ names: string[] }>()
</script>

<template>
  <section class="press">
    <h2 class="label-text">As seen in</h2>
    <ul>
      <li v-for="name in names" :key="name">{{ name }}</li>
    </ul>
  </section>
</template>

<style scoped>
.press { max-width: 1280px; margin-inline: auto; padding: 56px 24px; text-align: center; }
h2 { margin-bottom: 28px; font-size: 11px; }
ul { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: center; gap: 20px 56px; }
li { color: var(--color-ink-muted); font-family: var(--font-heading); font-size: 24px; font-weight: 300; }
@media (max-width: 640px) {
  ul { gap: 14px 30px; }
  li { font-size: 19px; }
}
</style>
