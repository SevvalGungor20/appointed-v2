interface PageSeo {
  title: string
  description: string
  type?: 'website' | 'article'
}

/** Paylaşım kartı. Sosyal ağlar SVG kabul etmediği için sitedeki tek PNG görsel budur. */
const SHARE_IMAGE = '/images/share.png'

/** Herkese açık sayfaların başlık, açıklama ve Open Graph etiketleri. Paylaşım adresleri tam (absolute) olmalıdır. */
export function usePageSeo(input: MaybeRefOrGetter<PageSeo>) {
  const { siteUrl } = useRuntimeConfig().public
  const url = new URL(useRoute().path, siteUrl).href
  const title = () => toValue(input).title
  const description = () => toValue(input).description

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: () => toValue(input).type ?? 'website',
    ogUrl: url,
    ogImage: new URL(SHARE_IMAGE, siteUrl).href,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogSiteName: 'Appointed (student project)',
    twitterCard: 'summary_large_image',
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
