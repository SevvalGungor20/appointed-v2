<script setup lang="ts">
const emit = defineEmits<{ success: [] }>()

const { pending, error, signUp } = useAuthActions()
const form = reactive<RegisterFields>({ name: '', email: '', password: '', confirm: '' })
const { errors, check } = useFormValidation(form, validateRegister)

async function submit() {
  if (check() && await signUp(form.name.trim(), form.email.trim(), form.password)) emit('success')
}
</script>

<template>
  <FormShell submit-label="Create account" :pending="pending" :error="error" @submit="submit">
    <FormField v-model="form.name" label="First name" autocomplete="given-name" :error="errors.name" />
    <FormField v-model="form.email" type="email" label="Email" autocomplete="email" :error="errors.email" />
    <FormField
      v-model="form.password"
      type="password"
      :label="`Password (at least ${MIN_PASSWORD_LENGTH} characters)`"
      autocomplete="new-password"
      :error="errors.password"
    />
    <FormField
      v-model="form.confirm"
      type="password"
      label="Repeat your password"
      autocomplete="new-password"
      :error="errors.confirm"
    />
  </FormShell>
</template>
