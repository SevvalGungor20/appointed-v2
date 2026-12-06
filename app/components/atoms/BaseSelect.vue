<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const model = defineModel<string>({ required: true })
const { variant = 'box' } = defineProps<{
  label: string
  options: { value: string; label: string }[]
  variant?: 'box' | 'plain'
}>()

const id = useId()
</script>

<template>
  <span class="select" :class="`select--${variant}`">
    <label :for="id" class="sr-only">{{ label }}</label>
    <select :id="id" v-model="model" v-bind="$attrs">
      <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
    </select>
  </span>
</template>

<style scoped>
.select { position: relative; display: inline-block; }
select {
  width: 100%;
  min-height: 46px;
  padding-right: 32px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--color-ink);
  font: inherit;
  appearance: none;
  cursor: pointer;
}
.select--box { display: block; }
.select--box select { padding-left: 14px; border: 1px solid var(--color-border); background: var(--color-white); }
/* Ok işareti CSS ile çizilir: atom başka bir bileşene bağlı olmasın */
.select::after {
  content: '';
  position: absolute;
  top: 50%;
  right: 13px;
  width: 6px;
  height: 6px;
  border: solid currentColor;
  border-width: 0 1.2px 1.2px 0;
  translate: 0 -70%;
  rotate: 45deg;
  pointer-events: none;
}
</style>
