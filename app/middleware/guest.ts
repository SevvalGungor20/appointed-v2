/** Giriş, kayıt ve şifre sıfırlama sayfaları: oturumu açık üye bunları görmez, geldiği sayfaya döner. */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await useNuxtApp().$authReady()
  if (auth.user) return navigateTo(safeRedirect(to.query.redirect), { replace: true })
})
