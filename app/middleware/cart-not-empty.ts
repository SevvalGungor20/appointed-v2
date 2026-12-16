/** Ödeme sayfası: sepet boşsa ödenecek bir şey yoktur, sepete dönülür. */
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const cart = useCartStore()
  await useNuxtApp().$cartReady()
  if (!cart.lines.length) return navigateTo('/cart', { replace: true })
})
