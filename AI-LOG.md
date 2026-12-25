# Yapay zekâ kullanım günlüğü

Araç: Claude Code

Aşama 0-8'de istekler özetlenerek, Aşama 9'dan itibaren yazıldıkları gibi aktarılmıştır.
Bu günlük Aşama 9'a kadar `AI_GUNLUGU.md` adını taşıyordu.

## Aşama 0: İnceleme ve plan (22.12.2026)
- **İstenen:** Klonu incele, ödev gereksinimlerine göre yol haritası çıkar.
- **Üretilen:** Klonun ve gerçek sitenin sayfa envanteri, bileşen katmanları, sayfa bazında render modları.
- **Bulunan sorunlar:** Klon yalnızca ana sayfadan oluşuyor. Gövde yazı tipi ve menü orijinalden farklı,
  bazı ürün görselleri yanlış.
- **Karar:** Klon başlangıç, gerçek site asıl referans.

## Aşama 1: Kurulum (22.12.2026)
- **İstenen:** Node.js ve Git'i kur, projeyi `C:\projeler\appointed` içinde başlat.
- **Üretilen:** Nuxt 4 iskeleti, Pinia, Express API başlangıcı, ortak TypeScript tipi, `BaseButton` atomu,
  render modu kuralları, `CLAUDE.md`.
- **Kararlar:**
  - Proje, yolunda Türkçe karakter ve boşluk olmayan bir klasöre kuruldu.
  - TypeScript 7 yerine 5.9 seçildi: 7 yeni bir ana sürüm, araç uyumluluğu riski alınmadı.
- **Yapay zekânın hatası ve düzeltme:** İlk sürümde butonun `disabled` değeri isteğin durumuna bağlıydı.
  İstek yalnızca tarayıcıda başladığı için sunucu ve tarayıcı farklı HTML üretti (hydration mismatch).
  Konsol kontrolünde görüldü, bağ kaldırıldı, uyarı kayboldu.
- **Doğrulama:** Sayfa tarayıcıda açıldı, Express API'den yanıt aldı. Nuxt tip kontrolü, API tip kontrolü ve üretim derlemesi hatasız geçti.

## Aşama 2: Veri ve API (22.12.2026)
- **İstenen:** Gerçek siteden yaklaşık 40 ürünü indir, tipli veri modeli ve API'leri kur.
- **Üretilen:** Ortak katalog tipleri, tekrar çalıştırılabilir içe aktarma betiği (42 ürün, 10 koleksiyon,
  yerel görseller), filtreli Express API ve 7 API testi.
- **Kararlar:**
  - Fiyatlar cent cinsinden tam sayı tutuluyor, ondalık toplama hataları oluşmuyor.
  - Ürün açıklamaları siteden kopyalanmadı, proje için yazıldı.
  - Stokta olmayan ürünler bilerek alındı, "tükendi" durumu gösterilebilsin diye.
- **Yapay zekânın hataları ve düzeltmeler:**
  - Bazı açıklamalar üründen emin olunmadan yazılmıştı (ör. The Workbook için "büyük boy", aslında kompakt;
    Morning Ritual Set için "yazacak bir şey", aslında kupa ve altlık). Kaynakla karşılaştırılıp düzeltildi.
  - Kaynak etiketlerdeki "size_Workbook" ölçü sanılmıştı; ölçüler artık rakam içermek zorunda.
  - Setlerdeki anlamsız "Title" seçenek adı "Style" yapıldı.
- **Ders:** Testler verinin biçimini doğruladı ama anlam hatalarını yakalamadı. Onları elle inceleme buldu.

## Aşama 3: Tasarım temeli, atomlar ve moleküller (22.12.2026)
- **İstenen:** Gerçek siteye göre tasarım değişkenlerini kesinleştir, atom ve molekülleri yap.
- **Üretilen:** 8 atom, 8 molekül ve hepsini gerçek veriyle gösteren `/styleguide` sayfası.
- **Kararlar:**
  - Ölçüler klondan değil, gerçek siteden tarayıcıyla alındı. Klonun gövde yazı tipi yanlıştı (Archivo),
    doğrusu Cormorant Garamond.
  - Moleküller store'a veya API'ye erişmiyor: veri prop ile giriyor, olay emit ile çıkıyor.
  - Akordeon ve seçenek düğmeleri yerel HTML öğeleriyle (details, radio) yapıldı, klavye desteği hazır geliyor.
  - "From" fiyatında monogram ücreti sayılmıyor, yoksa neredeyse her üründe yazardı.
- **Yapay zekânın hataları ve düzeltmeler:**
  - Kartın gizli "Add" butonu altta ince bir çizgi olarak sızıyordu, ekran görüntüsünde fark edilip düzeltildi.
  - Dokunmatik ekranda hiç görünmeyen ikinci ürün görseli de iniyordu, kapatıldı.
- **Doğrulama:** Favori, sepete ekleme olayı, adet sınırları, seçenekler, arama ve e-posta doğrulaması tarayıcıda
  denendi. 375 px genişlikte yatay taşma yok.

## Aşama 4: Site iskeleti ve pencereler (22.12.2026)
- **İstenen:** Header, menüler, arama, sepet çekmecesi, pencereler, footer ve Pinia store'ları.
- **Üretilen:** 3 store (cart, wishlist, ui), 5 composable, 1 atom (`BaseDialog`), 5 molekül, 13 organizma,
  mega menü için `/api/menu` ucu, 7 store testi ve 1 yeni API testi.
- **Kararlar:**
  - Bütün pencereler tek bir `BaseDialog` atomundan türüyor. Yerel `<dialog>` kullandığı için Escape ile kapanma
    ve odağı içeride tutma tarayıcıdan geliyor.
  - Aynı anda tek pencere açık olabiliyor, bunu `ui` store'u yönetiyor.
  - Sepet ve favoriler localStorage'da saklanıyor ve sayfa hazır olduktan sonra yükleniyor. Sunucu bu veriyi
    bilmediği için önce yüklenseydi hydration hatası olurdu.
  - Farklı monogramlı aynı ürün sepette ayrı satır oluyor.
- **Yapay zekânın hataları ve düzeltmeler:**
  - Açık menünün alt çizgisi görünmüyordu: `ref()` nesneyi proxy'ye sardığı için `===` karşılaştırması hep yanlıştı.
    `shallowRef` ile düzeldi. Tip kontrolü bunu yakalamadı, ekran görüntüsünde fark edildi.
  - "pen" aramasında ilk sırada bir planlayıcı çıkıyordu. Artık başlık eşleşmeleri önce geliyor, testi de yazıldı.
- **Doğrulama:** 15 test, iki tip kontrolü ve derleme geçti. Menü, arama, favori, tek ve çok seçenekli ürün ekleme,
  monogram, adet, sayfa yenileyince sepetin kalması ve promosyonun kendiliğinden açılması tarayıcıda denendi.
  Ana sayfada 375 px genişlikte yatay taşma yok.
- **Eksik:** Bülten formu henüz hiçbir yere kayıt yapmıyor (6. aşama). Menülerdeki sayfaların çoğu daha yok.

## Aşama 5: Alışveriş akışı (22.12.2026)
- **İstenen:** Ana sayfa, koleksiyon, ürün, sepet ve demo ödeme sayfaları.
- **Üretilen:** 7 sayfa (ana sayfa, koleksiyon, arama, ürün, sepet, ödeme, onay), 3 şablon (`CatalogTemplate`,
  `ProductTemplate`, `SummaryTemplate`), `checkout` layout'u, `order` store'u, `useCatalog` ve `useCheckout`
  composable'ları, 6 yeni test.
- **Kararlar:**
  - Filtrelerin tek kaynağı adres çubuğu. Sonuç bağlantı olarak paylaşılabiliyor, geri tuşu çalışıyor ve
    sunucu ilk HTML'i filtrelenmiş üretiyor.
  - Ana sayfa derlemede üretiliyor (SSG) ve ürünleri API'den alıyor. Bu yüzden `scripts/build.ts` derleme
    boyunca Express'i de açıyor.
  - Fiyat, kargo, indirim ve vergi hesabı arayüzden ayrı, test edilen saf fonksiyonlarda (`utils/pricing.ts`).
  - Ödemede kart alanı hiç yok. Adres içerdiği için sipariş tarayıcı deposuna yazılmıyor.
- **Yapay zekânın hataları ve düzeltmeler:**
  - Ürün sayfası telefonda yatay taşıyordu. Kaynağı kartlardaki görünmez ekran okuyucu yazısıydı; ölçülerek bulundu.
  - Dar ürün kartlarında renk noktaları yandaki karta taşıyordu. Kart artık ekrana değil kendi genişliğine
    bakıyor (container query).
  - Sayfa numarasına basınca ekran listenin altında kalıyordu, artık başa dönüyor.
- **Doğrulama:** 21 test, iki tip kontrolü ve derleme geçti. Filtreleme, geri tuşu, sayfalama, varyant görseli,
  geçersiz ve geçerli indirim kodu, boş form hataları ve demo sipariş tarayıcıda denendi. Olmayan ürün ve
  koleksiyon 404 dönüyor. Derlenen ana sayfa HTML'inde ürünler hazır geliyor.
- **Eksik:** Vergi oranı (%6) ve kargo ücretleri demo değerlerdir. Siparişler henüz kaydedilmiyor (6. aşama).

## Aşama 6: Firebase (22.12.2026)
- **İstenen:** Üyelik, favoriler, sipariş geçmişi ve bülten kaydı.
- **Üretilen:** `Backend` arayüzü ve Firebase karşılığı (`app/services`), `auth` store'u, 5 sayfa (giriş, kayıt,
  şifre sıfırlama, hesap, favoriler), 1 şablon (`AuthTemplate`), 2 organizma, 2 composable, `firestore.rules`,
  8 yeni normal test ve emülatörde çalışan 5 Firebase testi.
- **Kararlar:**
  - Sayfalar ve store'lar Firebase'i bilmiyor, yalnızca `Backend` arayüzünü kullanıyor. Eşitleme bu sayede
    sahte bir bulutla test edilebiliyor.
  - Firebase SDK'sı sayfa hazır olduktan sonra ayrı dosya olarak yükleniyor. Ayar girilmemişse alışveriş yine çalışıyor.
  - Misafirin favorileri tarayıcıda, üyeninki bulutta duruyor. Girişte ikisi birleşiyor ve tarayıcıdaki kopya
    siliniyor; yoksa başka cihazda kaldırılan ürün geri gelirdi.
  - Veriyi arayüz değil güvenlik kuralları koruyor: herkes yalnızca kendi verisine ulaşıyor, sipariş sonradan
    değiştirilemiyor, bülten listesini siteden kimse okuyamıyor.
  - Girişten sonra yalnızca site içi adreslere dönülüyor (open redirect önlemi).
- **Yapay zekânın hataları ve düzeltmeler:**
  - Giriş yapınca bulut listesi hiç okunmuyordu, çünkü kullanıcı ve durum iki adımda değişince ikinci adım
    "zaten işlendi" sanılıyordu. Testler yakaladı.
  - Firebase yüklenirken kalbe tıklanırsa favori kaybolabiliyordu. Kod okunurken fark edildi, testi yazıldı.
  - Yanlış şifrede genel hata çıkıyordu. Tarayıcı denemesinde görüldü, anlaşılır mesaj eklendi.
  - Emülatör ilk denemede açılmadı. Java, geçici klasörü kullanamıyordu; `scripts/emulators.ts` ona proje içinde
    bir klasör gösteriyor.
- **Doğrulama:** 29 normal test, 5 Firebase testi, iki tip kontrolü ve derleme geçti. Kayıt, giriş, çıkış, yanlış
  şifre, favorilerin taşınması, sipariş kaydı ve geçmişi, bülten ve girişten sonra dönüş emülatörle tarayıcıda
  denendi. Hesap, favoriler ve giriş sayfalarında 375 px genişlikte yatay taşma yok.
- **Gerçek Firebase:** Proje, üyelik ayarı, veritabanı ve kurallar öğrenci tarafından konsoldan kuruldu. Misafirin
  üye, sipariş ve bülten verisini okuyamadığı ayrıca denendi. Öğrenci sitede demo sipariş verdi, sipariş
  hesabına kaydedildi.
- **Eksik:** Sipariş tutarı tarayıcıda hesaplanıyor; gerçek bir
  mağazada bunu sunucu yapmalıydı.

## Aşama 7: İçerik sayfaları, blog ve testler (22.12.2026)
- **İstenen:** Menü ve footer'daki eksik sayfalar tek şablonla, blog ve planlayıcı bulma testi.
- **Üretilen:** 19 içerik sayfası, 2 politika sayfası, 9 blog yazısı, planlayıcı ve defter testi, 4 yazdırılabilir
  sayfa. `ContentTemplate` şablonu, `print` layout'u, 1 atom, 5 molekül, 9 organizma, 3 composable, 4 yeni API ucu
  ve 8 yeni test.
- **Kararlar:**
  - Sayfalar kod değil veri: `api/data/pages.json` ve `posts.json` içindeki bloklardan kuruluyor. Blokları
    bileşenlere eşleyen tek yer `ContentBlocks.vue`. TypeScript'te ayrık birleşim tipi (`ContentBlock`) kullanılıyor.
  - İçerik sayfaları ve yazılar SSG. Blog listesi, kategori adres çubuğundan geldiği için SSR. Testler CSR.
  - İletişim formunun doğrulaması tek fonksiyon (`shared/utils/contact.ts`), hem formda hem Express'te çalışıyor.
    Mesajlar repoya girmeyen `.data/messages.jsonl` dosyasına yazılıyor.
  - Test puanlaması arayüzden ayrı, saf bir fonksiyon (`utils/quiz.ts`).
  - Orijinalin metinleri kopyalanmadı, bilgi yeniden yazıldı. Gerçek kişilerle yapılan röportajlar alınmadı.
    Gizlilik ve kullanım metinleri bu projenin gerçekte yaptığını anlatıyor.
- **Yapay zekânın hataları ve düzeltmeler:**
  - Defter testinde bir cevap birleşimi üç yerine iki öneri veriyordu. Bütün birleşimleri deneyen birim testi yakaladı.
  - Test sonuç kartları dardı: soru listesinin `ul` stili alt bileşene de uygulanıyordu. Ekran görüntüsünde fark edildi.
  - Test, tükenmiş ürünü bunu söylemeden öneriyordu. Artık söylüyor ve alınabilecek en yakın ürünü gösteriyor.
  - Orijinal sunucu üç görseli WebP yerine JPEG verdi. İndirme betiği türü denetlediği için fark edildi.
- **Doğrulama:** 37 normal test, 5 Firebase testi, iki tip kontrolü ve derleme geçti. Derlemede 35 sayfa hazır HTML
  olarak üretildi. Bir test, menü ve içerikteki her bağlantının var olan bir sayfaya gittiğini denetliyor. 28 adres
  375 ve 1200 px genişlikte ölçüldü, taşma ve kırık görsel yok.
- **Eksik:** Mağaza listesi uydurma örneklerdir. Ödül puanları yalnızca anlatılıyor, toplanmıyor.

## Aşama 8: Orijinalle karşılaştırma ve teslim (22.12.2026)
- **İstenen:** Siteyi orijinalle karşılaştır, son düzeltmeleri yap, raporu ve video akışını hazırla.
- **Üretilen:** Footer, arama penceresi, menü ve ana sayfada düzeltmeler; `README.md`, `docs/RAPOR.md`,
  `docs/VIDEO_AKISI.md`.
- **Orijinalden farklı bulunup düzeltilenler:** Footer'da sosyal medya ikonları ve bir bağlantı eksikti. Arama tam
  genişlikte bir paneldi, orijinaldeki gibi küçük bir kutu oldu. Geniş ekranda "More" yerine Stationery, Sets ve
  Shop All görünüyor. Ana sayfada dördüncü koleksiyon kartı eklendi, hizalama ve yazı boyutları düzeltildi.
- **Bilinçli farklar:** Yazı tipleri (orijinaller ücretli), metinler (yeniden yazıldı), arama kutusunda anlık
  sonuçlar, footer'daki telif satırı yerine "öğrenci projesi" notu.
- **Yanlış alarm:** Otomatik tarama boş sepet sayfasında başlık olmadığını söyledi. Kod ve normal sekme kontrol
  edildi: sayfa doğruydu, tarama gizli bir çerçevede çalıştığı için sepet yüklenmemişti. Kod değiştirilmedi.
- **Doğrulama:** 22 adres 320, 375, 768 ve 1360 px genişlikte tarandı (taşma, kırık görsel, başlık, düğme ve alan
  adları). Kişisel sayfalar, çerçeve görünür hale getirilip yeniden ölçüldü. 404 sayfası çerçevede açılmadığı için
  geniş ekranda gözle kontrol edildi. 37 normal test, 5 Firebase testi, iki tip kontrolü ve derleme geçti. Derlenmiş site ayrıca açılıp
  11 adresle denendi.

## Aşama 9: Ödev belgesine göre puanlama (22.12.2026)
- **İstem:** "bu ödevi dikkatlice puanla" (ödev belgesi ve depo bağlantısıyla)
- **Üretilen:** Kod değil, değerlendirme. Depo ayrı bir klasöre indirildi, testler ve derleme çalıştırıldı, sayfalar
  tarayıcıda gezildi ve her madde belgeyle karşılaştırıldı.
- **Sonuç:** Sözlü savunma hariç 68,5 / 100. Bu, yapay zekânın tahminidir, hocanın notu değildir.
- **Bulunan başlıca eksikler:** Az sayıda ürün, atom ve layout; middleware ve `catalog` store'u yok; adres, yorum,
  sipariş ayrıntısı, marka ve kampanya sayfaları yok; ödeme tek adımlı; ürün ve koleksiyon sayfalarının düzeni
  orijinalden farklı; görseller orijinal siteden indirilmiş (belge bunu yasaklıyor); README ve bu günlük eksik.
- **Ders:** Önceki aşamalarda belgenin sayısal alt sınırları tek tek işaretlenmemişti.

## Aşama 10: Mimari, formlar ve hesap sayfaları (25.12.2026)
- **İstem:** "tamam eksik gördüğüm düzeltmeleri yap ve güncelle" (Aşama 10-13'ün tamamı bu istemle yapıldı)
- **Üretilen:** 6 yeni atom (toplam 16), `auth` ve `account` layout'ları, 3 middleware, `catalog` store'u, dört ana form
  (giriş, kayıt, adres, ödeme) için ortak doğrulama, üç adımlı ödeme, giriş penceresi, profil, adres defteri,
  yorumlar ve sipariş ayrıntısı. Koleksiyonda solda dikey filtreler, telefonda filtre çekmecesi; üründe solda oklu
  galeri, sağda bilgiler.
- **Kararlar:**
  - `BaseDialog` başka bir atom kullandığı için molekül katmanına taşındı.
  - Ödeme adımı adres çubuğunda duruyor, geri tuşu çalışıyor. Kart alanları yalnızca sayfanın belleğinde: siparişe,
    tarayıcı deposuna ya da buluta yazılmıyor. Yalnızca bilinen deneme kartı kabul ediliyor.
- **Yapay zekânın hataları ve düzeltmeler:**
  - Adreste `?step=payment` varken adres formu dolduğu anda, düğmeye basılmadan ödeme adımına atlanıyordu. Birim
    testleri geçiyordu, tarayıcı denemesinde görüldü. Açılamayan adım artık adres çubuğundan da siliniyor.
  - Telefonda tek filtre seçince çekmece kapanıyordu, çünkü her adres değişikliği bütün pencereleri kapatıyordu.
  - Bildirim kaybolurken bir an boş kutu kalıyordu, 320 px genişlikte sayfa numaraları taşıyordu. İkisi de düzeltildi.

## Aşama 11: Katalog, çizimler, marka ve kampanyalar (25.12.2026)
- **Üretilen:** 110 ürün, 11 marka, 4 kampanya, ana sayfa afişi; bunları ve 419 SVG çizimi üreten
  `scripts/generate-catalog.ts`. Yeni uçlar: `/brands`, `/campaigns`, `/banners`, `/suggestions`. Marka ve planlayıcı
  düzeni filtreleri, iade politikası sayfası, bütün açık sayfalarda paylaşım etiketleri (`usePageSeo`).
- **Kararlar:**
  - Orijinal siteden veri ve fotoğraf indiren betikler, indirilen görseller, logo çizimi ve basın logoları kaldırıldı.
    Yerlerine bu projeye özgü çizimler ve yazılar kondu.
  - 68 yeni ürün ile Kestrel Pen Co., Quiet Hours Press ve Linden & Loom markaları uydurmadır; sitede de öyle yazıyor.
  - Bir filtre grubunun sayıları kendi seçimi olmadan hesaplanıyor; yoksa seçilmeyen renkler listeden kaybolurdu.
- **Yapay zekânın hataları ve düzeltmeler:**
  - Üretim betiğinin ilk sürümü ürün görselleri klasörünü baştan sildi. İçinde 235 eski fotoğraf vardı; hepsi git
    geçmişinde olduğu için kayıp olmadı. Betik artık yalnızca kendi ürettiği türden (`.svg`) eski dosyaları siliyor.
  - Bir çizimde kutunun gölgesi arkasında gri blok gibi duruyordu; çizimlerin toplu görüntüsünde fark edildi.

## Aşama 12: Firestore ve örnek veri (25.12.2026)
- **Üretilen:** `carts`, `reviews` ve `users/{uid}/addresses` koleksiyonları ile kuralları, sepet eşitlemesi
  (`app/services/cart-sync.ts`), emülatör için örnek veri betiği.
- **Kararlar:**
  - Girişte misafir sepeti hesaptakine ekleniyor. Sepetin kime ait olduğu tarayıcıda tutuluyor; yoksa üyenin sayfayı
    her yenilemesinde adetler ikiye katlanırdı.
  - Bulut okunamazsa hesaptaki sepetin üzerine yazılmıyor.
  - Yorumun puan ve uzunluk sınırları yalnızca formda değil, güvenlik kurallarında da var. Üye başına ürün başına tek yorum.
- **Eksik:** Yeni kurallar gerçek Firebase projesine henüz yüklenmedi. Yüklenene kadar sepet eşitleme, adres ve yorum
  yalnızca emülatörde çalışır. (Aşama 14'te yayımlandı.)

## Aşama 13: Doğrulama ve belgeler (25.12.2026)
- **Doğrulama:** 57 birim ve API testi, 9 Firebase testi, iki tip kontrolü ve derleme geçti; 36 sayfa hazır HTML olarak
  üretildi. Derlenmiş site açılıp 18 adres denendi, olmayan ürün ve marka 404 döndü.
- **Tarayıcıda denenenler (emülatörle):** Giriş penceresi, kayıt ve hataları, misafir sepetinin birleşmesi, üç adımlı ödeme,
  sipariş ve ayrıntısı, adres ekleme, yorum yazma, filtreler, arama önerileri, çıkış ve sayfa korumaları.
  29 adres 320, 375, 768 ve 1360 px genişlikte ölçüldü.
- **Yanlış alarm:** Tarama kart görsellerini "adsız bağlantı" saydı. Aynı ürüne giden başlık bağlantısı yanında olduğu için
  bu görseller ekran okuyucudan bilerek gizlenmiş; kod değiştirilmedi.
- **Belgeler:** README genişletildi, rapor güncellendi, video akışı beş dakikaya indirildi.
- **Yapılmayanlar:** Gerçek Firebase projesiyle deneme, yayına alma, Lighthouse ölçümü, çoklu dil ve koyu tema.

## Aşama 14: Teslim öncesi son maddeler (25.12.2026)
- **İstem:** "1. firestore.rules dosyasını Firebase konsolunda yayımla. Yoksa sepet, adres ve yorumlar gerçek projede
  kaydedilmez. 2. Rapora ad, soyad ve numaranı yaz. 3. README içindeki "Neden bu site?" bölümünü kendi gerekçenle düzelt;
  onu ben yazdım. şu 3ünü yap ya da yaptırt"
- **Yapılan:** Rapora ad, soyad ve öğrenci numarası yazıldı. README'deki gerekçeyi önceki aşamada yapay zekâ sormadan yazmıştı; bu kez öğrenciye soruldu ve
  bölüm onun verdiği iki nedenle (tasarımını beğenmesi, boyutunun ödeve uygun olması) yeniden yazıldı.
- **Güvenlik kuralları:** Konsoldaki kuralların depodaki eski sürümle aynı olduğu denetlendi, yeni metin düzenleyiciye kondu.
  Yayımlama isteğini yapay zekânın kullandığı tarayıcı engelledi; kuralları öğrenci kendi tarayıcısından yayımladı.
- **Doğrulama:** Gerçek projeye oturum açmadan salt okunur istekler atıldı. Yayımdan önce yorumlar da reddediliyordu (403),
  sonra okunabildi (200). Sepet, kullanıcı, adres, sipariş ve bülten okumaları 403 döndü.
- **Eksik:** Üye olarak sepet, adres ve yorum yazma gerçek projede denenmedi, yalnızca emülatörde denendi.

## Aşama 15: Ürün sayfasını orijinale yaklaştırma (25.12.2026)
- **İstem:** Öğrenci orijinal sitenin "The Notebook" sayfasının ekran görüntüsünü gönderdi ve "bak interios kısmı var burda bu
  nedir" diye sordu. Yapay zekâ iki sayfayı karşılaştırıp altı düzen farkı listeledi; öğrenci "Evet, benzet" dedi.
- **Yapılan:** Galeri ekranın sol yarısını kaplıyor, fiyat ürün adının sağında, seçili düğmenin içi bej, seçilen rengin adı
  renklerin altında italik. Sınırlı üretim renk ayrı başlıkta (`ProductOption.limited`, `optionGroups`).
- **Neden düzeltildi:** Galerideki gri şeritler ürün çizimlerinin kendi krem zemininden geliyordu. Zemin çizimden kaldırıldı,
  rengi artık sayfa veriyor; bu yüzden ürün kartlarının zemini de griye döndü. "You May Also Like" bölümü kartlar
  kaybolmasın diye açık zemine alındı.
- **Kopyalanmayan:** Logo, ürün fotoğrafı ve yorum sayısı.
- **Doğrulama:** Üretici, değişiklikten önce mevcut 428 dosyayı birebir aynı üretti. 58 test ve iki tip kontrolü geçti, derleme
  hatasız bitti. Üç ürün sayfası 320-1360 px arasında altı genişlikte ölçüldü, yatay taşma çıkmadı. Renk, sınırlı renk ve hızlı
  ekleme penceresi tarayıcıda denendi.

## Aşama 16: Orijinaldeki animasyonlar (25.12.2026)
- **İstem:** "gerçek sayfadaki animasyonları da gerçekleştir"
- **Kaynak:** Animasyonlar projede not edilmemişti. Yapay zekâ nereden öğreneceğini sordu, öğrenci siteye bakılmasını seçti.
  Ana sayfa, bir koleksiyon ve bir ürün sayfası uygulamanın tarayıcısında açıldı; yalnızca hareketlerin süresi ve uzaklığı
  ölçüldü. Kod, fotoğraf ve metin alınmadı, sepete ürün eklenmedi.
- **Eklenen:** Ana sayfada kaydırınca sırayla beliren başlık, kart ve görseller (`v-reveal`); 5 saniyede bir değişen üst duyuru
  (`useRotation`); yana kayan ürün galerisi; 2 saniye sonra kenardan gelen indirim sekmesi; bağlantı oklarının kayması.
- **Orijinale göre ayarlanan:** Çekmece 125 ms, arama 300 ms, indirim penceresi 350 ms, buton 200 ms, ürün görseli 300 ms.
  Koleksiyon kartındaki yakınlaşma orijinalde görülmediği için kaldırıldı.
- **Bulunan hata:** Hızlı kaydırmada atlanan öğeler gizli kalabiliyordu. Gözlem alanı yukarı doğru genişletildi; sonraki
  denemelerde gizlenen her öğe belirdi.
- **Erişilebilirlik:** Cihazda "hareketi azalt" açıksa hiçbir öğe gizlenmiyor ve duyuru değişmiyor. Duyuru, üzerine gelince duruyor.
- **Doğrulama:** 58 test, iki tip kontrolü ve derleme geçti. Derlenmiş site ayrı bir tarayıcıda 320, 375, 768 ve 1440 px'te denendi.
- **Eksik:** Orijinal ana sayfanın açılışındaki ilk 2,5 saniye ve sepete ekleme anı ölçülmedi.

## Aşama 17: Puanlama ve düzeltmeler (25.12.2026)
- **İstemler:** "bu projeyi gereksinimlere göre puanla", ardından "Taşı ve düzelt"
- **Puanlama:** Yapay zekâ teslim dosyasını ödev belgesiyle karşılaştırdı ve 95 üzerinden 85 verdi. Bu bir tahmindir; 5 puanlık
  sözlü savunma ölçülmedi. Commit geçmişi puanlamadan sonra okundu: depoda tek commit var, belge en az 50 istiyor.
- **Sayfalama:** Filtre eklenmiş bir bağlantıda sayfa numarası aralık dışında kalınca "10 products" yazıp boş liste çıkıyordu.
  API artık son sayfayı veriyor; bu durum var olan sayfalama testine eklendi.
- **Katman:** `AddressBook` organizması bir şablon kullanıyordu. Şablon, veri ve pencere sayfaya taşındı.
- **Arama ve geçiş:** Arama sayfasına açıklama ve paylaşım etiketleri, sayfa geçişlerine üstte ilerleyen yükleme çizgisi eklendi.
- **Metinler:** Orijinalin ana sayfası ve blog sayfası bir kez açılıp bizimkilerle yan yana okundu. Aynı ya da çok benzer kalan
  afiş, ana sayfa başlıkları, blog tanıtımı ve dört yazı başlığı yeniden yazıldı. Önceki "metinler yeniden yazıldı" kaydı eksikti.
- **Düzeltirken çıkan hata:** Yeni afiş başlığı tek satıra sığınca çizimin üstüne taştı. İlk çözüm (sabit 420 px) 768 px'te
  yetmedi; genişlik yazı boyutuna bağlandı.
- **Rapor:** A4'e basınca 3 sayfaydı, 2 sayfaya indirildi. Çıkan mimari ayrıntılar `docs/MIMARI.md` dosyasına taşındı.
- **Doğrulama:** 58 test, 9 Firebase testi, iki tip kontrolü, derleme ve `nuxt generate` geçti. Adres ekleme, düzenleme ve silme,
  sayfalama ve yükleme çizgisi derlenmiş sitede denendi; afiş 320, 360, 768, 1024 ve 1440 px'te görüldü.
- **Kalan:** Commit geçmişi ve tanıtım videosu. Gerçek Firebase projesi ve Lighthouse bu aşamada denenmedi.

## Aşama 18: İkinci değerlendirmeye göre iyileştirme (25.12.2026)
- **İstem:** "şu sayfalara göre daha da iyileştirelim mi" (başka bir yapay zekânın 90-92 puanlık değerlendirmesinin iki ekran
  görüntüsüyle birlikte)
- **Mobil afiş:** Çizim başlığın altında kalıyordu. Defterler ve kalem afişin üst yarısına alındı, mobil afiş uzatıldı.
- **Mobil hız:** Dosyalar sıkıştırılmış gönderiliyor, stiller HTML'in içinde geliyor, kapalı pencerelerin kodu ilk açılışta iniyor,
  Firebase'in kullanılmayan Google giriş betikleri indirilmiyor. İndirim penceresinin zamanlayıcısı bu yüzden `usePromoPrompt`
  composable'ına taşındı.
- **Ölçüm (Lighthouse, mobil, bu bilgisayar):** Ana sayfa 90'dan 99'a, koleksiyon 92'den 95'e, ürün 89'dan 95'e, blog 92'den 97'ye,
  içerik sayfası 87'den 98'e çıktı. Değerlendirmedeki 65 puan burada tekrarlanamadı; hangi sayfada ölçüldüğü bilinmiyor.
- **Erişilebilirlik:** Koleksiyon sayfasında başlık sırası atlıyordu (98). Gizli bir ara başlık eklendi, ölçülen beş sayfa da 100.
- **Testler:** Node'un test aracından Vitest'e geçildi, testlerin içeriği değişmedi.
- **Geçiş ve belgeler:** Sayfalar arasına kısa bir solma geçişi eklendi. Firebase emülatörünün Java 25 istediği README'ye yazıldı.
- **Nuxt 3 denemesi:** Belge Nuxt 3 istiyor, proje Nuxt 4 kullanıyor. Ayrı bir kopyada Nuxt 3.21 ile derleme, tip kontrolleri,
  58 test ve sayfa gezintisi geçti. Derlemeyi durduran göreli tip yolu `#shared` ile değiştirildi; bu düzeltme projeye de alındı.
  Sürüm değiştirilmedi, karar bekliyor.
- **Doğrulama:** 58 test, 9 Firebase testi, iki tip kontrolü, derleme ve `nuxt generate` geçti. Pencereler, giriş, yenilenince
  korunan oturum ve sayfa geçişleri tarayıcıda denendi; afiş 320, 360 ve 430 px'te görüldü.
- **Kalan:** Commit geçmişi (depoda tek commit var) ve tanıtım videosu. Gerçek Firebase projesi denenmedi.

## Aşama 19: Nuxt 3'e geçiş (25.12.2026)
- **İstem:** "Nuxt 3'e geçir"
- **Neden:** Ödev belgesi Nuxt 3'ü zorunlu tutuyor, proje Nuxt 4.7 ile yazılmıştı.
- **Değişen:** Nuxt 4.7.1'den 3.21.11'e, vue-router 5'ten 4.6'ya indi. `compatibilityVersion: 4` ayarı sayesinde `app/` klasör
  düzeni aynı kaldı. `tsconfig.json` Nuxt 3 biçimine çevrildi. Sayfa ve bileşen kodu değişmedi.
- **Düzeltirken çıkan sorun:** Mobil puan koleksiyonda 91'e, üründe 89'a düştü. Nuxt 3, HTML'e gömdüğü stillerin ortak dosyalarına
  ayrıca bağlantı yazıyordu ve sayfa bunları bekliyordu. `build:manifest` kancasıyla bağlantılar kaldırıldı, iki sayfa da 94 oldu.
- **Stil denetimi:** Kancadan önceki ve sonraki derleme, JavaScript kapalıyken 13 sayfada ve iki genişlikte öğe öğe karşılaştırıldı.
  Hesaplanan stiller aynı çıktı; tek fark, yükleme iskeletinin animasyonunun o anki konumuydu.
- **Statik üretim:** `nuxt generate` bir denemede geçti, sonrakinde hata verdi. `/search?page=2` gibi sorgulu adresler aynı anda aynı
  önbellek dosyasına yazıyordu ve Windows bunu ara sıra reddediyordu. Bu adresler zaten dosyaya yazılmadığı için atlandı. Üretim
  ardından üç kez hatasız bitti, çıkan sayfalar değişmedi (369 rota).
- **Doğrulama:** 58 test, 9 Firebase testi, iki tip kontrolü ve derleme projede geçti. `nuxt generate`, geliştirme kipi, giriş, yenilenince korunan oturum, üye sayfaları ve pencereler aynı kodun ayrı bir kopyasında denendi.
- **Ölçüm (Lighthouse, mobil):** Ana sayfa 98, koleksiyon 94, ürün 94, blog 98, içerik sayfası 98. Erişilebilirlik hepsinde 100.
- **Kalan:** Commit geçmişi ve tanıtım videosu. Gerçek Firebase projesi denenmedi.

## Aşama 20: Tanıtım videosu (25.12.2026)
- **İstem:** "videodu yapsana bana"
- **Üretilen:** 3 dakika 35 saniyelik, 1920x1080 MP4 (31 MB). Video ve betikleri depoda değil. Bölümler: orijinalle yan yana
  karşılaştırma, alışveriş akışı (filtre, arama, ürün, yorum, sepet, giriş, ödeme, sipariş), cihaz uyumu, mimari, render modları ve
  veri, yapay zekâ kullanımı, eksikler.
- **Yöntem:** Alışveriş akışını bir betik gerçek Chrome'da gezdirdi. Site, emülatör ve örnek veriyle çalışan ayrı bir kopyaydı.
  Metni yapay zekâ `docs/VIDEO_AKISI.md` dosyasına göre yazdı, Windows'un Türkçe sesi okudu. Kod sahneleri proje dosyalarından alındı.
- **Kural dışı adım:** Karşılaştırma için orijinal sitenin iki sayfasını yapay zekâ, kullanıcıya sormadan onun Chrome'unda açtı ve
  ekran görüntüsünü aldı. "Orijinal siteye otomatik istek atılmaz" kuralına göre önce sormalıydı. Görüntüler yalnızca videoda, depoda değil.
- **Düzeltilen:** İlk kayıtta imleç renk yerine "In stock only" kutusuna tıklamıştı, kayıt bulanıktı ve üç kod sahnesinde uzun
  satırlar kesiliyordu. Akış yeniden kaydedildi, sahneler düzeltildi.
- **Doğrulama:** Kayıt sırasında konsol temizdi. Video Chrome'da sonuna kadar oynadı, dosyadan çözülen 43 kareye bakıldı, ses kanalı
  ölçüldü. Anlatım kulakla dinlenmedi, okunuşlar denetlenmedi.
- **Kalan:** Commit geçmişi. Gerçek Firebase projesi denenmedi.

## Aşama 21: Sepet hatası ve uçtan uca deneme (26.12.2026)
- **İstem:** "bi tam çalıştır", ardından hatayı düzeltme onayı: "sen yapsana"
- **Bulunan:** Sayfa tam hazır olmadan sepete eklenen ürün ekranda görünüyor ama tarayıcıya yazılmıyordu, yenilenince kayboluyordu.
  Üyede ise buluttaki sepet bu ürünün üzerine yazıyordu.
- **Düzeltilen:** `app/services/cart-sync.ts` erken eklenen ürünü artık hemen yazıyor ve girişte koruyor. İki test eklendi;
  düzeltme geri alındığında ikisi de başarısız oluyor.
- **Doğrulama:** 60 test ve tip denetimi geçti. Emülatörde tarayıcıyla kayıt, adres, yorum, üç adımlı ödeme, sipariş, yenilenince
  korunan oturum, çıkış ve yeniden giriş denendi.
- **Gerçek Firebase:** Hesabı öğrenci kendisi açtı. Ardından ajan, öğrencinin Chrome'unda örnek adres ve yorum ekledi, deneme kartıyla
  sipariş verdi. Sayfalar yeniden yüklenince hepsi buluttan geldi.
- **Kalan:** Commit geçmişi.
