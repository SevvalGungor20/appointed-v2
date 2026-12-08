import type { ProductListResponse } from '#shared/types/catalog'

/**
 * Filtreli ürün listesi. Filtrelerin tek kaynağı adres çubuğudur: sonuç bağlantı olarak
 * paylaşılabilir, geri tuşu çalışır ve sunucu ilk HTML'i filtrelenmiş üretir.
 *
 * @param scope Filtre dışında kalan sabit kısım: koleksiyon, marka ya da arama metni
 */
export function useCatalog(scope: () => { collection?: string; brand?: string; q?: string }) {
  const { apiBase } = useRuntimeConfig().public
  const route = useRoute()

  const filters = computed(() => parseFilters(route.query))
  const request = useFetch<ProductListResponse>(`${apiBase}/products`, {
    query: computed(() => ({ ...filtersToQuery(filters.value), ...scope() })),
  })

  /** Verilen filtrelerle adres. Filtre değişince ilk sayfaya dönülür. */
  function linkTo(patch: Partial<CatalogFilters>) {
    const { q } = route.query
    return { query: { ...(q ? { q } : {}), ...filtersToQuery({ ...filters.value, page: 1, ...patch }) } }
  }

  function update(patch: Partial<CatalogFilters>) {
    return navigateTo(linkTo(patch))
  }

  return { filters, request, linkTo, update }
}
