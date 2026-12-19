<script setup lang="ts">
defineProps<{
  title: string
  panels: { title: string; image: string; to: string }[]
}>()
</script>

<template>
  <section>
    <h2 v-reveal:title>{{ title }}</h2>
    <div class="panels">
      <article v-for="(panel, i) in panels" :key="panel.to" v-reveal:card="i + 1">
        <img :src="panel.image" alt="" loading="lazy">
        <div class="panels__content">
          <h3>{{ panel.title }}</h3>
          <BaseButton :to="panel.to">Shop now</BaseButton>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
section { padding-top: 80px; }
h2 { margin: 0 24px 40px; font-size: clamp(30px, 3.4vw, 40px); text-align: center; }
.panels { display: grid; grid-template-columns: 1fr 1fr; }
article { position: relative; aspect-ratio: 1; overflow: hidden; }
img { width: 100%; height: 100%; object-fit: cover; }
.panels__content { position: absolute; inset: auto 0 0; padding: 40px 24px; text-align: center; }
h3 { margin-bottom: 18px; font-size: clamp(28px, 3vw, 48px); }
@media (max-width: 640px) {
  section { padding-top: 56px; }
  .panels { grid-template-columns: 1fr; }
}
</style>
