<script setup lang="ts">
/** Sayfadan ayrılmadan giriş: header'daki hesap ikonu ve yorum yazma düğmesi açar. */
const ui = useUiStore()
const route = useRoute()

function onSuccess() {
  ui.close('login')
  ui.showToast('Welcome back')
}
const linkTo = (path: string) => ({ path, query: { redirect: route.fullPath } })
</script>

<template>
  <BaseDialog :open="ui.activePanel === 'login'" label="Sign in" placement="small" @close="ui.close('login')">
    <div class="login">
      <h2>Sign in</h2>
      <p>See your orders, addresses, and wishlist on every device.</p>
      <LoginForm @success="onSuccess" />
      <div class="login__links">
        <NuxtLink :to="linkTo('/account/register')">Create an account</NuxtLink>
        <NuxtLink :to="linkTo('/account/reset-password')">Forgot your password?</NuxtLink>
      </div>
    </div>
  </BaseDialog>
</template>

<style scoped>
.login { padding: 48px 32px 32px; text-align: center; }
h2 { margin-bottom: 10px; font-size: 30px; }
p { margin-bottom: 24px; }
.login__links { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 24px; margin-top: 20px; }
.login__links a { padding: 6px 0; text-decoration: underline; text-underline-offset: 4px; }
</style>
