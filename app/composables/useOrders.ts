import type { Order } from '#shared/types/order'

/** Üyenin siparişleri, en yenisi önce */
export function useOrders() {
  const { $backend } = useNuxtApp()
  const auth = useAuthStore()
  const uid = computed(() => auth.user?.uid ?? '')

  return useAsyncData(() => `orders-${uid.value}`, async (): Promise<Order[]> => {
    const backend = uid.value ? await $backend() : null
    return backend ? backend.loadOrders(uid.value) : []
  }, { server: false, lazy: true })
}
