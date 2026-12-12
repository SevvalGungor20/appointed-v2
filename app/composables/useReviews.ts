import type { Review, ReviewForm } from '#shared/types/review'

type ReviewScope = { product: { handle: string; title: string } } | { mine: true }

/** Bir ürünün ya da oturumu açık üyenin yorumları. Firebase ayarlanmamışsa `available` false olur. */
export function useReviews(scope: ReviewScope) {
  const { $backend } = useNuxtApp()
  const auth = useAuthStore()
  const ui = useUiStore()
  const key = 'product' in scope ? `reviews-${scope.product.handle}` : `my-reviews-${auth.user?.uid}`

  const { data, status, refresh } = useAsyncData(key, async (): Promise<Review[] | null> => {
    const backend = await $backend()
    if (!backend) return null
    if ('product' in scope) return backend.loadProductReviews(scope.product.handle)
    return auth.user ? backend.loadUserReviews(auth.user.uid) : []
  }, { server: false, lazy: true })

  const reviews = computed(() => data.value ?? [])
  const available = computed(() => status.value !== 'success' || data.value !== null)
  const average = computed(() => averageRating(reviews.value))
  /** Üye bu ürüne daha önce yazdıysa yeni yorum eskisinin yerine geçer */
  const own = computed(() => reviews.value.find((r) => r.userId === auth.user?.uid))

  async function run(action: (backend: NonNullable<Awaited<ReturnType<typeof $backend>>>) => Promise<void>, message: string) {
    try {
      const backend = await $backend()
      if (!backend) throw new Error('No backend')
      await action(backend)
      await refresh()
      ui.showToast(message)
      return true
    } catch {
      ui.showToast('Something went wrong. Please try again.')
      return false
    }
  }

  function save(form: ReviewForm) {
    const { user } = auth
    if (!('product' in scope) || !user) return Promise.resolve(false)
    const { handle, title } = scope.product
    return run((backend) => backend.saveReview({
      productHandle: handle,
      productTitle: title,
      userId: user.uid,
      authorName: user.name || 'Customer',
      rating: form.rating,
      text: form.text.trim(),
    }), 'Thank you for your review')
  }

  return {
    reviews,
    available,
    average,
    own,
    status,
    refresh,
    save,
    remove: (id: string) => run((backend) => backend.deleteReview(id), 'Review removed'),
  }
}
