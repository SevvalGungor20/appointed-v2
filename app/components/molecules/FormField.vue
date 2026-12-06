<script setup lang="ts">
import { BaseInput, BaseSelect, BaseTextarea } from '#components'

/** Input, select veya çok satırlı alan + altında hata mesajı. Ek HTML nitelikleri doğrudan alana geçer. */
defineOptions({ inheritAttrs: false })

const model = defineModel<string>({ required: true })
defineProps<{
  label: string
  error?: string
  type?: 'text' | 'email' | 'tel' | 'password'
  /** Verilirse açılır liste çizilir */
  options?: { value: string; label: string }[]
  multiline?: boolean
}>()

const errorId = useId()
// class dış kutuya, kalan nitelikler alanın kendisine gider
const attrs = useAttrs()
const fieldAttrs = computed(() => ({ ...attrs, class: undefined }))
</script>

<template>
  <div class="field" :class="[$attrs.class, { 'has-error': error }]">
    <component
      :is="options ? BaseSelect : multiline ? BaseTextarea : BaseInput"
      v-model="model"
      v-bind="{ ...fieldAttrs, label, ...(options ? { options } : multiline ? {} : { type: type ?? 'text' }) }"
      :aria-invalid="Boolean(error)"
      :aria-describedby="error ? errorId : undefined"
    />
    <p v-if="error" :id="errorId">{{ error }}</p>
  </div>
</template>

<style scoped>
.field p { margin-top: 4px; color: var(--color-terracotta); }
.has-error :deep([aria-invalid='true']) { border-color: var(--color-terracotta); }
</style>
