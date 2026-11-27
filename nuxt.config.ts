import pages from './api/data/pages.json'
import posts from './api/data/posts.json'
import { PRINTABLES } from './app/utils/printables'

// SSG: içeriği nadiren değişen sayfalar, derleme sırasında HTML üretilir
const STATIC_ROUTES = [
  '/',
  ...pages.map((p) => p.path),
  ...posts.map((p) => `/blog/${p.slug}`),
  ...Object.keys(PRINTABLES).map((slug) => `/printables/${slug}`),
]

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  // Nuxt 3, Nuxt 4 klasör düzeniyle çalışır (sayfalar ve bileşenler app/ altında)
  future: { compatibilityVersion: 4 },
  devtools: { enabled: true },
  modules: ['@pinia/nuxt', '@nuxt/fonts'],
  css: ['~/assets/css/main.css'],

  fonts: {
    defaults: { subsets: ['latin', 'latin-ext'] },
    families: [
      { name: 'Newsreader', provider: 'google', weights: ['300 400'] },
      { name: 'Cormorant Garamond', provider: 'google', weights: ['400 600'] },
      { name: 'Pinyon Script', provider: 'google', weights: [400] },
      {
        name: 'Archivo',
        provider: 'google',
        weights: ['400 500'],
        styles: ['normal'],
        // Geniş etiket yazısı (font-stretch: 125%) için genişlik ekseni de indirilir
        providerOptions: {
          google: { experimental: { variableAxis: { wdth: [['100', '125']] } } },
        },
      },
    ],
  },

  // Klasör adı bileşen adına eklenmez: atoms/BaseButton.vue -> <BaseButton />
  components: [{ path: '~/components', pathPrefix: false }],

  runtimeConfig: {
    public: {
      // .env içindeki NUXT_PUBLIC_API_BASE ile değiştirilebilir
      apiBase: 'http://localhost:4000/api',
      // Paylaşım (Open Graph) ve canonical adresleri için sitenin yayın adresi: NUXT_PUBLIC_SITE_URL
      siteUrl: 'http://localhost:3000',
      // Web uygulamasının Firebase kimliği gizli değildir, veriyi firestore.rules korur
      firebase: { apiKey: '', authDomain: '', projectId: '', appId: '' },
      firebaseEmulator: false,
    },
  },

  // Listelenmeyen her sayfa varsayılan olarak SSR'dır:
  // koleksiyon, ürün, arama, marka listesi, marka, kampanya listesi, kampanya ve blog listesi.
  routeRules: {
    ...Object.fromEntries(STATIC_ROUTES.map((path) => [path, { prerender: true }])),
    // CSR: kullanıcıya özel sayfalar, yalnızca tarayıcıda çizilir
    '/cart': { ssr: false },
    '/checkout/**': { ssr: false },
    '/account/**': { ssr: false },
    '/wishlist': { ssr: false },
    '/planner-quiz': { ssr: false },
    '/notebook-quiz': { ssr: false },
  },

  typescript: { strict: true },

  // Mobil hız: derlenen dosyalar sıkıştırılmış gönderilir, stiller HTML'in içinde gelir (ayrı istek beklenmez)
  nitro: {
    compressPublicAssets: true,
    // nuxt generate sorgulu adresleri (?page=2) dosyaya yazmaz; atlanmazsa aynı anda aynı önbelleğe yazıp Windows'ta hata verebilir
    prerender: { ignore: [(path: string) => path.includes('?')] },
  },
  features: { inlineStyles: true },
  hooks: {
    // Nuxt 3, HTML'e gömülen stillerin ortak dosyalarına ayrıca bağlantı yazıp sayfayı bekletir.
    // Bağlantılar kaldırılır; HTML'de olmayan stili tarayıcı, ilgili kodla birlikte kendisi indirir.
    'build:manifest': (manifest) => {
      for (const file of Object.values(manifest)) if (!file.isEntry) file.css = []
    },
  },
  experimental: {
    defaults: {
      // Bağlantının sayfası ekranda görününce değil, üzerine gelince ya da dokununca önceden indirilir
      nuxtLink: { prefetchOn: { visibility: false, interaction: true } },
    },
  },

  app: {
    // Sayfa geçişi: eski sayfa solar, yenisi belirir (stili main.css'te)
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s - Appointed',
    },
  },
})
