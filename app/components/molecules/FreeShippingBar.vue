<script setup lang="ts">
import type { Cents } from '#shared/types/catalog'

const { remaining, threshold } = defineProps<{
  remaining: Cents
  threshold: Cents
}>()

const percent = computed(() => Math.round((1 - remaining / threshold) * 100))
</script>

<template>
  <div class="shipping">
    <p v-if="remaining > 0">You're {{ formatMoney(remaining) }} away from free U.S. shipping</p>
    <p v-else>You've unlocked free U.S. shipping</p>
    <div class="shipping__track" aria-hidden="true">
      <div class="shipping__fill" :style="{ width: `${percent}%` }" />
    </div>
  </div>
</template>

<style scoped>
.shipping__track { height: 3px; margin-top: 8px; background: var(--color-border); }
.shipping__fill {
  height: 100%;
  background: var(--color-espresso);
  transition: width var(--t-base) var(--ease);
}
</style>
