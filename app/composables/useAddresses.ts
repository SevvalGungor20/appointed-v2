import type { Address, AddressForm } from '#shared/types/order'

/** Üyenin adres defteri. Aynı üye için veri paylaşılır: hesap sayfası ve ödeme aynı listeyi görür. */
export function useAddresses() {
  const { $backend } = useNuxtApp()
  const auth = useAuthStore()
  const ui = useUiStore()
  const uid = computed(() => auth.user?.uid ?? '')

  const { data, status, refresh } = useAsyncData(
    () => `addresses-${uid.value}`,
    async (): Promise<Address[]> => {
      const backend = uid.value ? await $backend() : null
      return backend ? backend.loadAddresses(uid.value) : []
    },
    { server: false, lazy: true },
  )
  const addresses = computed(() => data.value ?? [])

  /** Değişikliği buluta yazar, sonra listeyi yeniler. Başarılıysa true döner. */
  async function change(action: (backend: NonNullable<Awaited<ReturnType<typeof $backend>>>) => Promise<void>, message: string) {
    try {
      const backend = await $backend()
      if (!backend || !uid.value) throw new Error('No account')
      await action(backend)
      await refresh()
      if (message) ui.showToast(message)
      return true
    } catch {
      ui.showToast('Your address could not be saved')
      return false
    }
  }

  return {
    addresses,
    status,
    refresh,
    /** Kimlik verilirse o adresi günceller, verilmezse yeni adres ekler. */
    save: (form: AddressForm, id: string = crypto.randomUUID(), message = 'Address saved') =>
      change((backend) => backend.saveAddress(uid.value, { ...form, id }), message),
    remove: (id: string) => change((backend) => backend.deleteAddress(uid.value, id), 'Address removed'),
  }
}
