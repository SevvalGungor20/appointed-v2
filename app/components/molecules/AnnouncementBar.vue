<script setup lang="ts">
import type { NavLink } from '~/utils/navigation'

/** Üst şerit: birden çok duyuru varsa 5 saniyede bir yumuşakça değişir, üzerine gelince veya odaklanınca durur */
const { messages } = defineProps<{ messages: NavLink[] }>()
const { index, paused } = useRotation(() => messages.length, 5000)
</script>

<template>
  <div
    class="announcement label-text"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <NuxtLink v-for="(message, i) in messages" :key="message.to" :to="message.to" :class="{ 'is-current': i === index }">
      {{ message.label }}
    </NuxtLink>
  </div>
</template>

<style scoped>
/* Duyurular aynı hücrede üst üste durur, şeridin yüksekliği değişmez */
.announcement {
  display: grid;
  background: var(--color-espresso);
  color: var(--color-white);
  font-size: 12px;
  letter-spacing: 0.14em;
  text-align: center;
}
a {
  grid-area: 1 / 1;
  align-self: center;
  padding: 14px 16px;
  opacity: 0;
  visibility: hidden;
  transition: opacity 500ms ease-in-out, visibility 500ms ease-in-out;
}
.is-current { opacity: 1; visibility: visible; }
</style>
