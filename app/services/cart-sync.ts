import { watch } from 'vue'
import type { CartLine } from '#shared/types/cart'
import type { useAuthStore } from '../stores/auth'
import type { useCartStore } from '../stores/cart'
import type { Backend } from './backend'

/**
 * Sepetin nerede duracağını yönetir:
 * - Misafir: tarayıcı deposunda.
 * - Üye: bulutta. Tarayıcıda da bir kopya durur ki sepet, Firebase yüklenmeden görünsün.
 *
 * Tarayıcıdaki kopyanın kime ait olduğu ayrıca yazılır. Misafir sepeti girişte hesaptakine eklenir;
 * üyenin kendi kopyası eklenmez, yoksa her sayfa yenilemede adetler ikiye katlanırdı.
 */
export function startCartSync(options: {
  auth: ReturnType<typeof useAuthStore>
  cart: ReturnType<typeof useCartStore>
  backend: () => Promise<Pick<Backend, 'loadCart' | 'saveCart'> | null>
  storage: {
    read: () => unknown
    write: (lines: CartLine[]) => void
    readOwner: () => unknown
    writeOwner: (uid: string | null) => void
  }
  onError: () => void
}) {
  const { auth, cart, backend, storage, onError } = options
  /** Bulut sepeti başarıyla okunan üye. Okunmadan yazılsaydı eldeki eksik sepet buluttakini silerdi. */
  let syncedUid: string | null = null
  let activeUid: string | null = null
  // Art arda değişikliklerde yazma sırası karışmasın diye istekler sıraya girer
  let queue = Promise.resolve()

  // Sayfa hazırlanırken eklenen ürün olabilir: depodaki sepet onu ezmez, üstüne eklenir
  const addedEarly = cart.lines.length > 0
  cart.merge(storage.read())
  // Aşağıdaki izleyici yalnızca bundan sonraki değişiklikleri görür, erken eklenen burada yazılır
  if (addedEarly) storage.write(cart.lines)
  if (cart.lines.length) cart.restored = true

  const snapshot = () => JSON.stringify(cart.lines)
  const initial = snapshot()
  /** Buluttakiyle aynı olduğu bilinen son hâl; aynı sepet ikinci kez yazılmaz */
  let saved = ''

  function save(uid: string) {
    saved = snapshot()
    const lines = JSON.parse(saved) as CartLine[]
    queue = queue.then(async () => (await backend())?.saveCart(uid, lines)).catch(onError)
  }

  async function onSignIn(uid: string) {
    const ownCopy = storage.readOwner() === uid
    try {
      const remote = await (await backend())?.loadCart(uid)
      if (auth.user?.uid !== uid) return

      const changedMeanwhile = addedEarly || snapshot() !== initial
      if (!ownCopy) {
        const guestLines = JSON.parse(snapshot()) as CartLine[]
        cart.restore(remote)
        saved = snapshot()
        cart.merge(guestLines)
      } else if (!changedMeanwhile) {
        // Başka cihazda değişmiş olabilir: bulut esastır
        cart.restore(remote)
        saved = snapshot()
      }
      storage.writeOwner(uid)
      syncedUid = uid
      if (snapshot() !== saved) save(uid)
    } catch {
      onError()
    }
    cart.restored = true
  }

  watch(() => [auth.status, auth.user?.uid] as const, ([status, uid]) => {
    if (status === 'loading') return
    if (uid) {
      if (uid !== activeUid) {
        activeUid = uid
        void onSignIn(uid)
      }
      return
    }
    // Çıkış yapıldı: ortak bilgisayarda üyenin sepeti ekranda kalmasın
    if (status === 'ready' && storage.readOwner()) {
      cart.clear()
      storage.writeOwner(null)
    }
    syncedUid = null
    activeUid = null
    cart.restored = true
  }, { immediate: true, flush: 'sync' })

  watch(() => cart.lines, (lines) => {
    storage.write(lines)
    if (syncedUid && syncedUid === auth.user?.uid && snapshot() !== saved) save(syncedUid)
  }, { deep: true })
}
