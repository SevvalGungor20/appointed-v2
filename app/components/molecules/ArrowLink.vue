<script setup lang="ts">
defineProps<{ to: string }>()
</script>

<template>
  <NuxtLink :to="to" class="arrow-link label-text">
    <slot />
    <BaseIcon name="arrow-right" :size="16" class="arrow-link__icon" />
  </NuxtLink>
</template>

<style scoped>
.arrow-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
}
.arrow-link__icon { transition: transform var(--t-base) var(--ease); }
.arrow-link:hover .arrow-link__icon { transform: translateX(8px); }
</style>
