import { defineStore } from 'pinia'
import { ref, shallowRef } from 'vue'
import type { Order } from '#shared/types/order'

export const useOrderStore = defineStore('order', () => {
  /** Onay sayfasında gösterilen son sipariş. Adres içerdiği için tarayıcı deposuna yazılmaz. */
  const lastOrder = shallowRef<Order | null>(null)
  /** guest: üye olmadığı için buluta yazılmadı */
  const saveStatus = ref<'guest' | 'saved' | 'failed'>('guest')

  function create(details: Omit<Order, 'number' | 'createdAt'>): Order {
    lastOrder.value = {
      ...details,
      number: `AP-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
    }
    saveStatus.value = 'guest'
    return lastOrder.value
  }

  return { lastOrder, saveStatus, create }
})
