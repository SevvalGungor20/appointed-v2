import type { Review, ReviewForm } from '#shared/types/review'

export type ReviewErrors = Partial<Record<keyof ReviewForm, string>>

/** Aynı sınırlar firestore.rules içinde de denetlenir */
export function validateReview(form: ReviewForm): ReviewErrors {
  const errors: ReviewErrors = {}
  const length = form.text.trim().length
  if (!Number.isInteger(form.rating) || form.rating < 1 || form.rating > 5) errors.rating = 'Choose a rating'
  if (length < 10) errors.text = 'Tell us a little more (at least 10 characters)'
  else if (length > 1000) errors.text = 'Use 1,000 characters or fewer'
  return errors
}

export function averageRating(reviews: Pick<Review, 'rating'>[]): number {
  return reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0
}
