<script setup lang="ts">
const payment = defineModel<PaymentForm>('payment', { required: true })
defineProps<{
  errors: PaymentErrors
  pending: boolean
}>()
const emit = defineEmits<{ submit: [] }>()

/** Denemeyi kolaylaştırır: gelecek yılın son ayında biten deneme kartı */
function fillTestCard() {
  const year = String(new Date().getFullYear() + 1).slice(2)
  Object.assign(payment.value, { cardName: 'Test Customer', cardNumber: TEST_CARD, expiry: `12/${year}`, cvc: '123' })
}
</script>

<template>
  <FormShell :submit-label="pending ? 'Placing order…' : 'Place demo order'" :pending="pending" @submit="emit('submit')">
    <h2>Payment</h2>
    <BaseAlert tone="info">
      This is a student demo: no payment is taken and nothing ships. Never enter a real card.
      <button type="button" @click="fillTestCard">Fill in the test card</button>
    </BaseAlert>
    <FormField v-model="payment.cardName" label="Name on card" autocomplete="off" :error="errors.cardName" />
    <FormField
      v-model="payment.cardNumber"
      label="Card number"
      inputmode="numeric"
      autocomplete="off"
      :format="formatCardNumber"
      :error="errors.cardNumber"
    />
    <div class="payment__row">
      <FormField
        v-model="payment.expiry"
        label="Expiry (MM/YY)"
        inputmode="numeric"
        autocomplete="off"
        :format="formatExpiry"
        :error="errors.expiry"
      />
      <FormField
        v-model="payment.cvc"
        label="Security code"
        inputmode="numeric"
        autocomplete="off"
        maxlength="4"
        :error="errors.cvc"
      />
    </div>
  </FormShell>
</template>

<style scoped>
h2 { margin-bottom: 4px; font-size: 24px; }
button { text-decoration: underline; text-underline-offset: 4px; }
.payment__row { display: grid; grid-template-columns: 1fr 1fr; align-items: start; gap: 12px; }
</style>
