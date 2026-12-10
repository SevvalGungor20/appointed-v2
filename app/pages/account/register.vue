<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Create an account', robots: 'noindex' })
const { linkTo, finish } = useAuthRedirect()
</script>

<template>
  <AuthTemplate title="Create an account" text="Student demo: please don't reuse a password from another site.">
    <RegisterForm @success="finish" />
    <template #links>
      <NuxtLink :to="linkTo('/account/login')">Already have an account? Sign in</NuxtLink>
    </template>
  </AuthTemplate>
</template>
