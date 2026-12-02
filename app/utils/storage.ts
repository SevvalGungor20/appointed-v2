/** localStorage'a güvenli erişim: depo kapalı, dolu veya bozuk olsa da site çalışmaya devam eder. */
const PREFIX = 'appointed:'

export const storageKey = (name: string) => PREFIX + name

export function readStorage(name: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(storageKey(name)) ?? 'null')
  } catch {
    return null
  }
}

export function writeStorage(name: string, value: unknown) {
  try {
    localStorage.setItem(storageKey(name), JSON.stringify(value))
  } catch {
    // Yalnızca kalıcılık kaybolur
  }
}
