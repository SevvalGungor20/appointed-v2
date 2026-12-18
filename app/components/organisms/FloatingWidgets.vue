<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <button type="button" class="tab label-text" @click="ui.open('promo')">Enjoy 15% off</button>
  <button type="button" class="rewards" @click="ui.open('rewards')">Rewards</button>
  <button type="button" class="help" aria-label="Help" @click="ui.open('help')">?</button>

  <BaseDialog
    :open="ui.activePanel === 'rewards'"
    label="Rewards"
    placement="corner-left"
    @close="ui.close('rewards')"
  >
    <div class="panel">
      <h2>Rewards</h2>
      <p>Join for free and earn points every time you plan, write, and shop.</p>
      <ul>
        <li><span>Every $1 spent</span><span>10 points</span></li>
        <li><span>Join the newsletter</span><span>100 points</span></li>
      </ul>
      <BaseButton full to="/account">Join now</BaseButton>
      <NuxtLink to="/pages/rewards">How it works</NuxtLink>
    </div>
  </BaseDialog>

  <BaseDialog
    :open="ui.activePanel === 'help'"
    label="Help"
    placement="corner-right"
    @close="ui.close('help')"
  >
    <div class="panel">
      <h2>How can we help?</h2>
      <ul>
        <li><NuxtLink to="/pages/faqs">Frequently asked questions</NuxtLink></li>
        <li><NuxtLink to="/pages/care-repairs">Care &amp; repairs</NuxtLink></li>
        <li><NuxtLink to="/account/orders">Order history</NuxtLink></li>
      </ul>
      <BaseButton full to="/pages/contact">Get in touch</BaseButton>
    </div>
  </BaseDialog>
</template>

<style scoped>
.tab,
.rewards,
.help {
  position: fixed;
  z-index: 40;
  background: var(--color-widget);
  box-shadow: 0 4px 16px rgb(0 0 0 / 0.08);
}
.tab {
  top: 50%;
  left: 0;
  padding: 18px 10px;
  background: var(--color-bg);
  font-size: 11px;
  writing-mode: vertical-rl;
  rotate: 180deg;
  translate: 0 -50%;
  /* Sayfa açıldıktan 2 saniye sonra kenardan kayarak gelir */
  animation: tab-in 400ms var(--ease) 2s backwards;
}
@keyframes tab-in { from { translate: -100% -50%; } }
.rewards {
  bottom: 24px;
  left: 24px;
  padding: 14px 22px;
  font-family: var(--font-label);
  font-size: 14px;
}
.help {
  right: 24px;
  bottom: 24px;
  width: 52px;
  height: 52px;
  border-radius: 18px;
  font-family: var(--font-heading);
  font-size: 28px;
  line-height: 1;
}
.panel { display: grid; gap: 16px; padding: 28px 24px 24px; }
.panel h2 { font-size: 26px; padding-right: 40px; }
.panel li {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-border);
}
.panel > a:not(.btn) { text-align: center; text-decoration: underline; text-underline-offset: 4px; }
@media (max-width: 640px) {
  .tab { display: none; }
  .rewards { bottom: 16px; left: 16px; padding: 10px 16px; }
  .help { right: 16px; bottom: 16px; width: 44px; height: 44px; }
}
</style>
