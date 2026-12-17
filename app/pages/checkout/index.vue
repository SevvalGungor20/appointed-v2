<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: 'cart-not-empty' })
useSeoMeta({ title: 'Checkout', robots: 'noindex' })

const cart = useCartStore()
const auth = useAuthStore()
const {
  form, addresses, saveAddress, addressErrors, shippingMethod, payment, paymentErrors,
  steps, step, goTo, next, totals, pending, placeOrder,
} = useCheckout()
const invalidCode = ref(false)

// Yalnızca adresin sorgusu değiştiği için sayfa kendiliğinden başa dönmez
watch(step, () => window.scrollTo(0, 0))
</script>

<template>
  <SummaryTemplate v-if="cart.lines.length" title="Checkout">
    <CheckoutSteps :steps="steps" :current="step" @select="goTo" />

    <template v-if="step === 'address'">
      <p v-if="auth.status === 'ready' && !auth.user" class="signin">
        <NuxtLink :to="{ path: '/account/login', query: { redirect: '/checkout' } }">Sign in</NuxtLink>
        to save this order to your account.
      </p>
      <CheckoutAddress
        v-model:save-address="saveAddress"
        :form="form"
        :errors="addressErrors"
        :addresses="addresses"
        :shippable="cart.shippable"
        :signed-in="Boolean(auth.user)"
        @next="next"
      />
    </template>
    <CheckoutShipping v-else-if="step === 'shipping'" v-model="shippingMethod" :subtotal="cart.subtotal" @next="next" />
    <CheckoutPayment v-else :payment="payment" :errors="paymentErrors" :pending="pending" @submit="placeOrder" />

    <template #summary>
      <OrderLines :lines="cart.lines" />
      <DiscountForm
        :applied="cart.discountCode"
        :invalid="invalidCode"
        @apply="invalidCode = !cart.applyDiscount($event)"
        @remove="cart.removeDiscount"
      />
      <TotalsList :totals="totals" />
    </template>
  </SummaryTemplate>

  <!-- Sepet, ödeme açıkken başka sekmede boşaltılabilir -->
  <EmptyState v-else title="Your bag is empty" />
</template>

<style scoped>
.signin { margin-bottom: 24px; }
.signin a { text-decoration: underline; text-underline-offset: 4px; }
</style>
