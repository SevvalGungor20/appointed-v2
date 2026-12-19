<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  text: string
  cta: string
  to: string
  imageDesktop: string
  imageMobile: string
}>()
</script>

<template>
  <section class="hero">
    <picture>
      <source media="(max-width: 767px)" :srcset="imageMobile">
      <img :src="imageDesktop" alt="" fetchpriority="high">
    </picture>
    <div class="hero__content">
      <p class="label-text">{{ eyebrow }}</p>
      <h1>{{ title }}</h1>
      <p class="hero__text">{{ text }}</p>
      <BaseButton variant="light" :to="to">{{ cta }}</BaseButton>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  aspect-ratio: 100 / 62;
  min-height: 560px;
  max-height: 100vh;
  width: 100%;
  overflow: hidden;
  background: #4a4642;
  color: var(--color-white);
}
picture { position: absolute; inset: 0; }
img { width: 100%; height: 100%; object-fit: cover; }
.hero__content {
  position: relative;
  align-self: end;
  justify-self: end;
  max-width: 760px;
  padding: 0 clamp(24px, 9vw, 140px) clamp(48px, 7vw, 96px) 24px;
  text-align: right;
}
.label-text { font-size: 12px; letter-spacing: 0.12em; }
/* Dar tutulur: başlık iki satıra bölünür, geniş ekranda defterlerin üstüne taşmaz */
h1 { max-width: 7.7em; margin: 14px 0 16px auto; text-wrap: balance; font-size: clamp(38px, 3.8vw, 56px); }
.hero__text { max-width: 480px; text-wrap: balance; margin: 0 0 24px auto; font-size: 18px; font-weight: 500; }
@media (max-width: 767px) {
  .hero { aspect-ratio: 4 / 6; min-height: 620px; }
  .hero__content { justify-self: center; padding: 0 24px 48px; text-align: center; }
  h1, .hero__text { margin-inline: auto; }
}
</style>
