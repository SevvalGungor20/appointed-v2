<script setup lang="ts">
import type { IconName } from '~/utils/icons'

defineProps<{
  icon: IconName
  count: number
}>()
</script>

<template>
  <span class="icon-count">
    <BaseIcon :name="icon" :size="22" />
    <span v-if="count" class="icon-count__badge" aria-hidden="true">{{ count }}</span>
  </span>
</template>

<style scoped>
.icon-count { position: relative; display: block; }
.icon-count__badge {
  position: absolute;
  top: -6px;
  right: -9px;
  min-width: 16px;
  padding-inline: 4px;
  border-radius: 8px;
  background: var(--color-espresso);
  color: var(--color-white);
  font-family: var(--font-label);
  font-size: 10px;
  line-height: 16px;
  text-align: center;
}
</style>
