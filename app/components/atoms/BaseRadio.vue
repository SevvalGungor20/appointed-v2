<script setup lang="ts" generic="T extends string">
const model = defineModel<T>({ required: true })
defineProps<{
  value: T
  /** Aynı gruptaki seçenekler aynı adı taşır */
  name: string
}>()
</script>

<template>
  <label class="radio">
    <input v-model="model" type="radio" :name="name" :value="value">
    <span class="radio__body"><slot /></span>
  </label>
</template>

<style scoped>
.radio {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border: 1px solid var(--color-border);
  background: var(--color-white);
  cursor: pointer;
}
.radio + .radio { border-top: 0; }
.radio:has(:checked) { background: var(--color-surface); }
input { margin: 0; accent-color: var(--color-espresso); }
.radio__body { display: flex; justify-content: space-between; gap: 12px; }
</style>
