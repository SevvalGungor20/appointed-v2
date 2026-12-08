<script setup lang="ts">
const model = defineModel<number>({ required: true })

const { min = 1, max = 99 } = defineProps<{
  min?: number
  max?: number
}>()

function change(step: number) {
  model.value = Math.min(max, Math.max(min, model.value + step))
}
</script>

<template>
  <div class="quantity" role="group" aria-label="Quantity">
    <button type="button" aria-label="Decrease quantity" :disabled="model <= min" @click="change(-1)">
      <BaseIcon name="minus" :size="14" />
    </button>
    <output class="quantity__value" aria-live="polite">{{ model }}</output>
    <button type="button" aria-label="Increase quantity" :disabled="model >= max" @click="change(1)">
      <BaseIcon name="plus" :size="14" />
    </button>
  </div>
</template>

<style scoped>
.quantity {
  display: inline-flex;
  align-items: stretch;
  height: 46px;
  border: 1px solid var(--color-border);
  background: var(--color-white);
}
button {
  display: grid;
  place-items: center;
  width: 34px;
}
button:disabled { opacity: 0.3; cursor: not-allowed; }
.quantity__value {
  display: grid;
  place-items: center;
  min-width: 32px;
  font-family: var(--font-label);
  font-size: 13px;
}
</style>
