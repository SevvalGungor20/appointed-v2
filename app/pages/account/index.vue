<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Account', robots: 'noindex' })
const auth = useAuthStore()
</script>

<template>
  <AccountTemplate :title="auth.user?.name ? `Hello, ${auth.user.name}` : 'Hello'" text="Your profile and latest orders.">
    <section>
      <h2>Profile</h2>
      <ProfileForm />
    </section>
    <section>
      <h2>Latest orders</h2>
      <OrderList :limit="3" />
    </section>
  </AccountTemplate>
</template>

<style scoped>
section + section { margin-top: 56px; }
h2 { margin-bottom: 18px; font-size: 26px; }
</style>
