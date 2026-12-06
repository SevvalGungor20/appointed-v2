<script setup lang="ts">
/** Yıldızla gösterilen puan; ondalıklı değerde son yıldız kısmen dolar. */
const { value } = defineProps<{ value: number }>()

const percent = computed(() => `${(Math.min(5, Math.max(0, value)) / 5) * 100}%`)
</script>

<template>
  <span class="stars" role="img" :aria-label="`${value.toFixed(1)} out of 5 stars`">
    <span aria-hidden="true">★★★★★</span>
    <span class="stars__fill" aria-hidden="true" :style="{ width: percent }">★★★★★</span>
  </span>
</template>

<style scoped>
.stars {
  position: relative;
  display: inline-block;
  color: var(--color-border);
  font-family: var(--font-label);
  letter-spacing: 0.08em;
  line-height: 1;
  white-space: nowrap;
}
.stars__fill { position: absolute; inset: 0 auto 0 0; overflow: hidden; color: var(--color-espresso); }
</style>
