import type { Product } from '#shared/types/catalog'

/** Ürün seçeneklerinin durumu: hızlı ekleme penceresi ve ürün sayfası ortak kullanır. */
export function useVariantSelection(product: MaybeRefOrGetter<Product>) {
  const selection = ref<string[]>([])
  watch(() => toValue(product), (value) => (selection.value = initialSelection(value)), { immediate: true })

  const variant = computed(() => findVariant(toValue(product), selection.value))
  const image = computed(() => {
    const { images } = toValue(product)
    return images[variant.value?.imageIndex ?? 0] ?? images[0]
  })

  return { selection, variant, image }
}
