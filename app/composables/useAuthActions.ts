import type { Backend } from '~/services/backend'

/** Giriş, kayıt, çıkış, şifre sıfırlama ve ad değiştirme; bekleme ve hata durumuyla birlikte */
export function useAuthActions() {
  const { $backend } = useNuxtApp()
  const auth = useAuthStore()
  const pending = ref(false)
  const error = ref('')

  /** İşlem başarılıysa true döner. */
  async function run(action: (backend: Backend) => Promise<unknown>): Promise<boolean> {
    if (pending.value) return false
    pending.value = true
    error.value = ''
    try {
      const backend = await $backend()
      if (!backend) {
        error.value = 'Accounts are not available right now.'
        return false
      }
      await action(backend)
      return true
    } catch (cause) {
      error.value = authErrorMessage(cause)
      return false
    } finally {
      pending.value = false
    }
  }

  return {
    pending,
    error,
    signIn: (email: string, password: string) =>
      run(async (backend) => auth.setUser(await backend.signIn(email, password))),
    // Ad, hesap açıldıktan sonra yazıldığı için kullanıcı burada bir kez daha güncellenir
    signUp: (name: string, email: string, password: string) =>
      run(async (backend) => auth.setUser(await backend.signUp(name, email, password))),
    signOut: () => run((backend) => backend.signOut()),
    resetPassword: (email: string) => run((backend) => backend.resetPassword(email)),
    updateName: (name: string) => run(async (backend) => auth.setUser(await backend.updateName(name))),
  }
}
