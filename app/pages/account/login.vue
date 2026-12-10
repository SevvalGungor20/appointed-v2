<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Sign in', robots: 'noindex' })
const { linkTo, finish } = useAuthRedirect()
</script>

<template>
  <AuthTemplate title="Sign in" text="See your orders and keep your wishlist on every device.">
    <LoginForm @success="finish" />
    <template #links>
      <NuxtLink :to="linkTo('/account/register')">Create an account</NuxtLink>
      <NuxtLink :to="linkTo('/account/reset-password')">Forgot your password?</NuxtLink>
    </template>
  </AuthTemplate>
</template>
