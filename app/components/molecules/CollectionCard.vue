<script setup lang="ts">
defineProps<{
  title: string
  image: string
  to: string
}>()
</script>

<template>
  <NuxtLink :to="to" class="collection-card">
    <span class="collection-card__media"><img :src="image" alt="" width="600" height="720" loading="lazy"></span>
    <span class="collection-card__title">{{ title }}<BaseIcon name="arrow-right" :size="18" class="collection-card__arrow" /></span>
  </NuxtLink>
</template>

<style scoped>
.collection-card { display: block; }
.collection-card__media { display: block; aspect-ratio: 5 / 6; overflow: hidden; background: var(--color-surface); }
img { width: 100%; height: 100%; object-fit: cover; }
.collection-card__arrow { transition: transform var(--t-base) var(--ease); }
.collection-card:hover .collection-card__arrow { transform: translateX(8px); }
.collection-card__title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 14px;
  font-family: var(--font-heading);
  font-size: 20px;
  font-weight: 300;
}
</style>
