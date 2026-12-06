<script setup lang="ts">
/**
 * Bütün formların ortak kabuğu: alanlar, gönderim hatası ve buton. Tarayıcının kendi uyarıları kapalıdır;
 * hatalar alanların altında görünür ve gönderimden sonra ilk hatalı alana odaklanılır.
 */
const { pending = false, error = '' } = defineProps<{
  submitLabel: string
  pending?: boolean
  /** Alanlara değil gönderime ait hata, ör. "Incorrect email or password." */
  error?: string
}>()
const emit = defineEmits<{ submit: [] }>()

const root = useTemplateRef('root')

async function onSubmit() {
  emit('submit')
  await nextTick()
  root.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
}
</script>

<template>
  <form ref="root" class="form" novalidate @submit.prevent="onSubmit">
    <slot />
    <BaseAlert v-if="error">{{ error }}</BaseAlert>
    <BaseButton type="submit" full :disabled="pending">{{ pending ? 'Please wait…' : submitLabel }}</BaseButton>
  </form>
</template>

<style scoped>
.form { display: grid; gap: 12px; text-align: left; }
</style>
