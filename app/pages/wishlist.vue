<script setup lang="ts">
useSeoMeta({ title: 'Wishlist', robots: 'noindex' })
const wishlist = useWishlistStore()
const auth = useAuthStore()
</script>

<template>
  <div class="wishlist">
    <h1>Wishlist</h1>
    <BaseSpinner v-if="!wishlist.ready" label="Loading your wishlist…" />
    <template v-else>
      <p v-if="auth.status === 'ready' && !auth.user">
        <NuxtLink :to="{ path: '/account/login', query: { redirect: '/wishlist' } }">Sign in</NuxtLink>
        to keep your wishlist on every device.
      </p>
      <WishlistProducts v-if="wishlist.count" />
      <div v-else class="wishlist__empty">
        <p>Nothing saved yet. Tap the heart on a product to keep it here.</p>
        <BaseButton :to="SHOP_ALL.to">Start shopping</BaseButton>
      </div>
    </template>
  </div>
</template>

<style scoped>
.wishlist { max-width: 1440px; margin-inline: auto; padding: 56px var(--gutter) 112px; }
h1 { margin-bottom: 16px; font-size: clamp(32px, 3.4vw, 40px); }
h1, .wishlist > p { text-align: center; }
.wishlist > p { margin-bottom: 40px; font-size: 18px; }
.wishlist > p a { text-decoration: underline; text-underline-offset: 4px; }
.wishlist__empty { display: grid; justify-items: center; gap: 24px; padding-top: 32px; text-align: center; }
</style>
