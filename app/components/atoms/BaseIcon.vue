<script setup lang="ts">
import { ICONS, type IconName } from '~/utils/icons'

const { size = 20, filled = false } = defineProps<{
  name: IconName
  size?: number
  filled?: boolean
}>()
</script>

<template>
  <!-- İkon süstür; anlamı, içinde bulunduğu butonun aria-label'ı taşır -->
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="filled ? 'currentColor' : 'none'"
    stroke="currentColor"
    stroke-width="1.2"
    aria-hidden="true"
  >
    <path :d="ICONS[name]" />
  </svg>
</template>

<style scoped>
svg {
  display: block;
  flex-shrink: 0;
}
</style>
