import assert from 'node:assert/strict'
import { beforeEach, test } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { CartLine } from '../shared/types/cart'
import { startCartSync } from '../app/services/cart-sync'
import { useAuthStore } from '../app/stores/auth'
import { useCartStore } from '../app/stores/cart'
import { useCatalogStore } from '../app/stores/catalog'

const ada = { uid: 'ada', email: 'ada@example.com', name: 'Ada' }
const settle = () => new Promise((resolve) => setTimeout(resolve, 5))
const line = (variantId: number, quantity: number): CartLine => ({
  key: `${variantId}:`, variantId, handle: `urun-${variantId}`, title: 'Ürün', options: [], monogram: '', image: '/a.svg', unitPrice: 1000, quantity,
})
const amounts = (lines: unknown) => (lines as CartLine[]).map((l) => [l.variantId, l.quantity])

beforeEach(() => setActivePinia(createPinia()))

/** Bulut ve tarayıcı deposu yerine bellekteki sahteleri */
function setup(initial: { cloud?: CartLine[]; local?: CartLine[]; owner?: string; failLoad?: boolean; noCloud?: boolean; early?: CartLine[] }) {
  const state = { cloud: initial.cloud, local: initial.local ?? [], owner: initial.owner ?? null, errors: 0, saves: 0 }
  const auth = useAuthStore()
  const cart = useCartStore()
  cart.merge(initial.early)
  startCartSync({
    auth,
    cart,
    backend: async () => initial.noCloud ? null : {
      loadCart: async () => {
        if (initial.failLoad) throw new Error('offline')
        return state.cloud
      },
      saveCart: async (_uid, lines) => {
        state.saves++
        state.cloud = lines
      },
    },
    storage: {
      read: () => state.local,
      write: (lines) => (state.local = JSON.parse(JSON.stringify(lines)) as CartLine[]),
      readOwner: () => state.owner,
      writeOwner: (uid) => (state.owner = uid),
    },
    onError: () => state.errors++,
  })
  return { state, auth, cart }
}

test('misafirin sepeti tarayıcıda kalır, buluta gitmez', async () => {
  const { state, auth, cart } = setup({ local: [line(1, 2)] })
  assert.equal(cart.restored, true)
  auth.setUser(null)
  cart.setQuantity('1:', 3)
  await settle()
  assert.deepEqual(amounts(state.local), [[1, 3]])
  assert.equal(state.saves, 0)
})

test('sayfa hazır olmadan eklenen ürün de tarayıcıya yazılır', async () => {
  const { state, auth } = setup({ early: [line(2, 1)], local: [line(1, 2)] })
  auth.setUser(null)
  await settle()
  assert.deepEqual(amounts(state.local), [[2, 1], [1, 2]])
})

test('üyenin sayfa hazır olmadan eklediği ürünü bulut sepeti silmez', async () => {
  const { state, auth, cart } = setup({ early: [line(2, 1)], local: [line(1, 2)], cloud: [line(1, 2)], owner: 'ada' })
  auth.setUser(ada)
  await settle()
  assert.deepEqual(amounts(cart.lines), [[2, 1], [1, 2]])
  assert.deepEqual(amounts(state.cloud), [[2, 1], [1, 2]])
})

test('girişte misafir sepeti hesaptakine eklenir', async () => {
  const { state, auth, cart } = setup({ local: [line(1, 2)], cloud: [line(1, 1), line(2, 1)] })
  auth.setUser(ada)
  await settle()
  assert.deepEqual(amounts(cart.lines), [[1, 3], [2, 1]])
  assert.deepEqual(amounts(state.cloud), [[1, 3], [2, 1]])
  assert.equal(state.owner, 'ada')
})

test('üyenin sayfayı yenilemesi adetleri ikiye katlamaz', async () => {
  const { state, auth, cart } = setup({ local: [line(1, 2)], cloud: [line(1, 2)], owner: 'ada' })
  auth.setUser(ada)
  await settle()
  assert.deepEqual(amounts(cart.lines), [[1, 2]])
  assert.equal(state.saves, 0)
})

test('başka cihazda değişen sepet yenilemede gelir', async () => {
  const { auth, cart } = setup({ local: [line(1, 2)], cloud: [line(3, 1)], owner: 'ada' })
  auth.setUser(ada)
  await settle()
  assert.deepEqual(amounts(cart.lines), [[3, 1]])
})

test('üyenin sepet değişikliği buluta yazılır', async () => {
  const { state, auth, cart } = setup({ cloud: [line(1, 1)] })
  auth.setUser(ada)
  await settle()
  cart.setQuantity('1:', 4)
  await settle()
  assert.deepEqual(amounts(state.cloud), [[1, 4]])
  cart.clear()
  await settle()
  assert.deepEqual(state.cloud, [])
})

test('çıkışta sepet ekrandan silinir ama hesapta kalır', async () => {
  const { state, auth, cart } = setup({ cloud: [line(1, 1)] })
  auth.setUser(ada)
  await settle()
  auth.setUser(null)
  await settle()
  assert.deepEqual(cart.lines, [])
  assert.deepEqual(state.local, [])
  assert.equal(state.owner, null)
  assert.deepEqual(amounts(state.cloud), [[1, 1]])
})

test('bulut okunamazsa hesaptaki sepetin üzerine yazılmaz', async () => {
  const { state, auth, cart } = setup({ local: [line(1, 1)], cloud: [line(2, 5)], failLoad: true })
  auth.setUser(ada)
  await settle()
  cart.setQuantity('1:', 2)
  await settle()
  assert.deepEqual(amounts(state.cloud), [[2, 5]])
  assert.equal(state.errors, 1)
  assert.equal(cart.restored, true)
})

test('Firebase ayarlanmamışsa sepet yine çalışır', async () => {
  const { auth, cart } = setup({ noCloud: true })
  assert.equal(cart.restored, false)
  auth.setUnavailable()
  await settle()
  assert.equal(cart.restored, true)
})

test('katalog listesi bir kez istenir, hata olursa yeniden denenir', async () => {
  const catalog = useCatalogStore()
  let calls = 0
  const request = async () => {
    if (++calls === 1) throw new Error('offline')
    return []
  }
  await assert.rejects(catalog.load('brands', request))
  await catalog.load('brands', request)
  await catalog.load('brands', request)
  assert.equal(calls, 2)
})
