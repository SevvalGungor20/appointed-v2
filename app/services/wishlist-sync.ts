import { watch } from 'vue'
import type { useAuthStore } from '../stores/auth'
import type { useWishlistStore } from '../stores/wishlist'
import type { Backend } from './backend'

/**
 * Favorilerin nerede duracağını yönetir:
 * - Misafir: tarayıcı deposunda.
 * - Üye: yalnızca bulutta. Giriş anında misafirken seçilenler hesaba eklenir ve
 *   tarayıcıdaki kopya silinir; yoksa başka cihazda kaldırılan ürün geri gelirdi.
 */
export function startWishlistSync(options: {
  auth: ReturnType<typeof useAuthStore>
  wishlist: ReturnType<typeof useWishlistStore>
  backend: Pick<Backend, 'loadWishlist' | 'saveWishlist'> | null
  storage: { read: () => unknown; write: (handles: string[]) => void }
  onError: () => void
}) {
  const { auth, wishlist, backend, storage, onError } = options
  /** Bulut listesi başarıyla okunan üye. Okunmadan yazılsaydı eldeki eksik liste buluttakini silerdi. */
  let syncedUid: string | null = null
  /** İşlemi başlatılmış üye. Kullanıcı ve durum ayrı ayrı değiştiği için önceki değere bakmak yetmez. */
  let activeUid: string | null = null
  // Art arda tıklamalarda yazma sırası karışmasın diye istekler sıraya girer
  let queue = Promise.resolve()

  function save(uid: string) {
    if (!backend) return
    // Kopya şimdi alınır: sıra beklerken çıkış yapılırsa hesaba boş liste yazılmasın
    const handles = [...wishlist.handles]
    queue = queue.then(() => backend.saveWishlist(uid, handles)).catch(onError)
  }

  async function onSignIn(uid: string) {
    if (!backend) return
    try {
      const remote = await backend.loadWishlist(uid)
      if (auth.user?.uid !== uid) return
      const merged = [...new Set([...remote, ...wishlist.handles])]
      wishlist.restore(merged)
      syncedUid = uid
      storage.write([])
      if (merged.length > remote.length) save(uid)
    } catch {
      onError()
    }
    wishlist.ready = true
  }

  watch(() => [auth.status, auth.user?.uid] as const, ([status, uid]) => {
    if (status === 'loading') return
    if (uid) {
      if (uid !== activeUid) {
        activeUid = uid
        wishlist.ready = false
        void onSignIn(uid)
      }
      return
    }
    // Çıkış yapıldı: ortak bilgisayarda üyenin listesi ekranda kalmasın
    if (syncedUid) wishlist.restore([])
    syncedUid = null
    activeUid = null
    wishlist.ready = true
  }, { immediate: true, flush: 'sync' })

  watch(() => wishlist.handles, (handles) => {
    if (!auth.user) storage.write(handles)
    else if (syncedUid === auth.user.uid && wishlist.ready) save(syncedUid)
  }, { flush: 'sync' })

  // Firebase yüklenirken kalbe tıklanmış olabilir: depodaki liste onu ezmez, üstüne eklenir
  const stored = storage.read()
  wishlist.restore([...new Set([...(Array.isArray(stored) ? stored : []), ...wishlist.handles])])
}
