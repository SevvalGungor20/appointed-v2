<script setup lang="ts">
/** İçerik gelene kadar yerini tutan gri kutu. Süstür; durumu üst bileşen duyurur. */
const { width = '100%', height = '1em' } = defineProps<{
  width?: string
  height?: string
}>()
</script>

<template>
  <span class="skeleton" aria-hidden="true" :style="{ width, height }" />
</template>

<style scoped>
.skeleton {
  display: block;
  max-width: 100%;
  background: linear-gradient(90deg, var(--color-surface) 30%, var(--color-border) 50%, var(--color-surface) 70%) 0 0 / 300% 100%;
  animation: shimmer 1.6s ease-in-out infinite;
}
@keyframes shimmer { from { background-position: 100% 0; } to { background-position: 0 0; } }
</style>
