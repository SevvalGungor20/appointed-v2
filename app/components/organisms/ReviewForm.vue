<script setup lang="ts">
import type { Review, ReviewForm } from '#shared/types/review'

const { existing, pending = false } = defineProps<{
  /** Üyenin bu ürüne daha önce yazdığı yorum */
  existing?: Review
  pending?: boolean
}>()
const emit = defineEmits<{ save: [form: ReviewForm] }>()

const form = reactive<ReviewForm>({ rating: existing?.rating ?? 0, text: existing?.text ?? '' })
const { errors, check } = useFormValidation(form, validateReview)

function submit() {
  if (check()) emit('save', { ...form })
}
</script>

<template>
  <FormShell :submit-label="existing ? 'Update review' : 'Post review'" :pending="pending" @submit="submit">
    <RatingInput v-model="form.rating" :error="errors.rating" />
    <FormField v-model="form.text" label="Your review" multiline maxlength="1000" :error="errors.text" />
  </FormShell>
</template>
