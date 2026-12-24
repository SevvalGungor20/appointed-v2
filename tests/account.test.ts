import assert from 'node:assert/strict'
import { beforeEach, test } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { startWishlistSync } from '../app/services/wishlist-sync'
import { useAuthStore } from '../app/stores/auth'
import { useWishlistStore } from '../app/stores/wishlist'
import { authErrorMessage, safeRedirect } from '../app/utils/auth-forms'

const ada = { uid: 'ada', email: 'ada@example.com', name: 'Ada' }
const settle = () => new Promise((resolve) => setTimeout(resolve, 5))

beforeEach(() => setActivePinia(createPinia()))

/** Bulut ve tarayıcı deposu yerine bellekteki sahteleri */
function setup(initial: { cloud?: string[]; local?: string[]; failLoad?: boolean }) {
  const state = { cloud: initial.cloud ?? [], local: initial.local ?? [], errors: 0 }
  const auth = useAuthStore()
  const wishlist = useWishlistStore()
  startWishlistSync({
    auth,
    wishlist,
    backend: {
      loadWishlist: async () => {
        if (initial.failLoad) throw new Error('offline')
        return state.cloud
      },
      saveWishlist: async (_uid, handles) => void (state.cloud = [...handles]),
    },
    storage: { read: () => state.local, write: (handles) => (state.local = [...handles]) },
    onError: () => state.errors++,
  })
  return { state, auth, wishlist }
}

test('misafirin favorileri tarayıcıda kalır, buluta gitmez', async () => {
  const { state, auth, wishlist } = setup({ local: ['a'] })
  assert.equal(wishlist.ready, false)
  auth.setUser(null)
  assert.equal(wishlist.ready, true)
  wishlist.toggle('b')
  await settle()
  assert.deepEqual(state.local, ['a', 'b'])
  assert.deepEqual(state.cloud, [])
})

test('girişte misafir favorileri hesaba eklenir, tarayıcıdaki kopya silinir', async () => {
  const { state, auth, wishlist } = setup({ local: ['a', 'b'], cloud: ['b', 'c'] })
  auth.setUser(null)
  auth.setUser(ada)
  await settle()
  assert.deepEqual(wishlist.handles, ['b', 'c', 'a'])
  assert.deepEqual(state.cloud, ['b', 'c', 'a'])
  assert.deepEqual(state.local, [])

  wishlist.toggle('b')
  wishlist.toggle('d')
  await settle()
  assert.deepEqual(state.cloud, ['c', 'a', 'd'])
})

test('çıkışta liste ekrandan silinir ama hesapta kalır', async () => {
  const { state, auth, wishlist } = setup({ cloud: ['a'] })
  auth.setUser(ada)
  await settle()
  assert.deepEqual(wishlist.handles, ['a'])
  auth.setUser(null)
  await settle()
  assert.deepEqual(wishlist.handles, [])
  assert.deepEqual(state.cloud, ['a'])
})

test('bulut okunamazsa hesaptaki listenin üzerine yazılmaz', async () => {
  const { state, auth, wishlist } = setup({ cloud: ['a', 'b'], failLoad: true })
  auth.setUser(ada)
  await settle()
  wishlist.toggle('c')
  await settle()
  assert.deepEqual(state.cloud, ['a', 'b'])
  assert.equal(state.errors, 1)
  assert.equal(wishlist.ready, true)
})

test('Firebase yüklenirken eklenen favori kaybolmaz', () => {
  useWishlistStore().toggle('b')
  const { state, wishlist } = setup({ local: ['a'] })
  assert.deepEqual(wishlist.handles, ['a', 'b'])
  assert.deepEqual(state.local, ['a', 'b'])
})

test('girişten sonra yalnızca site içi adrese dönülür', () => {
  assert.equal(safeRedirect('/checkout'), '/checkout')
  for (const bad of ['https://kotu.example', '//kotu.example', '/\\kotu.example', 'javascript:alert(1)', undefined, ['/a']]) {
    assert.equal(safeRedirect(bad), '/account')
  }
})

test('Firebase hata kodları anlaşılır mesaja çevrilir', () => {
  assert.match(authErrorMessage({ code: 'auth/invalid-credential' }), /Incorrect/)
  assert.match(authErrorMessage(new Error('x')), /Something went wrong/)
})
