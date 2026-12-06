<script setup lang="ts">
const { label = 'Loading…' } = defineProps<{
  /** Ekran okuyucunun söylediği, dönen halkanın yanında da görünen metin */
  label?: string
}>()
</script>

<template>
  <p class="spinner" role="status"><span class="spinner__ring" aria-hidden="true" />{{ label }}</p>
</template>

<style scoped>
.spinner { display: flex; align-items: center; justify-content: center; gap: 12px; color: var(--color-ink-muted); }
.spinner__ring {
  width: 18px;
  height: 18px;
  border: 1.5px solid var(--color-border);
  border-top-color: var(--color-ink);
  border-radius: 50%;
  animation: spin 800ms linear infinite;
}
@keyframes spin { to { rotate: 360deg; } }
</style>
