<script setup lang="ts">
const { tone = 'error' } = defineProps<{ tone?: 'error' | 'info' }>()
</script>

<template>
  <p class="alert" :class="`alert--${tone}`" :role="tone === 'error' ? 'alert' : 'status'"><slot /></p>
</template>

<style scoped>
.alert { padding: 12px 16px; border: 1px solid var(--color-border); background: var(--color-white); }
.alert--error { border-color: var(--color-terracotta); color: var(--color-terracotta); }
</style>
