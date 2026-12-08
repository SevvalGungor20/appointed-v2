import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { BrandSummary, CollectionSummary, MenuProducts } from '#shared/types/catalog'

interface CatalogLists {
  menu: MenuProducts
  brands: BrandSummary[]
  collections: CollectionSummary[]
}

/**
 * Sayfalar arasında değişmeyen katalog listeleri: menü ürünleri, markalar, koleksiyonlar.
 * Her liste bir kez istenir; layout değişip header yeniden kurulunca istek tekrarlanmaz.
 */
export const useCatalogStore = defineStore('catalog', () => {
  const menu = ref<MenuProducts>({})
  const brands = ref<BrandSummary[]>([])
  const collections = ref<CollectionSummary[]>([])
  const lists = { menu, brands, collections }
  const loaded = ref<(keyof CatalogLists)[]>([])

  /** Liste daha önce alınmadıysa verilen istekle alır. İstek başarısızsa sonraki çağrı yeniden dener. */
  async function load<K extends keyof CatalogLists>(name: K, request: () => Promise<CatalogLists[K]>) {
    if (!loaded.value.includes(name)) {
      lists[name].value = await request()
      loaded.value.push(name)
    }
    return lists[name].value as CatalogLists[K]
  }

  return { ...lists, loaded, load }
})
