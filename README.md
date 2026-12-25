# Appointed: Nuxt ile e-ticaret ön yüzü

[appointed.co](https://appointed.co) sitesinin ön yüzünün eğitim amacıyla yeniden geliştirilmiş hali.
Appointed ile bağlantısı yoktur, ödeme demodur. Ürün resimleri bu proje için çizildi, bazı ürün ve markalar uydurmadır.

**Teknolojiler:** Nuxt 3, Vue 3 (Composition API), TypeScript, Pinia, Express, Firebase, Vitest

## Neden bu site?
- **Tasarımını beğendim:** Az renk kullanan, sade ve tutarlı bir görünümü var. Aynı kart, düğme ve başlıklar birçok
  sayfada tekrar ediyor.
- **Boyutu ödeve uygundu:** Koleksiyon, ürün, blog, yardım ve hesap sayfaları var, yani farklı sayfa türlerini
  denemeye yetiyor. Yine de tek kişinin bitirebileceği büyüklükte.

## Çalıştırma
Node.js 22.22.3+, 24.15+ veya 26+ gerekir. Firebase emülatörü ayrıca **Java 25 veya üstünü** ister; emülatör
kullanılmayacaksa Java gerekmez.

1. `npm install`
2. `.env.example` dosyasını `.env` adıyla kopyala ve Firebase değerlerini gir. Boş bırakılırsa alışveriş çalışır,
   üyelik, yorumlar ve sipariş geçmişi çalışmaz.
3. `npm run dev`, sonra http://localhost:3000

| Komut | İşi |
|---|---|
| `npm run dev` | Express (4000) ve Nuxt (3000) birlikte |
| `npm run dev:emulator` | Aynısı, Firebase yerine bu bilgisayardaki emülatörle (Java 25+) |
| `npm run seed:emulator` | Açık emülatöre örnek veri: test üyesi, 2 sipariş, adres, sepet, yorumlar |
| `npm test` | Tüm birim ve API testleri (Vitest) |
| `npm run test:firebase` | Firebase ve güvenlik kuralı testleri (Vitest, Java 25+) |
| `npm run typecheck`, `npm run typecheck:api` | Tip kontrolü |
| `npm run generate:catalog` | Kataloğu ve ürün çizimlerini `scripts/catalog` içindeki tanımlardan yeniden üretir |
| `npm run build` | Üretim derlemesi (API'yi kendisi açar) |
| `npx nuxt generate` | Bütün siteyi statik HTML üretir; önce `npm run start:api` ayrı bir terminalde açılmalıdır |

Derlenmiş siteyi denemek için `npm run start:api` ve `npm run preview` ayrı terminallerde çalıştırılır.

**Test üyesi:** `npm run dev:emulator` açıkken `npm run seed:emulator` çalıştırılır. Üyenin e-postası ve şifresi
[scripts/seed-emulator.ts](scripts/seed-emulator.ts) dosyasının başındadır; yalnızca emülatörde vardır.

**Güvenlik kuralları:** `firestore.rules` değişince Firebase konsolunda (Firestore → Rules) yeniden yayımlanmalıdır.
Yayımlanmazsa sepet, adres ve yorumlar gerçek projede kaydedilmez.

## Klasörler
```
app/
  components/   atoms → molecules → organisms → templates (Atomic Design)
  pages/        dosya tabanlı yönlendirme
  layouts/      default, checkout, account, auth, print
  middleware/   auth, guest, cart-not-empty
  stores/       Pinia: auth, cart, catalog, order, ui, wishlist
  composables/  arayüzden ayrılmış mantık
  services/     Firebase bağlantısı ve sepet/favori eşitlemesi
  utils/        saf fonksiyonlar: fiyat, doğrulama, filtre
api/            Express uçları ve JSON verisi
shared/         Nuxt ve Express'in ortak tipleri ve kuralları
scripts/        katalog üretimi, derleme, emülatör, örnek veri
tests/          birim, API ve Firebase testleri
```

## Sayfalar ve render modları
| Sayfa | Adres | Mod | Gerekçe |
|---|---|---|---|
| Ana sayfa | `/` | SSG | Herkese aynı, nadiren değişir |
| İçerik sayfaları (19) | `/pages/*` | SSG | Sabit metin |
| Gizlilik, koşullar, iade | `/policies/*` | SSG | Sabit metin |
| Blog yazısı (9), yazdırılabilir (4) | `/blog/*`, `/printables/*` | SSG | Sabit metin |
| Koleksiyon | `/collections/*` | SSR | Filtre adreste, arama motoru dolu HTML görmeli |
| Ürün | `/products/*` | SSR | Fiyat ve stok güncel, arama motoru görmeli |
| Arama | `/search` | SSR | Sonuç adresteki aramaya bağlı |
| Markalar, marka | `/brands`, `/brands/*` | SSR | Ürün sayısı ve liste katalogla değişir |
| Kampanyalar, kampanya | `/campaigns`, `/campaigns/*` | SSR | Kampanya ürünleri ve fiyatları güncel olmalı |
| Blog listesi | `/blog` | SSR | Kategori adreste |
| Sepet | `/cart` | CSR | Kişiye özel, sunucu bilmez |
| Ödeme (adres, kargo, ödeme), onay | `/checkout`, `/checkout/success` | CSR | Kişiye özel; boş sepetle açılmaz |
| Giriş, kayıt, şifre sıfırlama | `/account/login`, `/register`, `/reset-password` | CSR | Yalnızca misafire açık |
| Profil, siparişler, sipariş, adresler, yorumlar | `/account`, `/account/orders`, `/account/orders/*`, `/account/addresses`, `/account/reviews` | CSR | Yalnızca üyeye açık |
| Favoriler, planlayıcı ve defter testi | `/wishlist`, `/planner-quiz`, `/notebook-quiz` | CSR | Kişiye özel ya da tamamen etkileşimli |
| Bileşen vitrini | `/styleguide` | SSR | Geliştirme sayfası, arama motoruna kapalı |

Seçim [nuxt.config.ts](nuxt.config.ts) içindeki `routeRules` ile yapılır.

## API
Hepsi `http://localhost:4000/api` altında: `/health`, `/products`, `/products/:handle`, `/products/:handle/related`,
`/suggestions`, `/menu`, `/collections`, `/collections/:handle`, `/brands`, `/brands/:handle`, `/campaigns`,
`/campaigns/:slug`, `/banners`, `/content/:section/:slug`, `/posts`, `/posts/:slug` ve `POST /contact`.

`/products` süzgeçleri: `collection`, `q`, `color`, `brand`, `layout`, `monogram`, `available`, `minPrice`, `maxPrice`,
`sort`, `page` ve `limit`.

## Lighthouse
Derlenmiş site, geliştirildiği bilgisayarda ölçüldü (25.12.2026). Sonuç bilgisayara göre değişebilir.

| Sayfa | Mobil performans | Erişilebilirlik |
|---|---|---|
| Ana sayfa | 98 (masaüstü 100) | 100 |
| Koleksiyon, ürün | 94 | 100 |
| Blog listesi, içerik sayfası | 98 | 100 |

## Bilinen eksikler
- Sipariş tutarı tarayıcıda hesaplanır; gerçek bir mağazada bunu sunucu yapmalıdır.
- Ödeme demodur, yalnızca deneme kartı kabul edilir. Vergi ve kargo tutarları örnektir.
- Ürün resimleri fotoğraf değil çizimdir; site bu yönüyle orijinalden bilerek ayrılır.
- Çoklu dil ve koyu tema yoktur. Site yayında değildir.
- Mağaza listesi örnektir, ödül puanları toplanmaz.

## Belgeler
- [Proje raporu](docs/RAPOR.md)
- [Mimari ayrıntıları](docs/MIMARI.md)
- [Video akışı](docs/VIDEO_AKISI.md)
- [Yapay zekâ kullanım günlüğü](AI-LOG.md)
- [Yapay zekâya verilen proje kuralları](CLAUDE.md)

## Commit geçmişi

Bu depodaki 60 commit, [appointed](https://github.com/SevvalGungor20/appointed) projesinin 448387f sürümü ve yerel değişikliklerden sonradan oluşturuldu. Tarihler 30 güne yapay olarak dağıtıldı ve gerçek geliştirme zamanlarını göstermez.
