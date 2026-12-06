<script setup lang="ts">
defineOptions({ inheritAttrs: false })

const model = defineModel<string>({ required: true })
defineProps<{ label: string }>()

const id = useId()
</script>

<template>
  <label :for="id" class="sr-only">{{ label }}</label>
  <textarea :id="id" v-model="model" :placeholder="label" rows="6" v-bind="$attrs" />
</template>

<style scoped>
textarea {
  display: block;
  width: 100%;
  padding: 12px 14px;
  border: 1px solid var(--color-border);
  border-radius: 0;
  background: var(--color-white);
  color: var(--color-ink);
  font: inherit;
  resize: vertical;
}
textarea::placeholder { color: var(--color-ink-muted); opacity: 1; }
</style>
