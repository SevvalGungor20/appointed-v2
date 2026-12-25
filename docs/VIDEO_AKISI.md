# Video akışı

Toplam 4 dakika 45 saniye (istenen süre 3-5 dakika). Cümleleri okumak yerine kendi sözlerinle anlat.
Süre taşarsa önce 4. bölümü kısalt.

## Çekimden önce
- [ ] `npm run dev:emulator` çalışıyor, ardından `npm run seed:emulator` çalıştırıldı, http://localhost:3000 açık
- [ ] Çıkış yapılmış, sepet boş, promosyon penceresi kapatılmış
- [ ] VS Code'da proje açık, yazı boyutu büyütülmüş; gösterilecek dosyalar sekmelerde hazır
- [ ] **`.env` dosyası kapalı**, ekranda şifre ya da başkasının e-postası görünmüyor

## 1. Giriş (25 sn)
**Ekran:** Orijinal site ve bizim ana sayfa yan yana.
- Hangi siteyi, neden seçtin; Nuxt, Pinia, Express, Firebase
- Görseller kopyalanmadı, bu proje için çizildi

## 2. Alışveriş akışı (1 dk 30 sn)
**Ekran:** Tarayıcı.
1. Planners → renk ve düzen filtresi. **Adres çubuğunu göster:** filtre adreste, geri tuşu çalışıyor
2. Ürün → galeri okları, renk değiştir (görsel değişir), yorumlar → sepete ekle, çekmece açılır
3. Header'daki hesap ikonu → giriş penceresi → test üyesiyle gir. Hesaptaki sepet misafir sepetiyle birleşir
4. Ödeme: kayıtlı adres → kargo → deneme kartı → onay → hesapta sipariş ayrıntısı

## 3. Mimari (1 dk 10 sn)
**Ekran:** Solda kod, sağda http://localhost:3000/styleguide

| Göster | Söyle |
|---|---|
| `atoms/PriceTag.vue` → `molecules/ProductCard.vue` | Kart atomlardan oluşur. Store bilmez, `emit('toggleWish')` ile haber verir |
| `organisms/ProductGrid.vue` | Kartı store'a bağlayan yer burası |
| `templates/CatalogTemplate.vue` | Koleksiyon, marka ve arama sayfası aynı iskeleti kullanır |
| `stores/cart.ts` | Header, çekmece ve sepet sayfası aynı store'u okur |
| `middleware/auth.ts` | Misafir hesap sayfasını açamaz, girişten sonra oraya döner |

## 4. Render modları ve veri (45 sn)
**Ekran:** `nuxt.config.ts` içindeki `routeRules`, sonra `firestore.rules`.
- SSG: ana sayfa ve içerik. SSR: ürün ve koleksiyon. CSR: sepet ve hesap. Her birinin nedenini bir cümleyle söyle
- Ürün sayfasında "Sayfa kaynağını görüntüle": ürün adı HTML'in içinde
- Katalog Express'ten, kişisel veri Firestore'dan; kurallar herkese yalnızca kendi verisini açar

## 5. Yapay zekâyı nasıl yönettim (45 sn)
**Ekran:** `CLAUDE.md`, sonra `AI-LOG.md`.
- Önce plan ve yazılı kurallar, sonra kod; her aşamada test ve tarayıcı denemesi
- Bir gerçek hata anlat: adres formu dolunca sayfa kendiliğinden ödeme adımına atlıyordu. Testler geçiyordu,
  tarayıcıda görüldü
- `npm test`: 58 test geçiyor

## 6. Kapanış (10 sn)
- Geliştirilebilecek şey: sipariş tutarını sunucuda hesaplamak

---

# Gelebilecek sorular

**Neden `ProductCard` store'u doğrudan kullanmıyor?**
Kart başka yerde de kullanılabilsin ve tek başına denenebilsin diye. Store'a bağlasaydım her yerde aynı davranmak zorunda kalırdı.

**Neden her sayfa SSR değil?**
Ana sayfa herkes için aynı, her istekte yeniden üretmek gereksiz. Sepeti ise sunucu bilmiyor, SSR boş veya yanlış HTML üretirdi.

**Hydration nedir, nerede sorun oldu?**
Sunucunun HTML'ini Vue'nun tarayıcıda devralmasıdır. İki tarafın ilk çıktısı aynı olmalı. Bu yüzden sepet, sayfa hazır olduktan sonra tarayıcı deposundan yükleniyor.

**Composable ile store arasındaki fark ne?**
Store'daki durum bütün uygulamada ortaktır. Composable yeniden kullanılan mantıktır; durumu genelde kullanan bileşene aittir.

**Neden hem Express hem Firebase var?**
Katalog herkese açık ve salt okunur. Üyelik ve sipariş ise kişiye özel ve kalıcı, kimlik doğrulama ve güvenlik kuralı gerektiriyor.

**Firebase anahtarı tarayıcıda görünüyor, güvenli mi?**
Bu anahtar projeyi tanıtır, yetki vermez. Veriyi `firestore.rules` korur.

**Fiyatlar neden cent cinsinden?**
Ondalık sayılar toplanırken küçük hatalar oluşur (0,1 + 0,2 gibi). Tam sayıda bu olmaz.

**Pencereler nasıl çalışıyor?**
Hepsi `BaseDialog` molekülünden türüyor. O da tarayıcının `<dialog>` öğesini kullanıyor; Escape ile kapanma ve odağın içeride kalması hazır geliyor.

**Üye olmayan biri `/account/orders` adresini açarsa ne olur?**
`auth` middleware'i Firebase'in oturumu okumasını bekler, oturum yoksa giriş sayfasına yollar. Girişten sonra istediği
sayfaya döner. Veriyi yine de `firestore.rules` korur; middleware yalnızca arayüzü yönlendirir.

**Misafirken doldurduğum sepet girişte ne oluyor?**
Hesaptaki sepete ekleniyor. Sepetin sahibi tarayıcıda tutulduğu için sayfa yenilenince ikinci kez eklenmiyor.

**Ürün resimleri nereden geliyor?**
`scripts/generate-catalog.ts` bunları SVG olarak çiziyor. Orijinal sitenin fotoğrafları ve logosu kullanılmadı.
