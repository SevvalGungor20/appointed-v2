/** Kaynak değer, verilen süre boyunca değişmeyince güncellenen kopya. Her tuşta istek gitmesini önler. */
export function useDebounce<T>(source: Ref<T>, delay: number): Readonly<Ref<T>> {
  const debounced = shallowRef(source.value)
  watch(source, (value, _old, onCleanup) => {
    const timer = setTimeout(() => (debounced.value = value), delay)
    onCleanup(() => clearTimeout(timer))
  })
  return debounced
}
