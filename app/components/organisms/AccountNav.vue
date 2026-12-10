<script setup lang="ts">
const auth = useAuthStore()
const route = useRoute()
const { signOut } = useAuthActions()

// Çıkış başka sekmede de yapılabilir: üyelere açık sayfada misafir kalmasın
watch(() => auth.user, (user) => {
  if (!user) void navigateTo('/account/login', { replace: true })
})
</script>

<template>
  <nav class="account-nav" aria-label="Account">
    <p class="account-nav__name">{{ auth.user?.name || auth.user?.email }}</p>
    <ul>
      <li v-for="link in ACCOUNT_NAV" :key="link.to">
        <NuxtLink
          :to="link.to"
          class="label-text"
          :class="{ 'is-active': isAccountLinkActive(link.to, route.path) }"
          :aria-current="isAccountLinkActive(link.to, route.path) ? 'page' : undefined"
        >
          {{ link.label }}
        </NuxtLink>
      </li>
      <li><button type="button" class="label-text" @click="signOut">Sign out</button></li>
    </ul>
  </nav>
</template>

<style scoped>
.account-nav__name { margin-bottom: 16px; font-family: var(--font-heading); font-size: 22px; font-weight: 300; overflow-wrap: anywhere; }
ul { display: grid; border-top: 1px solid var(--color-border); }
li { border-bottom: 1px solid var(--color-border); }
a,
button { display: block; width: 100%; padding: 14px 0; font-size: 11px; text-align: left; color: var(--color-ink-muted); }
a:hover,
button:hover,
.is-active { color: var(--color-ink); }
.is-active { text-decoration: underline; text-underline-offset: 6px; }
@media (max-width: 860px) {
  ul { grid-auto-flow: column; justify-content: start; gap: 24px; overflow-x: auto; border-top: 0; }
  li { border-bottom: 0; }
  a,
  button { white-space: nowrap; }
}
</style>
