<script setup lang="ts">
/** 1-5 yıldız seçimi. Yıldızlar gerçek radyo düğmeleridir, klavyeyle de seçilir. */
const model = defineModel<number>({ required: true })
defineProps<{ error?: string }>()

const id = useId()
const hovered = ref(0)
const shown = computed(() => hovered.value || model.value)
</script>

<template>
  <fieldset>
    <legend>Your rating</legend>
    <div class="rating" @mouseleave="hovered = 0">
      <label v-for="n in 5" :key="n" :class="{ 'is-on': n <= shown }" @mouseenter="hovered = n">
        <input
          v-model="model"
          type="radio"
          class="sr-only"
          :name="id"
          :value="n"
          :aria-invalid="Boolean(error)"
          :aria-describedby="error ? `${id}-error` : undefined"
        >
        <span aria-hidden="true">★</span><span class="sr-only">{{ n }} star{{ n === 1 ? '' : 's' }}</span>
      </label>
    </div>
    <p v-if="error" :id="`${id}-error`">{{ error }}</p>
  </fieldset>
</template>

<style scoped>
legend { padding: 0; }
.rating { display: inline-flex; }
label { position: relative; padding: 4px 3px; color: var(--color-border); font-size: 28px; line-height: 1; cursor: pointer; }
label.is-on { color: var(--color-espresso); }
label:has(:focus-visible) { outline: 2px solid var(--color-ink); }
p { color: var(--color-terracotta); }
</style>
