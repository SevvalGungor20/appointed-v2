<script setup lang="ts">
/** İçerik sayfaları ve blog yazılarının ortak iskeleti: başlık alanı + bloklar */
defineProps<{
  title: string
  eyebrow?: string
  intro?: string
  image?: string
}>()
</script>

<template>
  <div>
    <slot name="nav" />
    <header :class="{ 'has-image': image }">
      <div class="heading">
        <p v-if="eyebrow" class="label-text">{{ eyebrow }}</p>
        <h1>{{ title }}</h1>
        <p v-if="intro" class="heading__intro">{{ intro }}</p>
      </div>
      <img v-if="image" :src="image" alt="">
    </header>
    <div class="content"><slot /></div>
  </div>
</template>

<style scoped>
.heading { display: grid; justify-items: center; gap: 16px; padding: 56px var(--gutter); text-align: center; }
.label-text { font-size: 12px; }
h1 { font-size: clamp(34px, 3.6vw, 44px); }
.heading__intro { max-width: 56ch; font-size: 19px; }
.has-image { background: var(--color-surface); }
img { width: 100%; height: clamp(260px, 38vw, 560px); object-fit: cover; }
.content { padding: 24px var(--gutter) 112px; }
.has-image + .content { padding-top: 72px; }
</style>
