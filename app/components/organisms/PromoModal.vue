<script setup lang="ts">
/** İndirim penceresi. Ne zaman kendiliğinden açılacağına usePromoPrompt karar verir. */
const ui = useUiStore()
const { status, subscribe } = useNewsletter()
const email = ref('')
</script>

<template>
  <BaseDialog :open="ui.activePanel === 'promo'" label="15% off your first order" @close="ui.close('promo')">
    <div class="promo">
      <img src="/images/home/showcase-year.svg" alt="" width="1400" height="1400">
      <div class="promo__body">
        <BrandLogo />
        <h2>Enjoy 15% Off Your First Order</h2>
        <template v-if="status === 'success'">
          <p role="status">Thank you! Use code <strong>WELCOME15</strong> at checkout.</p>
          <BaseButton full @click="ui.close('promo')">Continue shopping</BaseButton>
        </template>
        <template v-else>
          <p>Be the first to hear about new collections, planning ideas, and member offers.</p>
          <form @submit.prevent="subscribe(email.trim())">
            <BaseInput v-model="email" type="email" label="Email" autocomplete="email" required />
            <BaseButton type="submit" full :disabled="status === 'pending'">Join now</BaseButton>
          </form>
          <p v-if="status === 'error'" role="alert">Something went wrong. Please try again.</p>
        </template>
      </div>
    </div>
  </BaseDialog>
</template>

<style scoped>
.promo { display: grid; grid-template-columns: 1fr 1fr; background: #efeee6; }
.promo > img { width: 100%; height: 100%; object-fit: cover; }
.promo__body {
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 20px;
  padding: 64px 40px;
  text-align: center;
}
h2 { font-size: 30px; line-height: 1.25; }
form { display: grid; gap: 14px; width: 100%; }
@media (max-width: 640px) {
  .promo { grid-template-columns: 1fr; }
  .promo > img { height: 180px; }
  .promo__body { padding: 32px 24px; }
}
</style>
