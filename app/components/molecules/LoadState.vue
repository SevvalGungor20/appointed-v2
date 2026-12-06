<script setup lang="ts">
/** Buluttan gelen listelerin ortak durumları: yükleniyor, hata, boş, dolu */
const { status, empty } = defineProps<{
  status: 'idle' | 'pending' | 'success' | 'error'
  empty: boolean
  /** "Your orders" gibi, hata cümlesinin öznesi */
  what: string
  emptyText: string
}>()
const emit = defineEmits<{ retry: [] }>()
</script>

<template>
  <div v-if="status === 'error'" class="state">
    <BaseAlert>{{ what }} could not be loaded.</BaseAlert>
    <BaseButton variant="widget" @click="emit('retry')">Try again</BaseButton>
  </div>
  <div v-else-if="empty && status !== 'success'" class="state" role="status">
    <span class="sr-only">Loading…</span>
    <BaseSkeleton v-for="n in 3" :key="n" height="64px" />
  </div>
  <p v-else-if="empty">{{ emptyText }}</p>
  <slot v-else />
</template>

<style scoped>
.state { display: grid; gap: 14px; }
.state :deep(.btn) { justify-self: start; }
</style>
