<script setup lang="ts">
/** Ödeme adımları. Geçilmiş adımlara dönülebilir, ileridekiler tıklanmaz. */
const { steps, current } = defineProps<{
  steps: CheckoutStep[]
  current: CheckoutStep
}>()
const emit = defineEmits<{ select: [step: CheckoutStep] }>()

const currentIndex = computed(() => steps.indexOf(current))
</script>

<template>
  <nav aria-label="Checkout steps">
    <ol>
      <li v-for="(step, i) in steps" :key="step" class="label-text" :class="{ 'is-current': step === current }">
        <button v-if="i < currentIndex" type="button" @click="emit('select', step)">{{ i + 1 }}. {{ STEP_LABELS[step] }}</button>
        <span v-else :aria-current="step === current ? 'step' : undefined">{{ i + 1 }}. {{ STEP_LABELS[step] }}</span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
ol { display: flex; flex-wrap: wrap; gap: 0 28px; margin-bottom: 32px; border-bottom: 1px solid var(--color-border); }
li { display: flex; align-items: center; padding: 12px 0; border-bottom: 1px solid transparent; margin-bottom: -1px; font-size: 11px; color: var(--color-ink-muted); }
.is-current { border-color: var(--color-ink); color: var(--color-ink); }
button { min-height: 24px; text-transform: inherit; letter-spacing: inherit; text-decoration: underline; text-underline-offset: 5px; }
</style>
