# Appointed: Nuxt ile e-ticaret ön yüzü (ders projesi)

appointed.co'nun ön yüzü eğitim amacıyla yeniden geliştiriliyor. Asıl görsel referans gerçek site,
yardımcı referans düz HTML klondur. Hedef: tüm sayfalar, modallar, çekmeceler ve açılır menüler.

## Komutlar
- `npm run dev`: Express (4000) ve Nuxt (3000) birlikte
- `npm run dev:emulator`: aynısı, ama Firebase yerine bu bilgisayardaki emülatörle (Java 25+ gerekir, kapanınca veriler silinir)
- `npm run typecheck` ve `npm run typecheck:api`: tip kontrolü
- `npm test`: tüm testler, Vitest ile (`test:api` yalnızca API, `test:stores` yalnızca store'lar)
- `npm run test:firebase`: Firebase servisi ve `firestore.rules` testleri (emülatörde)
- `npm run seed:emulator`: açık emülatöre örnek üye, sipariş, adres ve yorum yazar
- `npm run generate:catalog`: `scripts/catalog` tanımlarından ürün, marka, kampanya verisini ve bütün çizimleri üretir
- `npm run build`: üretim derlemesi (ana sayfa SSG olduğu için Express'i de kendisi açar)

## Klasörler
- `app/components/{atoms,molecules,organisms,templates}`: Atomic Design katmanları
- `app/composables`: arayüzden ayrılmış mantık
- `app/services`: Firebase bağlantısı (`Backend` arayüzü ve karşılığı); SDK başka yerde import edilmez
- `app/stores`: Pinia store'ları (auth, cart, catalog, wishlist, order, ui)
- `app/plugins`: oturum ve kullanıcı verisi, kaydırınca beliren öğeler (`v-reveal`)
- `app/middleware`: sayfa korumaları (auth, guest, cart-not-empty)
- `app/pages`: dosya tabanlı yönlendirme
- `shared/types`: Nuxt ve Express'in ortak TypeScript tipleri
- `shared/utils`: formda ve Express'te ortak çalışan kurallar
- `api`: Express + JSON. İçerik sayfaları `api/data/pages.json`, blog `api/data/posts.json` içindedir (elle düzenlenir).
  Diğer JSON dosyaları üretilir, elle düzenlenmez
- `scripts/catalog`: ürün, marka ve kampanya tanımları; `scripts/art`: SVG çizimleri

## Kurallar
- Nuxt 3 kullanılır (ödev şartı), 4'e yükseltilmez. `app/` klasör düzeni `compatibilityVersion: 4` ayarından gelir.
- Bileşenler `<script setup lang="ts">` ile yazılır, prop ve emit'ler tiplenir. `any` kullanılmaz.
- Bir katman yalnızca kendinden alt katmanları kullanır; atom başka bileşen kullanmaz. Atom ve moleküller store'a veya API'ye erişmez;
  veri prop ile gelir, olay emit ile çıkar.
- Ortak durum Pinia'da, tekrar kullanılan mantık composable'da tutulur.
- Her pencere ve çekmece `BaseDialog` molekülü üzerine kurulur, açık olan `ui` store'undaki `activePanel` ile belirlenir.
  `default` layout'taki pencereler `Lazy` önekiyle yazılır, kodu ilk açılışta iner.
- Renk, font ve geçişler `main.css` değişkenlerinden alınır. Bileşen stilleri `scoped` olur.
- Render modu `nuxt.config.ts` içindeki `routeRules` ile seçilir ve gerekçesi yorumla yazılır:
  içerik sayfaları ve blog yazıları SSG, koleksiyon/ürün/arama/marka/kampanya/blog listesi SSR, kullanıcıya özel sayfalar CSR.
- Katalog verisi Express'ten; üyelik, sepet, favori, sipariş, adres, yorum ve bülten Firebase'den gelir.
- Bulut verisini `firestore.rules` korur. Veri biçimi değişirse kurallar ve `tests/firebase.test.ts` de değişir.
- Yeni içerik sayfası için bileşen değil veri yazılır; blokları `ContentBlocks.vue` çizer.
- Herkese açık her sayfa başlık ve paylaşım etiketlerini `usePageSeo` ile verir.
- Formlar `useFormValidation` kullanır; kurallar `app/utils` içinde saf fonksiyondur ve test edilir.
- Orijinal siteye otomatik istek atılmaz; logosu, fotoğrafları ve metinleri kopyalanmaz.
- Ödeme demodur: yalnızca deneme kartı kabul edilir, kart alanları hiçbir yere yazılmaz.
- Gizli bilgiler `.env` içinde kalır, repoya girmez.
- Site metinleri İngilizce (orijinal gibi), kod yorumları Türkçedir.

## Her aşamanın sonunda
1. Tip kontrolü ve build çalıştırılır, sayfa tarayıcıda denenir.
2. `AI-LOG.md` güncellenir: ne istendi (istem aynen yazılır), ne üretildi, ne doğrulandı, ne neden düzeltildi.
   Yalnızca gerçekten olanlar yazılır.
