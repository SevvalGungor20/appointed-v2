export const MIN_PASSWORD_LENGTH = 8

export interface LoginFields {
  email: string
  password: string
}

export interface RegisterFields extends LoginFields {
  name: string
  confirm: string
}

/** Geçerliyse boş metin döner. */
export function emailError(value: string): string {
  const email = value.trim()
  if (!email) return 'Enter your email'
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254 ? '' : 'Enter a valid email'
}

/** Boş mesajlı alanları atar: hata nesnesinde yalnızca gerçekten hatalı alanlar kalır. */
function onlyErrors<K extends string>(messages: Record<K, string>): Partial<Record<K, string>> {
  return Object.fromEntries(Object.entries(messages).filter(([, message]) => message)) as Partial<Record<K, string>>
}

export function validateReset(form: Pick<LoginFields, 'email'>) {
  return onlyErrors({ email: emailError(form.email) })
}

export function validateLogin(form: LoginFields) {
  return onlyErrors({
    email: emailError(form.email),
    password: form.password ? '' : 'Enter your password',
  })
}

export function validateName(name: string): string {
  if (!name.trim()) return 'Enter your first name'
  return name.trim().length > 60 ? 'Use 60 characters or fewer' : ''
}

export function validateRegister(form: RegisterFields) {
  return onlyErrors({
    name: validateName(form.name),
    email: emailError(form.email),
    password: form.password.length < MIN_PASSWORD_LENGTH ? `Use at least ${MIN_PASSWORD_LENGTH} characters` : '',
    confirm: form.confirm === form.password ? '' : 'Passwords do not match',
  })
}

const MESSAGES: Record<string, string> = {
  // Hangi bilginin yanlış olduğu bilerek söylenmez: adresin kayıtlı olduğu anlaşılmasın
  'auth/invalid-credential': 'Incorrect email or password.',
  // E-posta koruması kapalı projeler ve emülatör bu ikisini ayrı ayrı döndürür
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/user-not-found': 'Incorrect email or password.',
  'auth/invalid-email': 'Enter a valid email.',
  'auth/email-already-in-use': 'An account with this email already exists. Try signing in.',
  'auth/weak-password': `Use at least ${MIN_PASSWORD_LENGTH} characters.`,
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/network-request-failed': 'No connection. Check your internet and try again.',
}

export function authErrorMessage(error: unknown): string {
  const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : ''
  return MESSAGES[code] ?? 'Something went wrong. Please try again.'
}

/**
 * Girişten sonra dönülecek adres. Yalnızca site içi yollar kabul edilir; yoksa
 * "?redirect=https://sahte-site.com" bağlantısıyla kullanıcı başka siteye yollanabilirdi.
 */
export function safeRedirect(value: unknown): string {
  return typeof value === 'string' && /^\/(?![/\\])/.test(value) ? value : '/account'
}
