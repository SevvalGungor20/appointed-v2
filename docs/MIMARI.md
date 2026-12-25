# Mimari ayrıntıları

[Proje raporunun](RAPOR.md) eki: katmanlar, sayfa korumaları, store'lar, render modları ve veri kaynakları.

## Atomic Design
| Katman | Sayı | Görevi | Örnek |
|---|---|---|---|
| Atom | 16 | Tek, bölünemeyen arayüz parçası; başka bileşen kullanmaz | `BaseButton`, `BaseInput`, `PriceTag`, `StarRating` |
| Molekül | 37 | Birkaç atomun tek iş için birleşimi | `ProductCard`, `BaseDialog`, `FormField` |
| Organizma | 50 | Sayfanın bağımsız bölümü | `SiteHeader`, `ProductGrid`, `CartDrawer` |
| Şablon | 6 | İçeriksiz sayfa iskeleti | `CatalogTemplate`, `ContentTemplate` |
| Sayfa | 28 dosya | Şablonu gerçek veriyle doldurur | `products/[handle].vue` |

**Kural:** Atom ve moleküller store'a veya API'ye erişmez. Veri prop ile girer, olay emit ile çıkar.
Örneğin `ProductCard` kalbe basıldığını yalnızca bildirir; favoriye ekleme işini `ProductGrid` yapar.
Bu yüzden kart her listede aynen kullanılabiliyor.

Beş layout var: `default`, `checkout`, `account` (soldaki hesap menüsü), `auth` (giriş ve kayıt) ve `print`.

## Sayfa korumaları
| Middleware | Görevi |
|---|---|
| `auth` | Misafiri giriş sayfasına yollar, girişten sonra istediği sayfaya döndürür |
| `guest` | Oturumu açık üyeyi giriş ve kayıt sayfalarından hesabına yollar |
| `cart-not-empty` | Boş sepetle ödeme sayfasını açmaz |

Üçü de Firebase'in ya da sepetin hazır olmasını bekler; beklemeseydi sayfa yenilenince üye misafir sanılırdı.

## Veri akışı
```
Express (JSON)  ──>  sayfa (useFetch)  ──>  şablon  ──>  organizma  ──>  molekül  ──>  atom
                                                             ▲                │
Firebase  <──>  services  <──>  Pinia store  <── composable ─┴──── emit ──────┘
```

## Pinia store'ları
| Store | Tuttuğu durum | Kullanıldığı yerler |
|---|---|---|
| `cart` | Sepet satırları, adet, indirim kodu | Header, sepet çekmecesi, ürün formu, sepet, ödeme |
| `wishlist` | Favori ürünler | Header, ürün kartları, ürün sayfası, favoriler |
| `ui` | Açık olan pencere (aynı anda bir tane) | Header ve bütün pencereler |
| `auth` | Oturum açan kullanıcı | Hesap, ödeme, yorum, sepet ve favori eşitleme |
| `catalog` | Menü, marka ve koleksiyon listeleri (bir kez istenir) | Header, mega menü, markalar sayfası |
| `order` | Son verilen sipariş | Ödeme ve onay sayfası |

## Composable'lar
Arayüzden ayrılan mantık 21 composable'da toplandı. Örnekler: `useCatalog` (adres çubuğundan filtre),
`useVariantSelection` (renk ve seçenek), `useCheckout` (adımlar, doğrulama, sipariş), `useFormValidation` (dört ana formun ortak denetimi), `useQuiz` (öneri testi).

## Render modları
| Mod | Sayfalar | Gerekçe |
|---|---|---|
| **SSG** | Ana sayfa, içerik ve politika sayfaları, blog yazıları, yazdırılabilirler | Nadiren değişir. Derlemede 36 hazır HTML üretilir, en hızlı açılan yöntem budur. |
| **SSR** | Koleksiyon, ürün, arama, markalar, marka, kampanyalar, kampanya, blog listesi | İçerik adrese ve filtreye bağlı. Arama motoru dolu HTML görür. |
| **CSR** | Sepet, ödeme, hesap, favoriler, öneri testleri | Kişiye özel. Sunucu bu veriyi bilmez, arama motorunun görmesi gerekmez. |

Seçim [nuxt.config.ts](../nuxt.config.ts) içindeki `routeRules` ile yapılıyor.

## Mobil hız
- Derlenen dosyalar sıkıştırılmış gönderilir (`compressPublicAssets`), stiller HTML'in içinde gelir (`inlineStyles`).
- Nuxt 3'ün aynı stiller için ayrıca yazdığı dosya bağlantıları kaldırılır (`build:manifest`), sayfa onları beklemez.
- Sepet, arama ve giriş gibi pencerelerin kodu ilk açılışta iner (`Lazy` bileşenler).
- Firebase'in kullanılmayan Google/Facebook giriş betikleri indirilmez (`initializeAuth`).

## Veri kaynakları
- **Express + JSON (yerel):** 17 uç; 110 ürün, 11 marka, 10 koleksiyon, 4 kampanya, içerik sayfaları, blog ve iletişim
  formu. Filtreleme (renk, marka, düzen, fiyat, stok, monogram), sıralama ve sayfalama sunucuda yapılıyor.
- **Katalog üretimi:** `scripts/generate-catalog.ts` ürün verisini ve SVG çizimleri projedeki tanımlardan üretiyor,
  dışarıya istek atmıyor.
- **Firebase (bulut):** Üyelik, sepet, favoriler, siparişler, adresler, yorumlar ve bülten. Firestore koleksiyonları:
  `carts`, `reviews`, `users` (altında `addresses` ve `orders`) ve `newsletter`. Arayüz Firebase'i doğrudan tanımıyor, yalnızca
  `Backend` arayüzünü kullanıyor. Veriyi `firestore.rules` koruyor: herkes yalnızca kendi kaydını
  okuyabiliyor; yorumlar herkese açık ama yalnızca yazarı değiştirebiliyor.
- **Ortak tipler:** `shared/types` hem Nuxt hem Express tarafından kullanılıyor. API'nin biçimi değişirse
  tip kontrolü arayüzdeki hatayı gösteriyor.
