<script setup lang="ts">
defineProps<{ label: string }>()
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <button type="button" class="tag" :aria-label="`Remove filter: ${label}`" @click="emit('remove')">
    {{ label }} <span aria-hidden="true">×</span>
  </button>
</template>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 34px;
  padding: 4px 12px;
  background: var(--color-widget);
}
.tag:hover { background: var(--color-border); }
</style>
