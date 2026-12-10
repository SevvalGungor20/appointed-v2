<script setup lang="ts">
/** Üyenin görünen adı ve şifre sıfırlama. E-posta, hesabın kimliği olduğu için değiştirilemez. */
const auth = useAuthStore()
const ui = useUiStore()
const { pending, error, updateName, resetPassword } = useAuthActions()

const form = reactive({ name: auth.user?.name ?? '' })
const { errors, check } = useFormValidation(form, ({ name }) => {
  const message = validateName(name)
  return message ? { name: message } : {}
})

async function save() {
  if (check() && await updateName(form.name.trim())) ui.showToast('Profile saved')
}
async function sendReset() {
  if (auth.user && await resetPassword(auth.user.email)) ui.showToast('Reset link sent to your email')
}
</script>

<template>
  <div class="profile">
    <FormShell submit-label="Save changes" :pending="pending" :error="error" @submit="save">
      <FormField v-model="form.name" label="First name" autocomplete="given-name" :error="errors.name" />
      <BaseInput :model-value="auth.user?.email ?? ''" type="email" label="Email" disabled />
    </FormShell>
    <button type="button" class="profile__reset" :disabled="pending" @click="sendReset">Change your password by email</button>
  </div>
</template>

<style scoped>
.profile { display: grid; justify-items: start; gap: 16px; max-width: 460px; }
.profile > form { width: 100%; }
.profile__reset { padding: 6px 0; text-decoration: underline; text-underline-offset: 4px; }
</style>
