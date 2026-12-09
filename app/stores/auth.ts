import { defineStore } from 'pinia'
import { ref, shallowRef } from 'vue'
import type { AccountUser } from '../services/backend'

export const useAuthStore = defineStore('auth', () => {
  const user = shallowRef<AccountUser | null>(null)
  /**
   * loading: oturum açık mı henüz bilinmiyor
   * unavailable: Firebase ayarlanmamış ya da yüklenemedi
   */
  const status = ref<'loading' | 'ready' | 'unavailable'>('loading')

  function setUser(value: AccountUser | null) {
    user.value = value
    status.value = 'ready'
  }

  function setUnavailable() {
    user.value = null
    status.value = 'unavailable'
  }

  return { user, status, setUser, setUnavailable }
})
