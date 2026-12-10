<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Reset password', robots: 'noindex' })
const { linkTo } = useAuthRedirect()
const { pending, error, resetPassword } = useAuthActions()

const form = reactive({ email: '' })
const { errors, check } = useFormValidation(form, validateReset)
const sent = ref(false)

async function submit() {
  if (check()) sent.value = await resetPassword(form.email.trim())
}
</script>

<template>
  <AuthTemplate
    :title="sent ? 'Check your email' : 'Reset password'"
    :text="sent ? undefined : 'Enter your email and we\'ll send you a link.'"
  >
    <p v-if="sent" role="status">If an account exists for {{ form.email }}, a reset link is on its way.</p>
    <FormShell v-else submit-label="Send link" :pending="pending" :error="error" @submit="submit">
      <FormField v-model="form.email" type="email" label="Email" autocomplete="email" :error="errors.email" />
    </FormShell>
    <template #links>
      <NuxtLink :to="linkTo('/account/login')">Back to sign in</NuxtLink>
    </template>
  </AuthTemplate>
</template>
