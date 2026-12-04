import { defineStore } from 'pinia'
import { ref, shallowRef } from 'vue'
import type { Product } from '#shared/types/catalog'

export type Panel =
  | 'cart' | 'menu' | 'search' | 'promo' | 'quick-add' | 'rewards' | 'help'
  | 'login' | 'filters' | 'address'

const TOAST_DURATION = 2600

export const useUiStore = defineStore('ui', () => {
  /** Aynı anda en fazla bir pencere açık olabilir */
  const activePanel = ref<Panel | null>(null)
  const quickAddProduct = shallowRef<Product | null>(null)
  const toast = ref('')
  let toastTimer: ReturnType<typeof setTimeout> | undefined

  function open(panel: Panel) {
    activePanel.value = panel
  }

  /**
   * Hangi pencerenin kapandığı belirtilir: biri kapanırken başka biri açılıyorsa
   * geç gelen kapanma olayı yeni pencereyi kapatmasın.
   */
  function close(panel: Panel) {
    if (activePanel.value === panel) activePanel.value = null
  }

  function closeAll() {
    activePanel.value = null
  }

  function openQuickAdd(product: Product) {
    quickAddProduct.value = product
    open('quick-add')
  }

  function showToast(message: string) {
    toast.value = message
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => (toast.value = ''), TOAST_DURATION)
  }

  return { activePanel, quickAddProduct, toast, open, close, closeAll, openQuickAdd, showToast }
})
