<script setup lang="ts">
/** Hesap sayfalarının ortak iskeleti: başlık, isteğe bağlı eylem düğmesi, içerik */
defineProps<{
  title: string
  text?: string
}>()
</script>

<template>
  <div>
    <header>
      <div>
        <h1>{{ title }}</h1>
        <p v-if="text">{{ text }}</p>
      </div>
      <slot name="actions" />
    </header>
    <slot />
  </div>
</template>

<style scoped>
header { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 20px; margin-bottom: 40px; }
h1 { font-size: clamp(30px, 3.4vw, 40px); overflow-wrap: anywhere; }
p { margin-top: 8px; color: var(--color-ink-muted); }
</style>
