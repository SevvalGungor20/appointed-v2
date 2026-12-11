<script setup lang="ts">
import type { Cents } from '#shared/types/catalog'

const { min, max } = defineProps<{
  min: Cents | null
  max: Cents | null
}>()
const emit = defineEmits<{ apply: [range: { minPrice: Cents | null; maxPrice: Cents | null }] }>()

const toText = (cents: Cents | null) => (cents === null ? '' : String(cents / 100))
const from = ref('')
const to = ref('')
watch(() => [min, max] as const, ([a, b]) => {
  from.value = toText(a)
  to.value = toText(b)
}, { immediate: true })

function apply() {
  emit('apply', { minPrice: dollarsToCents(from.value), maxPrice: dollarsToCents(to.value) })
}
</script>

<template>
  <form class="range" @submit.prevent="apply">
    <BaseInput v-model="from" label="From $" inputmode="decimal" />
    <BaseInput v-model="to" label="To $" inputmode="decimal" />
    <BaseButton type="submit">Apply</BaseButton>
  </form>
</template>

<style scoped>
.range { display: grid; grid-template-columns: 90px 90px; gap: 10px; }
.range > button { grid-column: 1 / -1; }
</style>
