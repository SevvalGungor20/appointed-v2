<script setup lang="ts">
/** Gösterilecek bir şey olmadığında başlık, açıklama ve alışverişe dönüş */
defineProps<{
  title: string
  text?: string
}>()
</script>

<template>
  <div class="empty">
    <h1>{{ title }}</h1>
    <p v-if="text">{{ text }}</p>
    <BaseButton :to="SHOP_ALL.to">Start shopping</BaseButton>
  </div>
</template>

<style scoped>
.empty { display: grid; justify-items: center; gap: 24px; padding: 120px 24px; text-align: center; }
h1 { font-size: 36px; }
</style>
