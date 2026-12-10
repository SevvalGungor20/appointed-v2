<script setup lang="ts">
/** İçeriği yalnızca üyeye gösterir. Yönlendirmeyi middleware yapar; burası ara durumları anlatır. */
const auth = useAuthStore()
</script>

<template>
  <slot v-if="auth.user" />
  <div v-else class="gate">
    <BaseAlert v-if="auth.status === 'unavailable'">Accounts are not available right now.</BaseAlert>
    <BaseSpinner v-else label="Loading your account…" />
  </div>
</template>

<style scoped>
.gate { display: grid; justify-content: center; padding: 120px 24px; }
</style>
