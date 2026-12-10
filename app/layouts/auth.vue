<template>
  <!-- Giriş, kayıt ve şifre sıfırlama: menü ve footer yok, yalnızca logo ve form -->
  <div class="auth-layout">
    <header>
      <NuxtLink to="/" aria-label="Appointed home"><BrandLogo /></NuxtLink>
    </header>
    <main><slot /></main>
    <footer>
      <NuxtLink v-for="link in LEGAL_NAV" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
      <span>Student project, not affiliated with Appointed.</span>
    </footer>
  </div>
</template>

<style scoped>
.auth-layout { display: grid; grid-template-rows: auto 1fr auto; min-height: 100vh; }
header { display: grid; justify-items: center; padding: 28px 20px 0; }
footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 24px;
  padding: 20px;
  border-top: 1px solid var(--color-border);
  color: var(--color-ink-muted);
}
footer a:hover { text-decoration: underline; }
</style>
