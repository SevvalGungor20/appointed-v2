import type { Product, ProductSummary } from '#shared/types/catalog'

/** Ürün kartından gelen olayların karşılığı: favori ve hızlı ekleme */
export function useProductActions() {
  const { apiBase } = useRuntimeConfig().public
  const cart = useCartStore()
  const wishlist = useWishlistStore()
  const ui = useUiStore()
  let loading = false

  function toggleWish({ handle }: Pick<ProductSummary, 'handle'>) {
    ui.showToast(wishlist.toggle(handle) ? 'Saved to wishlist' : 'Removed from wishlist')
  }

  /** Tek varyantlı ürün doğrudan sepete girer, seçenekli ürün için pencere açılır. */
  async function quickAdd({ handle }: Pick<ProductSummary, 'handle'>) {
    if (loading) return
    loading = true
    try {
      const product = await $fetch<Product>(`${apiBase}/products/${handle}`)
      const [variant, ...others] = product.variants
      if (variant && !others.length) {
        cart.add(product, variant)
        ui.open('cart')
      } else {
        ui.openQuickAdd(product)
      }
    } catch {
      ui.showToast('Something went wrong. Please try again.')
    } finally {
      loading = false
    }
  }

  return { toggleWish, quickAdd }
}
