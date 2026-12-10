<template>
  <!-- Hesap alanı: sitenin normal başlığı ve footer'ı içinde, solda hesap menüsü -->
  <div>
    <NuxtLayout name="default">
      <AccountGate>
        <div class="account">
          <AccountNav />
          <div class="account__content"><slot /></div>
        </div>
      </AccountGate>
    </NuxtLayout>
  </div>
</template>

<style scoped>
.account {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  align-items: start;
  gap: 32px clamp(32px, 6vw, 88px);
  max-width: 1200px;
  margin-inline: auto;
  padding: 56px var(--gutter) 112px;
}
@media (max-width: 860px) {
  .account { grid-template-columns: minmax(0, 1fr); padding-top: 24px; }
}
</style>
