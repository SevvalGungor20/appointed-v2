<script setup lang="ts">
const model = defineModel<boolean>({ required: true })
</script>

<template>
  <label class="checkbox">
    <input v-model="model" type="checkbox">
    <span><slot /></span>
  </label>
</template>

<style scoped>
.checkbox {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
input {
  width: 16px;
  height: 16px;
  margin: 0;
  accent-color: var(--color-espresso);
}
</style>
