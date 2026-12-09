/**
 * Yalnızca üyelere açık sayfalar. Misafir giriş sayfasına gider, girişten sonra geldiği adrese döner.
 * Oturum bilgisi tarayıcıda olduğu için sunucuda karar verilmez (bu sayfalar zaten CSR'dır).
 */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await useNuxtApp().$authReady()
  // 'unavailable' durumunda yönlendirilmez: sayfa, üyeliğin neden çalışmadığını kendisi söyler
  if (auth.status === 'ready' && !auth.user) {
    return navigateTo({ path: '/account/login', query: { redirect: to.fullPath } }, { replace: true })
  }
})
