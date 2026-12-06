/**
 * Formların ortak doğrulama davranışı: hatalar ilk gönderimden sonra görünür,
 * alan düzeldikçe kendiliğinden kaybolur. Kurallar formun kendi `validate` fonksiyonundadır.
 */
export function useFormValidation<T extends object>(
  form: T,
  validate: (form: T) => Partial<Record<keyof T, string>>,
) {
  const submitted = ref(false)
  const errors = computed<Partial<Record<keyof T, string>>>(() => (submitted.value ? validate(form) : {}))

  /** Gönderimde çağrılır; form geçerliyse true döner. */
  function check(): boolean {
    submitted.value = true
    return Object.keys(errors.value).length === 0
  }

  function reset() {
    submitted.value = false
  }

  return { errors, check, reset }
}
