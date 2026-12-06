<script setup lang="ts">
const { size = 9 } = defineProps<{
  color: string
  size?: number
}>()
</script>

<template>
  <span
    class="swatch"
    :title="color"
    :style="{ width: `${size}px`, height: `${size}px`, background: colorHex(color) }"
  />
</template>

<style scoped>
.swatch {
  display: inline-block;
  flex-shrink: 0;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.13);
}
</style>
