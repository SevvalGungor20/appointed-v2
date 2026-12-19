<script setup lang="ts">
defineProps<{
  eyebrow: string
  text: string
  image: string
  imageAlt: string
  cta: string
  to: string
}>()
</script>

<template>
  <section class="split">
    <img v-reveal:image :src="image" :alt="imageAlt" loading="lazy">
    <div class="split__content">
      <h2 v-reveal:label class="label-text">{{ eyebrow }}</h2>
      <p v-reveal:side="3">{{ text }}</p>
      <ArrowLink v-reveal:side="3" :to="to">{{ cta }}</ArrowLink>
    </div>
  </section>
</template>

<style scoped>
.split { display: grid; grid-template-columns: 1fr 1fr; max-width: 1384px; margin-inline: auto; padding: 0 var(--gutter); }
img { width: 100%; height: 100%; max-height: 720px; object-fit: cover; }
.split__content { align-self: center; max-width: 580px; padding: 48px clamp(24px, 4.4vw, 64px); }
h2 { font-size: 10px; }
p { margin: 20px 0 28px; font-family: var(--font-heading); font-size: clamp(24px, 2vw, 30px); font-weight: 300; line-height: 1.3; }
@media (max-width: 767px) {
  .split { grid-template-columns: 1fr; }
  .split__content { padding-inline: 0; }
}
</style>
