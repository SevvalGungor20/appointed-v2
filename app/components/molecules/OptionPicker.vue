<script setup lang="ts">
import type { ProductOption } from '#shared/types/catalog'

const model = defineModel<string>({ required: true })

const { option, unavailable = [] } = defineProps<{
  option: ProductOption
  /** Stokta olmayan değerler: seçilebilir ama soluk gösterilir */
  unavailable?: string[]
}>()

const group = useId()
const isColor = computed(() => option.name === 'Color')
const groups = computed(() => optionGroups(option))
</script>

<template>
  <div class="picker">
    <!-- Gruplar aynı `name` değerini paylaşır: hepsinden tek seçim yapılır -->
    <fieldset v-for="{ title, values } in groups" :key="title">
      <legend>{{ title }}</legend>
      <div class="values">
        <label
          v-for="value in values"
          :key="value"
          :class="[isColor ? 'color' : 'text', { 'is-unavailable': unavailable.includes(value) }]"
        >
          <input v-model="model" type="radio" class="sr-only" :name="group" :value="value">
          <template v-if="isColor">
            <ColorSwatch :color="value" :size="20" />
            <span class="sr-only">{{ value }}</span>
          </template>
          <template v-else>{{ value }}</template>
        </label>
      </div>
      <p v-if="isColor && values.includes(model)" class="chosen">{{ model }}</p>
    </fieldset>
  </div>
</template>

<style scoped>
.picker { display: grid; gap: 14px; }
.chosen { margin-top: 6px; font-style: italic; color: var(--color-ink-muted); }
legend { margin-bottom: 10px; padding: 0; }
.values {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
label { position: relative; cursor: pointer; }

.color {
  display: grid;
  padding: 4px;
  border: 1px solid transparent;
  border-radius: 50%;
  transition: border-color var(--t-quick) ease-in-out;
}
.color:has(:checked) { border-color: var(--color-ink); }

.text {
  padding: 8px 16px;
  border: 1px solid var(--color-border);
  background: var(--color-white);
  transition: border-color var(--t-quick) ease-in-out, background-color var(--t-quick) ease-in-out;
}
.text:has(:checked) {
  border-color: color-mix(in srgb, var(--color-widget), var(--color-ink) 45%);
  background: var(--color-widget);
}

label:has(:focus-visible) { outline: 2px solid var(--color-ink); outline-offset: 2px; }
.is-unavailable { opacity: 0.4; }
.text.is-unavailable { text-decoration: line-through; }
</style>
