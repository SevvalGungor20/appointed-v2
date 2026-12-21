import type { ContactForm } from '#shared/utils/contact'

/** İletişim formunun durumu ve Express'e gönderimi */
export function useContactForm() {
  const { apiBase } = useRuntimeConfig().public
  const form = reactive<ContactForm>({ name: '', email: '', topic: '', message: '' })
  const status = ref<'idle' | 'pending' | 'success' | 'error'>('idle')
  const submitted = ref(false)

  // Hatalar ilk gönderimden sonra görünür ve alan düzeldikçe kaybolur
  const errors = computed(() => (submitted.value ? validateContact(form) : {}))

  async function submit() {
    submitted.value = true
    if (status.value === 'pending' || Object.keys(errors.value).length) return
    status.value = 'pending'
    try {
      await $fetch(`${apiBase}/contact`, { method: 'POST', body: form })
      status.value = 'success'
    } catch {
      status.value = 'error'
    }
  }

  return { form, errors, status, submit }
}
