import type { BrandSummary, CollectionSummary, MenuProducts } from '#shared/types/catalog'

/** Katalog listelerini Express'ten alıp `catalog` store'unda tutar. */
export function useCatalogLists() {
  const { apiBase } = useRuntimeConfig().public
  const catalog = useCatalogStore()

  return {
    loadMenu: () => catalog.load('menu', () => $fetch<MenuProducts>(`${apiBase}/menu`)),
    loadBrands: () => catalog.load('brands', () => $fetch<BrandSummary[]>(`${apiBase}/brands`)),
    loadCollections: () => catalog.load('collections', () => $fetch<CollectionSummary[]>(`${apiBase}/collections`)),
  }
}
