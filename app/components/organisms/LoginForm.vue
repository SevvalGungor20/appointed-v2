<script setup lang="ts">
/** Giriş formu: giriş sayfası ve giriş penceresi ortak kullanır. */
const emit = defineEmits<{ success: [] }>()

const { pending, error, signIn } = useAuthActions()
const form = reactive<LoginFields>({ email: '', password: '' })
const { errors, check } = useFormValidation(form, validateLogin)

async function submit() {
  if (check() && await signIn(form.email.trim(), form.password)) emit('success')
}
</script>

<template>
  <FormShell submit-label="Sign in" :pending="pending" :error="error" @submit="submit">
    <FormField v-model="form.email" type="email" label="Email" autocomplete="email" :error="errors.email" />
    <FormField
      v-model="form.password"
      type="password"
      label="Password"
      autocomplete="current-password"
      :error="errors.password"
    />
  </FormShell>
</template>
