import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { CartLine } from '#shared/types/cart'
import type { Product, ProductVariant } from '#shared/types/catalog'
import { FREE_SHIPPING_THRESHOLD, needsShipping, normalizeDiscount } from '../utils/pricing'

export const MAX_QUANTITY = 99

const clampQuantity = (value: number) => Math.min(MAX_QUANTITY, Math.max(1, value))

/** Tarayıcı deposundaki veri bozulmuş veya eski biçimde olabilir, körü körüne kullanılmaz. */
function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== 'object' || value === null) return false
  const line = value as Record<string, unknown>
  return (
    ['key', 'handle', 'title', 'monogram', 'image'].every((k) => typeof line[k] === 'string')
    && ['variantId', 'unitPrice', 'quantity'].every((k) => Number.isInteger(line[k]) && Number(line[k]) > 0)
    && Array.isArray(line.options)
    && line.options.every((o) => typeof o === 'string')
  )
}

export const useCartStore = defineStore('cart', () => {
  const lines = ref<CartLine[]>([])
  const discountCode = ref<string | null>(null)
  /** Sepet kesinleşene (depo veya bulut okunana) kadar false: sayfalar o ana dek "sepet boş" demesin */
  const restored = ref(false)

  const count = computed(() => lines.value.reduce((sum, l) => sum + l.quantity, 0))
  const subtotal = computed(() => lines.value.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0))
  const shippable = computed(() => needsShipping(lines.value))
  const freeShippingRemaining = computed(() => Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal.value))

  function insert(line: CartLine) {
    const existing = lines.value.find((l) => l.key === line.key)
    if (existing) existing.quantity = clampQuantity(existing.quantity + line.quantity)
    else lines.value.push({ ...line, quantity: clampQuantity(line.quantity) })
  }

  function add(product: Product, variant: ProductVariant, quantity = 1, monogram = '') {
    if (!variant.available) return
    insert({
      key: `${variant.id}:${monogram}`,
      variantId: variant.id,
      handle: product.handle,
      title: product.title,
      options: variant.options.filter((o) => o !== 'None'),
      monogram,
      image: (product.images[variant.imageIndex ?? 0] ?? product.images[0])?.src ?? '',
      unitPrice: variant.price,
      quantity,
    })
  }

  function setQuantity(key: string, quantity: number) {
    const line = lines.value.find((l) => l.key === key)
    if (line) line.quantity = clampQuantity(quantity)
  }

  function remove(key: string) {
    lines.value = lines.value.filter((l) => l.key !== key)
  }

  /** Kod geçerliyse uygular ve true döner. */
  function applyDiscount(code: string): boolean {
    const valid = normalizeDiscount(code)
    if (valid) discountCode.value = valid
    return valid !== null
  }

  function removeDiscount() {
    discountCode.value = null
  }

  function clear() {
    lines.value = []
    discountCode.value = null
  }

  /** Kayıtlı satırları eldekilere ekler: aynı ürünün adetleri toplanır, geçersiz satırlar atlanır. */
  function merge(saved: unknown) {
    if (Array.isArray(saved)) saved.filter(isCartLine).forEach(insert)
  }

  /** Eldeki sepetin yerine kayıtlı olanı koyar. */
  function restore(saved: unknown) {
    lines.value = []
    merge(saved)
    restored.value = true
  }

  return {
    lines, count, subtotal, shippable, freeShippingRemaining, discountCode, restored,
    add, setQuantity, remove, applyDiscount, removeDiscount, clear, merge, restore,
  }
})
