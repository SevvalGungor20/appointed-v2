import { watch } from 'vue'

/** Koşul sağlanınca biten söz (promise). Koşul reaktif bir değere bağlı olmalıdır. */
export function until(condition: () => boolean): Promise<void> {
  if (condition()) return Promise.resolve()
  return new Promise((resolve) => {
    const stop = watch(condition, (met) => {
      if (!met) return
      stop()
      resolve()
    }, { flush: 'sync' })
  })
}
