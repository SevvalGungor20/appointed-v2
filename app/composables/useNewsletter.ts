/** Bülten kaydı. Footer ve promosyon penceresi ortak kullanır. */
export function useNewsletter() {
  const { $backend } = useNuxtApp()
  const status = ref<'idle' | 'pending' | 'success' | 'error'>('idle')

  async function subscribe(email: string) {
    if (status.value === 'pending') return
    status.value = 'pending'
    try {
      const backend = await $backend()
      await backend?.subscribeNewsletter(email)
      status.value = backend ? 'success' : 'error'
    } catch {
      status.value = 'error'
    }
  }

  return { status, subscribe }
}
