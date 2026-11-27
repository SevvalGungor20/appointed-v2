export interface ReviewForm {
  /** 1-5 arası tam sayı; henüz seçilmediyse 0 */
  rating: number
  text: string
}

export interface Review extends ReviewForm {
  id: string
  productHandle: string
  productTitle: string
  userId: string
  authorName: string
  /** ISO 8601 */
  createdAt: string
}

/** Kaydedilecek yorum. Kimliği ve tarihi servis verir. */
export type ReviewDraft = Omit<Review, 'id' | 'createdAt'>
