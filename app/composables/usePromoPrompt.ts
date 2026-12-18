const DELAY = 8000
const SEEN_KEY = 'appointed:promo-seen'

/** İndirim penceresini orijinaldeki gibi ilk ziyarette kendiliğinden bir kez açar; başka pencere açıksa araya girmez. */
export function usePromoPrompt() {
  const ui = useUiStore()
  let timer: ReturnType<typeof setTimeout> | undefined

  onMounted(() => {
    timer = setTimeout(() => {
      if (!ui.activePanel && !localStorage.getItem(SEEN_KEY)) ui.open('promo')
    }, DELAY)
  })
  onBeforeUnmount(() => clearTimeout(timer))

  watch(() => ui.activePanel, (panel) => {
    if (panel === 'promo') localStorage.setItem(SEEN_KEY, '1')
  })
}
