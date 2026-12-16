import type { Order } from '#shared/types/order'

/** Üyenin tek siparişi. Sipariş yoksa (ya da başkasınınsa) veri null kalır. */
export function useOrder(number: string) {
  const { $backend } = useNuxtApp()
  const auth = useAuthStore()

  return useAsyncData(`order-${number}`, async (): Promise<Order | null> => {
    const backend = await $backend()
    return backend && auth.user ? backend.loadOrder(auth.user.uid, number) : null
  }, { server: false, lazy: true })
}
