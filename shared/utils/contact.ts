export const CONTACT_TOPICS = ['Order question', 'Product question', 'Custom & volume', 'Press', 'Something else']

export interface ContactForm {
  name: string
  email: string
  topic: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactForm, string>>

/**
 * Aynı kurallar hem formda hem Express'te çalışır: form hızlı uyarı verir,
 * asıl denetimi sunucu yapar çünkü istek formu atlayarak da gönderilebilir.
 */
export function validateContact(form: ContactForm): ContactErrors {
  const errors: ContactErrors = {}
  const name = form.name.trim()
  const email = form.email.trim()
  const message = form.message.trim()

  if (!name) errors.name = 'Enter your name'
  else if (name.length > 100) errors.name = 'Use 100 characters or fewer'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) errors.email = 'Enter a valid email'
  if (!CONTACT_TOPICS.includes(form.topic)) errors.topic = 'Choose a topic'
  if (message.length < 10) errors.message = 'Tell us a little more (at least 10 characters)'
  else if (message.length > 2000) errors.message = 'Use 2,000 characters or fewer'
  return errors
}
