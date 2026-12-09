import type { Backend } from '~/services/backend'
import { startCartSync } from '~/services/cart-sync'
import { startWishlistSync } from '~/services/wishlist-sync'
import { until } from '~/utils/until'

/**
 * Kullanıcıya özel veriler: oturum, sepet ve favoriler. Sunucu bunları bilemez; bu yüzden sayfa hazır
 * olduktan sonra yüklenir, yoksa sunucunun ve tarayıcının HTML'i farklı olurdu (hydration hatası).
 * Firebase ayrı bir dosya olarak iner, ilk açılış yavaşlamaz.
 *
 * - $backend(): bulut servisi, Firebase ayarlanmamışsa null
 * - $authReady(): oturum bilgisi kesinleşene kadar bekler (middleware'ler kullanır)
 * - $cartReady(): sepet kesinleşene kadar bekler
 */
export default defineNuxtPlugin((nuxtApp) => {
  const { firebase, firebaseEmulator } = useRuntimeConfig().public
  const auth = useAuthStore()
  const cart = useCartStore()
  const wishlist = useWishlistStore()
  const ui = useUiStore()

  let loading: Promise<Backend | null> | undefined
  function backend(): Promise<Backend | null> {
    if (!firebaseEmulator && !firebase.apiKey) return Promise.resolve(null)
    return loading ??= import('~/services/firebase')
      .then((m) => m.createFirebaseBackend(firebase, firebaseEmulator))
      .catch((error) => {
        console.error('Firebase could not be loaded', error)
        return null
      })
  }

  async function start() {
    // Sepet, Firebase beklenmeden tarayıcıdaki kopyadan görünür
    nuxtApp.runWithContext(() => startCartSync({
      auth,
      cart,
      backend,
      storage: {
        read: () => readStorage('cart'),
        write: (lines) => writeStorage('cart', lines),
        readOwner: () => readStorage('cart-owner'),
        writeOwner: (uid) => writeStorage('cart-owner', uid),
      },
      onError: () => ui.showToast('Your bag could not be synced'),
    }))
    // Başka sekmede yapılan değişiklik bu sekmeye de yansır
    window.addEventListener('storage', ({ key }) => {
      if (key === storageKey('cart')) cart.restore(readStorage('cart'))
      if (key === storageKey('wishlist') && !auth.user) wishlist.restore(readStorage('wishlist'))
    })

    const service = await backend()
    nuxtApp.runWithContext(() => startWishlistSync({
      auth,
      wishlist,
      backend: service,
      storage: {
        read: () => readStorage('wishlist'),
        write: (handles) => writeStorage('wishlist', handles),
      },
      onError: () => ui.showToast('Your wishlist could not be synced'),
    }))
    if (service) service.onUserChange(auth.setUser)
    else auth.setUnavailable()
  }

  /** Normalde sayfa hazır olunca başlar; doğrudan açılan korumalı sayfada middleware daha erken başlatır. */
  let started: Promise<void> | undefined
  const startOnce = () => (started ??= start())
  onNuxtReady(startOnce)

  async function authReady() {
    await startOnce()
    await until(() => auth.status !== 'loading')
  }
  async function cartReady() {
    void startOnce()
    await until(() => cart.restored)
  }

  return { provide: { backend, authReady, cartReady } }
})
