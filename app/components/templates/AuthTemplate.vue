<script setup lang="ts">
/** Giriş, kayıt ve şifre sıfırlama sayfalarının ortak iskeleti: başlık, form, alt bağlantılar */
defineProps<{
  title: string
  text?: string
}>()
</script>

<template>
  <section class="auth">
    <h1>{{ title }}</h1>
    <p v-if="text">{{ text }}</p>
    <div class="auth__form"><slot /></div>
    <div class="auth__links"><slot name="links" /></div>
  </section>
</template>

<style scoped>
.auth { max-width: 420px; margin-inline: auto; padding: 72px 20px 112px; text-align: center; }
h1 { margin-bottom: 12px; font-size: clamp(32px, 3.4vw, 40px); }
.auth__form { margin-top: 28px; }
.auth__links { display: grid; justify-items: center; gap: 4px; margin-top: 24px; }
.auth__links :deep(a) { padding: 6px 0; text-decoration: underline; text-underline-offset: 4px; }
</style>
