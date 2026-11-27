/** GET /api/health yanıtı. Hem Express hem Nuxt bu tipi kullanır. */
export interface ApiHealth {
  ok: boolean
  service: string
}

/** 404 ve 500 yanıtlarının gövdesi */
export interface ApiError {
  error: string
}
