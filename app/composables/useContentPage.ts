import type { ContentPage } from '#shared/types/content'

/** /pages/* ve /policies/* sayfalarının verisi. Olmayan sayfa 404 verir. */
export async function useContentPage(section: 'pages' | 'policies') {
  const { apiBase } = useRuntimeConfig().public
  const slug = encodeURIComponent(String(useRoute().params.slug))
  const { data, error } = await useFetch<ContentPage>(`${apiBase}/content/${section}/${slug}`)
  const page = data.value
  if (!page) throw pageError(error.value)
  return page
}
