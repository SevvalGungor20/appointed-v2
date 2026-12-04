/** Sayfa verilen pikselden fazla kaydırıldıysa true */
export function useScrolled(threshold: number) {
  const scrolled = ref(false)
  const update = () => (scrolled.value = window.scrollY > threshold)

  onMounted(() => {
    update()
    window.addEventListener('scroll', update, { passive: true })
  })
  onBeforeUnmount(() => window.removeEventListener('scroll', update))

  return scrolled
}
