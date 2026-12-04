/** Sırayla gösterilen öğeler: verilen aralıkla bir sonrakine geçer, `paused` iken bekler */
export function useRotation(count: () => number, interval: number) {
  const index = ref(0)
  const paused = ref(false)
  let timer: ReturnType<typeof setInterval> | undefined

  onMounted(() => {
    // Kullanıcı cihazında hareketi azalttıysa içerik kendiliğinden değişmez
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timer = setInterval(() => {
      if (!paused.value && count() > 1) index.value = (index.value + 1) % count()
    }, interval)
  })
  onBeforeUnmount(() => clearInterval(timer))

  return { index, paused }
}
