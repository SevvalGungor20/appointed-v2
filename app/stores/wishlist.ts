import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useWishlistStore = defineStore('wishlist', () => {
  /** Kaydedilen ürünlerin handle'ları, en son eklenen sonda */
  const handles = ref<string[]>([])
  /** Liste kesinleşene (depo veya bulut okunana) kadar false */
  const ready = ref(false)
  const count = computed(() => handles.value.length)

  function has(handle: string) {
    return handles.value.includes(handle)
  }

  /** Ürün eklendiyse true, çıkarıldıysa false döner. */
  function toggle(handle: string): boolean {
    const adding = !has(handle)
    handles.value = adding ? [...handles.value, handle] : handles.value.filter((h) => h !== handle)
    return adding
  }

  function restore(saved: unknown) {
    handles.value = Array.isArray(saved)
      ? [...new Set(saved.filter((h) => typeof h === 'string'))]
      : []
  }

  return { handles, ready, count, has, toggle, restore }
})
