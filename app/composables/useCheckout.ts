import type { CheckoutForm, ShippingMethodId } from '#shared/types/order'

/** Üç adımlı ödemenin durumu, doğrulaması ve siparişi oluşturma. Adım adres çubuğunda durur, geri tuşu çalışır. */
export function useCheckout() {
  const { $backend } = useNuxtApp()
  const route = useRoute()
  const cart = useCartStore()
  const orders = useOrderStore()
  const auth = useAuthStore()
  const { addresses, save: saveToBook } = useAddresses()

  const form = reactive<CheckoutForm>({ email: '', ...emptyAddress() })
  // Üyenin e-postası hazır gelir, elle yazılmışsa üzerine yazılmaz
  watch(() => auth.user, (user) => {
    if (user && !form.email) form.email = user.email
  }, { immediate: true })
  /** Yeni girilen adres sipariş verilince deftere de eklensin mi */
  const saveAddress = ref(false)

  const shippingMethod = ref<ShippingMethodId>('standard')
  // Yalnızca bu sayfanın belleğindedir: hiçbir yere kaydedilmez, siparişe yazılmaz
  const payment = reactive<PaymentForm>({ cardName: '', cardNumber: '', expiry: '', cvc: '' })
  const pending = ref(false)

  const addressStep = useFormValidation(form, validateCheckout)
  const paymentStep = useFormValidation(payment, (value) => validatePayment(value))

  const steps = computed(() => checkoutSteps(cart.shippable))
  const step = computed(() =>
    resolveStep(route.query.step, steps.value, Object.keys(validateCheckout(form)).length === 0))

  const totals = computed(() => calculateTotals({
    subtotal: cart.subtotal,
    discountCode: cart.discountCode,
    shippingMethod: shippingMethod.value,
    shippable: cart.shippable,
  }))

  const goTo = (target: CheckoutStep, replace = false) =>
    navigateTo({ path: '/checkout', query: target === 'address' ? {} : { step: target } }, { replace })

  // Açılamayan adım adres çubuğunda kalmaz; kalsaydı form dolduğu anda sayfa kendiliğinden o adıma atlardı
  watch(() => route.query.step, (requested) => {
    if (requested && requested !== step.value) void goTo(step.value, true)
  }, { immediate: true })

  /** Bulunulan adım geçerliyse sonrakine geçer. */
  async function next() {
    if (step.value === 'address' && !addressStep.check()) return
    const target = steps.value[steps.value.indexOf(step.value) + 1]
    if (target) await goTo(target)
  }

  async function placeOrder() {
    if (pending.value || !cart.lines.length || !paymentStep.check()) return

    pending.value = true
    const order = orders.create({
      customer: { ...form },
      shippingMethod: shippingMethod.value,
      lines: cart.lines.map((line) => ({ ...line, options: [...line.options] })),
      totals: { ...totals.value },
    })
    const { user } = auth
    if (user) {
      try {
        const backend = await $backend()
        await backend?.saveOrder(user.uid, order)
        orders.saveStatus = backend ? 'saved' : 'failed'
      } catch {
        // Demo sipariş yine onaylanır, onay sayfası kaydedilemediğini söyler
        orders.saveStatus = 'failed'
      }
      if (saveAddress.value) await saveToBook(pickAddress(form), undefined, '')
    }
    await navigateTo('/checkout/success', { replace: true })
    cart.clear()
  }

  return {
    form, addresses, saveAddress, addressErrors: addressStep.errors,
    shippingMethod,
    payment, paymentErrors: paymentStep.errors,
    steps, step, goTo, next, totals, pending, placeOrder,
  }
}
