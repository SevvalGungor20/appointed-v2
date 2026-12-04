/** API hatasını hata sayfasına çevirir: 404 aynen kalır, API'ye ulaşılamıyorsa 503 olur. */
export function pageError(error: { statusCode?: number } | null | undefined) {
  return createError({ statusCode: error?.statusCode === 404 ? 404 : 503, fatal: true })
}
