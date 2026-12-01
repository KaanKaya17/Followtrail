# Sürüm ve Destek

[Kılavuz ana sayfası](Home.md) · [Değişiklik kaydı](../../CHANGELOG.md)

**Son içerik denetimi: 1 Aralık 2026.** Bu sayfa, uygulanmış özelliklerle canlı ortamda doğrulanmış kapsamı ayırır.

## Windows 0.2.100

1 Aralık’ta Windows 0.2.100 yayımlandı. Ayarlar’daki yeni **Kendi hesabımı otomatik kontrol et** anahtarıyla bağlı hesap otomatik profil kontrolünden ve otomatik liste karşılaştırmasından çıkarılabilir; bu durumda yalnız **İzlemeye al** seçili kişiler kontrol edilir. Kendi hesabın Özet’ten elle yenilenebilir. Kaybolan takipçi incelemesi kendi hesabının kontrolüne bağlıdır ve anahtar kapalıyken kendiliğinden başlamaz. Anahtar varsayılan olarak açıktır.

- Windows 0.2.100: 46 paketli çevrimdışı kontrol, 395 Python ve 86 arayüz testi geçti. EXE Authenticode imzası taşımıyor.
- Android 0.1.103 bu değişiklikleri içermez.
- [Windows 0.2.100 herkese açık ZIP](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.100)

## Windows 0.2.99

1 Aralık’ta Windows 0.2.99 yayımlandı. Özet ekranındaki **İstek kotası** bölümü artık her çubuğun altında kotanın ne zaman yenileneceğini gösterir: yeni istek gönderilmezse sayacın sıfırlanacağı zaman (**Sıfırlanır**) ya da sınır doluysa en eski isteğin düşüp yeniden yer açılacağı zaman (**Dolu · yer açılır**). Sayaçlar kayan penceredir; her istek 1 saat ve 24 saat sonra kendiliğinden düşer. İstek bütçesinin sınırları değişmedi.

- Windows 0.2.99: 46 paketli çevrimdışı kontrol, 393 Python ve 85 arayüz testi geçti; yayımlanan ZIP GitHub Actions’ta temiz çalıştırıcıda üretilip yeniden sınandı. EXE Authenticode imzası taşımıyor.
- Android 0.1.103 bu değişiklikleri içermez.
- [Windows 0.2.99 herkese açık ZIP](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.99)

## Windows 0.2.98

30 Kasım’da Windows 0.2.98 yayımlandı. Pencere tepsiye kapatılıp yeniden açıldığında görev çubuğundaki okunmamış rozeti artık kaybolmuyor (0.2.97’de kayboluyordu). Liste bildirimleri hangi listenin değiştiğini yazar (**Takipçi listesi** / **Takip edilen listesi**); yeni görülen ve son kayıtta olmayan hesaplar kayıtlı fotoğraf veya baş harflerle profil olarak görünür, tıklayınca profil paneli açılır. Bildirimden açılan profil paneli Instagram’a kendiliğinden istek göndermez; güncel bilgi için **Profili kontrol et** kullanılır.

- Windows 0.2.98: 46 paketli çevrimdışı kontrol, 392 Python ve 85 arayüz testi geçti; yayımlanan ZIP GitHub Actions’ta temiz çalıştırıcıda üretilip yeniden sınandı. EXE Authenticode imzası taşımıyor.
- Android 0.1.103 bu değişiklikleri içermez.

## Windows 0.2.97

29 Kasım’da Windows 0.2.97 yayımlandı. Tepsi simgesine sağ tıklayınca **Bildirimler (3)** uygulamayı doğrudan bildirimler sayfasında açar, **Tümünü okundu olarak işaretle** seçili hesabın bildirimlerini pencereyi açmadan okundu yapar; menü seçili hesabın son ve sonraki kontrol zamanını da gösterir. Pencere açıkken veya küçültülmüşken görev çubuğundaki Followtrail düğmesi de tepsideki rozetle aynı okunmamış sayısını gösterir.

- Windows 0.2.97: 46 paketli çevrimdışı kontrol, 392 Python ve 83 arayüz testi geçti; yayımlanan ZIP GitHub Actions’ta temiz çalıştırıcıda üretilip yeniden sınandı. EXE Authenticode imzası taşımıyor.
- Android 0.1.103 bu değişiklikleri içermez.

## Windows 0.2.96

28 Kasım’da Windows 0.2.96 yayımlandı. **Instagram Veri Arşivi → İçgörüler** açık ZIP’ten, hesap bağlamadan ve Instagram’a istek göndermeden beş görünüm hesaplar: etkileşim, etkinlik saatleri, hesap güvenliği, reklamlar ve yıl özeti. Arşiv kapsamı, Instagram’ın liste dosyalarının adını veya yerini değiştirdiğini dosya adlarıyla bildirir; bozuk tek bir ZIP dosyası artık bütün ekranı boşaltmaz. Tepsi simgesindeki rozet seçili hesabın okunmamış bildirim sayısını gösterir.

- Windows 0.2.96: 46 paketli çevrimdışı kontrol, 392 Python ve 79 arayüz testi geçti; yayımlanan ZIP GitHub Actions’ta temiz çalıştırıcıda üretilip yeniden sınandı. EXE Authenticode imzası taşımıyor.
- Android 0.1.103 bu değişiklikleri içermez.

## Windows 0.2.95 — Followtrail

19 Kasım’da proje **Followtrail** adını aldı ve Windows 0.2.95 yayımlandı. Pencere, EXE (`Followtrail.exe`), Başlat menüsü kısayolu ve bildirimler yeni adı kullanır. Veri klasörleri (`%LOCALAPPDATA%\InstagramTracker-Desktop`), şifreli kasalar, bildirim kimliği ve yedek biçimi değişmedi; eski sürümden güncellerken kayıtlar olduğu gibi açılır. **Özet → Kontrol durumu** kartı bu hesabın son 1 saatte ve son 24 saatte kullandığı istek sayısını uygulamanın kendi sınırıyla gösterir.

- Windows 0.2.95: paketli çevrimdışı kontroller, okuma uyarısı ve kota kontrolleri, 370 Python ve 77 arayüz testi geçti. EXE Authenticode imzası taşımıyor.
- Android 0.1.103 bu değişiklikleri içermez; Android uygulamasının adı henüz değişmedi.

## Windows 0.2.94

19 Kasım’da Windows 0.2.94 herkese açık ZIP önizlemesi yayımlandı. Profil veya takip listesi okuması Instagram’ın değişmiş olabilecek yanıtı yüzünden durduğunda bir kez Windows bildirimi gelir; ana ekran eski kayıtların korunduğunu söyler. **Geliştiriciye bildir**, hesap verisi içermeyen bir uyumluluk raporu gösterir ve kullanıcı isterse GitHub’da yeni konu taslağı açar. [Ayrıntılar](Sorun-Giderme.md#otomatik-okuma-duraklatıldı)

- Windows 0.2.94: 46 paketli çevrimdışı kontrol, 7 okuma uyarısı paket kontrolü, 368 Python ve 77 arayüz testi geçti. EXE Authenticode imzası taşımıyor.
- Uyarı sentetik tanı kaydıyla sınandı; Instagram’ın gerçek bir yol değişikliği henüz gözlenmedi. Windows bildiriminin ekranda görünmesi otomatik testte doğrulanmadı.

## Windows 0.2.93

18 Kasım’da Windows 0.2.93 herkese açık ZIP önizlemesi yayımlandı. Güncel Instagram dışa aktarımlarındaki ek takip listeleri (yakın arkadaşlar, engellediğin hesaplar, bekleyen ve gelen istekler, son takipten çıktıkların, kaldırılan öneriler) artık okunur; 0.2.92 bu dosyaların biçimini tanımadığı için bunlar 0 görünüyordu. Okunamayan ek listede **Kısmi** uyarısı görünür.

- Windows 0.2.93: 46 paketli çevrimdışı kontrol, 9 ZIP inceleme paket kontrolü, 336 Python ve 72 arayüz testi geçti. EXE Authenticode imzası taşımıyor.
- Aynı hesabın iki gerçek tam dışa aktarımı (782 ve 789 MB) paketli uygulamada açıldı; sayılar ZIP’teki satırlarla eşleşti. Dış ağ isteği yapılmadı.

## Windows 0.2.92

18 Kasım’da Windows 0.2.92 herkese açık ZIP önizlemesi yayımlandı. Hesap bağlamadan ZIP incelemede bozuk satır veya dosya parçası yalnız kendi listesini **Kısmi** yapar; 512 MB üstü tam dışa aktarımlar da okunur. Ek takip ilişkileri (son takipten çıktıkların, bekleyen istekler, yakın arkadaşlar, engellenenler …) ve iki ZIP karşılaştırmasında takip tarihleri, muhtemel ad değişikliği, arama, CSV ve sürükle-bırak eklendi. [ZIP inceleme](../ZIP-ARCHIVE-TEST.md).

- Windows 0.2.92: 46 paketli çevrimdışı kontrol, 9 ZIP inceleme paket kontrolü, 335 Python ve 72 arayüz testi geçti. EXE Authenticode imzası taşımıyor.
- Testler sentetik ZIP’lerle yapıldı. Gerçek ZIP denemesinde ek listelerin okunmadığı görüldü; 0.2.93’te düzeltildi.

## Windows 0.2.91

18 Kasım’da Windows 0.2.91 herkese açık ZIP önizlemesi yayımlandı. **Takip Listeleri → İlişki filtresi** içinde **Geri gelenler** ve **Ayrılanlar** görünümleri, kişi panelinde **Takip geçmişi** bölümü eklendi. Kişinin listede ilk/son görüldüğü, çıktığı ve geri döndüğü iki tam tarama arası yerel şifreli defterde saklanır; yeni Instagram isteği yoktur. [Takip geçmişi](../FOLLOW-HISTORY-TEST.md).

- Windows 0.2.91: 46 paketli çevrimdışı kontrol, 7 takip geçmişi paket kontrolü, 325 Python ve 72 arayüz testi geçti. EXE Authenticode imzası taşımıyor.
- Gerçek hesapla canlı liste taraması bu sürümde yapılmadı. Android 0.1.103’te bu görünüm yoktur.

## Windows 0.2.90 ve Android 0.1.103

18 Kasım’da Windows 0.2.90 herkese açık ZIP ve Android 0.1.103 (sürüm kodu 104) imzalı APK önizlemesi yayımlandı. İki platformda hikâye fotoğraf ve videoları Instagram API sırasından ayrı, kendi medya şeridinde indirilir: dosyalar arasında 1–3 saniye, cihaz başına 400/saat ve 4.000/gün sınır. Hikâye kontrolü API bütçesinden yalnız 1 hak harcar. API aralığı, bütçeler ve 429 kuralları değişmedi. [Ölçüm ve doğrulama](../MEDIA-LANE-TEST.md).

- Windows 0.2.90: 46 paketli çevrimdışı kontrol, 310 Python ve 71 arayüz testi geçti. EXE Authenticode imzası taşımıyor.
- Android 0.1.103: 196 birim testi ve release lint (0 hata) geçti. Android 16 emülatöründe 302 cihaz testinden 301’i geçti; tam paket içinde zamanlamaya bağlı kalan bir profil paneli testi tek başına üç kez geçti. İmza sertifikası 0.1.92 ile aynı.
- Gerçek hesapla canlı hikâye kontrolü bu sürümde yapılmadı.

## Android 0.1.102

18 Kasım’da Android 0.1.102 (sürüm kodu 103) yayımlandı. Android 7 ve öncesinde yaklaşık 100 KB’den büyük şifreli kayıtlar artık doğru yazılıp okunur; önceden bu kayıtlar açılamıyor ya da hatalı okunabiliyordu. Önceki sürümün Android 7’de yazdığı yaklaşık 512 KB üstü kayıtlar kurtarılamaz. Cihaz testleri Android 7 ve Android 16 emülatörlerinde geçti. İmza sertifikası 0.1.92 ile aynı.

## Android 0.1.101

18 Kasım’da Android 0.1.101 (sürüm kodu 102) yayımlandı. Liste hazırlığı yarıda kalan takipçi listesini bitirmeden takip edilenlere geçmez; uygulama açıkken yarıda kalan sonraki tarama kaldığı sayfadan devam eder. 195 birim testi, release lint (0 hata) ve Android 16 emülatöründe 298 cihaz testi geçti. İmza sertifikası 0.1.92 ile aynı.

## Windows 0.2.89 ve Android 0.1.100 yayını

18 Kasım’da Windows 0.2.89 herkese açık ZIP ve Android 0.1.100 imzalı APK önizlemesi `main` dalındaki kaynaktan yeniden derlenerek yayımlandı. [İndirmeler](#kurulum-dosyasını-nereden-alabilirim).

- Windows 0.2.89: 46 paketli çevrimdışı kontrol, 305 Python ve 71 arayüz testi geçti. EXE Authenticode imzası taşımıyor.
- Android 0.1.100: 195 birim testi, release lint (0 hata), manifest ve imza kontrolü geçti. İmza sertifikası 0.1.92 ile aynı.

## Windows 0.2.89 yerel giriş testi

15 Kasım’da 0.2.89 yerel test paketinde parolalı giriş ve profil doğrulaması tamamlandı. Sonraki denemede ikinci hesap kaydedildi ve ilk liste isteği HTTP 200 döndürdü. İki hesap da bağlı kaldı.

Eski parola anahtarı adresi parolasız kontrolde HTTP 404 döndürdü. instagrapi 3.2.3’ün kullandığı yeni adres, aynı bilgisayarda HTTP 200 ile geçerli bir anahtar verdi. Bu değişiklik Windows paketine aittir. [Kütüphane düzeltmesi](https://github.com/subzeroid/instagrapi/pull/2923)

## Windows 0.2.84 önizlemesi ve Android 0.1.100 adayı

Windows 0.2.84 herkese açık önizleme olarak yayımlandı. Android 0.1.100 (sürüm kodu 101) o tarihte test adayıydı.

- Windows 0.2.84 yeniden paketlendi. 45 çevrimdışı paket kontrolü geçti. Windows EXE’si Authenticode imzası taşımıyor.
- Android 0.1.100 için 195 birim testi, release derlemesi, manifest ve imza kontrolü geçti. Lint 0 hata ve 71 uyarı bildirdi. APK’nın imza sertifikası GitHub’daki 0.1.92 APK’sıyla eşleşiyor. Fiziksel telefonda Instagram oturumu oluştu, ardından profil okuması HTTP 429 aldı. İlk listelere kadar yeni bağlantı henüz doğrulanmadı.

Taşınabilir geçmiş, aynı parolalı dosyayı Windows ve Android’de açar. Windows’ta kaydedilebilen 2.000 karakterlik notlar Türkçe karakterler ve emojiyle birlikte taşınabilir. [Yedekleme ve cihaz değiştirme](Gizlilik-ve-Veriler.md).

Geri takip etmeyenler için istisnalar, ZIP kapsamı, iki ZIP önizlemesi ve içerik takvimi her iki yerel pakette vardır. [Ortak özellikler ve platform farkları](../PLATFORM-PARITY.md).

## Windows 0.2.75 ve Android 0.1.96 yerel paketleri

Özet’te **Instagram ZIP’ini aç** ile dosya seçildiğinde arşiv özeti ve veri kategorileri açılır. **İki ZIP karşılaştır**, iki dosyada bulunan takip listelerini kullanıcı adına göre karşılaştırır. [İlk kullanım](Ilk-Kullanim.md).

## Windows 0.2.73 ve Android 0.1.94 adayı

- Windows: Özet kartları, aylık beğeni grafiği, arşivde arama ve iki ZIP’in takip listelerini karşılaştırma. 40 paketli kontrol geçti. Tam boyutlu bir Instagram JSON ZIP’i yerelde okundu. [Arşiv rehberi](Takip-Listeleri.md#instagram-zip-arşivi).
- Android: 0.1.94 (sürüm kodu 95) tam ZIP için kategori, dosya arama, JSON gezinme ve desteklenen yerel medya önizlemesi sunar. Birim testleri, release derlemesi ve imza denetlendi. Önceki GitHub cihaz testlerinde hatalar var; 0.1.94 için yeni cihaz doğrulaması tamamlanmadığından yayımlanan APK 0.1.92 olarak kalıyor.

## Windows 0.2.65 ve Android 0.1.92

HTML biçimindeki Instagram ZIP arşivleri de açılabilir.

## Windows 0.2.64 ve Android 0.1.91

JSON biçimindeki Instagram ZIP dosyasından takipçi ve takip edilen listeleri cihazda açılabilir. [ZIP kullanımı](Takip-Listeleri.md#instagram-zip-arşivi).

## Windows 0.2.63 ve Android 0.1.90

Profil ayrıntılarında **Bu hesap hakkında** bölümü açılır. Instagram’da görünen katılım ayı/yılı, hesap ülkesi ve kullanıcı adı değişiklik sayısı elle yerel kayda eklenebilir.

## Windows 0.2.62 ve Android 0.1.89

Profil zaman tünelinde iki kayıt seçilerek yerel fotoğraf, profil bilgileri ve sayaçlar yan yana görülebilir. Biyografide çıkarılan ve eklenen metinler ayrı sütunlarda işaretlenir.

## Windows 0.2.61 ve Android 0.1.88

Ortak hesaplarda kayıtlı fotoğraflar ve eldeki takipçi/takip edilen sayıları görünür. Sayısı bilinmeyen hesaplarda sayaç satırı gizlenir.

## Windows 0.2.60

İstek bilgileri profil ve iki liste yönünün okuma tanısını gösterir. Aynı uyumluluk hatası üç kez görülürse ilgili otomatik okuma durur. Başarılı bir elle kontrol duraklatmayı kaldırır.

## Windows 0.2.59

İki profilin kayıtlı takipçi veya takip edilen listelerindeki ortak hesaplar görülebilir. Her iki kaynağın tarihi ve kapsamı gösterilir. Karşılaştırma çevrimdışı çalışır.

## Windows 0.2.58

Gizli profillerde liste erişimi açıklaması eklendi. Mesaj bağlı hesabın son tam takip edilen kaydına dayanır. Liste sayısı son profil sayacıyla uyuşmuyorsa takip durumu belirsiz kalır.

## Windows 0.2.57 doğrulaması

Profil ilk kez kaydedilince iki liste için hazırlık kaydı açılır. Profil ve liste otomasyonu açıkken izleme tercihi kapalı olsa da ilk listeler hazırlanabilir. 112 seçili Python testi, 36 paketli Windows kontrolü, kaynak ve dört dil denetimi geçti. Canlı Instagram testi yapılmadı.

## 0.2.56 / 0.1.86 doğrulaması

Windows 0.2.56 / Android 0.1.86 için 160 seçili Python, 183 JVM, 6 profil paneli JavaScript testi ve 36 paketli Windows kontrolü geçti. Android lint 0 hata / 56 uyarı verdi; imza ve manifest denetlendi. Yeni Android cihaz testi çalıştırılmadı. Bunlar bütün testlerin bu sürümde yeniden çalıştırıldığı veya canlı Android girişinin çözüldüğü anlamına gelmez. [Ayrıntılar ve APK özeti](../RESPONSE-SHARING-TEST.md).

## Windows

**GitHub’da belgelenen önizleme: 0.2.73 · kaynak etiketi: `desktop-v0.2.73`**

- Taşınabilir Windows x64 dağıtımıdır.
- Dağıtım klasörü: `InstagramTracker-Desktop-0.2.73`; içindeki `Followtrail.exe` çalıştırılır.
- Hesap/profil okuma ve kendi hesabının iki liste yönünde gerçek yanıtlar görülmüştür. Bu canlı örnekler bütün hesapları veya her büyüklükteki listeyi kapsamaz.
- Son Threads düzeltmesinde, bildirilen profilin gerçek Instagram rozeti okunup bağlantı kayda alınmıştır. Ayrı Threads sorgusu yapılmamıştır.
- Windows doğrulama ve kaynak ölçümü kapsamı [0.2.47 optimizasyon notunda](../DESKTOP-RESOURCE-OPTIMIZATION.md) bulunur. 0.2.48 saklama/silme güncellemesi ve sınırları [veri yaşam döngüsünde](../DATA-LIFECYCLE.md) bulunur.

0.2.49, Windows kısayolunda ve görev çubuğunda Followtrail ICO simgesini açıkça kullanır; uygulamaya ait eski kısayolları yedekleyerek kaldırır.

## Android

**GitHub’da belgelenen APK: 0.1.103 · sürüm kodu: 104 · kaynak etiketi: `android-v0.1.103`**

- Dosya: `InstagramTracker-0.1.103.apk`; Android 7.0 / API 24 ve üzeri hedeflenir. Önceki yayınlar: `android-v0.1.102`, `android-v0.1.101`, `android-v0.1.100`, `android-v0.1.92`.
- Android 0.1.87 yeni kayıtlar için ilk liste hazırlığını, gizli hesap açıklamasını, ortak hesap karşılaştırmasını ve okuma tanısını içerir. [Kullanım ve doğrulama kapsamı](../PLATFORM-PARITY.md).
- 11 Kasım 0.1.86 cihaz testinde mevcut oturumla profil ve iki liste yenilendi. Kullanıcı liste farkı bildirimi aldığını doğruladı. Bekleyen web oturumuyla ayrı profil isteği HTTP 429 aldı.
- Kod sonrası girişten profil kontrolüne geçildiği ve profil 429 aldığında oturumun şifreli devam ekranında korunduğu gerçek telefonda görülmüştür.
- **Telefon içinden uçtan uca başarılı hesap bağlantısı ve liste okuması henüz tamamlanmış sayılmıyor.** Araştırılan açık konu girişten sonraki profil okumasıdır.
- E-posta/kod akışı üzerinde çalışılmıştır; her CAPTCHA, TOTP ve başka cihazdan onay yönteminin desteklendiği varsayılmamalıdır. Cihaz onayı sonucunu periyodik sorgulayan yöntem hâlâ sınırlıdır.
- Yeni günlük geçmiş ekranı ve Keystore dosyaları için altı cihaz testi derlendi; cihazda çalıştırılmadı.
- 0.1.76: profil/özet/liste sahibi ve yerel Bildirimler/Zaman Çizelgesi görünümü güncellendi. 142 JVM testi, release derlemesi, lint ve imzalı paket kontrolü geçti; emülatör ekran testi tamamlanmadı. [Doğrulama ve kalan kapsam](../ANDROID-UI-ALIGNMENT.md).

0.1.81: Android web okuyucusunun uygulama kimliği, resmî masaüstü giriş yapılandırmasıyla eşleştirildi. [Gözlem, değişiklik ve canlı test sınırı](../ANDROID-WEB-APP-ID.md).

0.1.79 / Windows 0.2.53: arka planda hesap kontrolü sırasında arama/listenin fotoğrafları korunur; sınırlanan Android listesi açık bir yeniden deneme bekler. [Hata düzeltmeleri ve kapsam](../BUG-CHECK-2026-11-04.md).

0.1.78 / Windows 0.2.50: profil aramasında pencereyi yeniden açınca aynı hesabın kısa süreli sonuçları kullanılır. [Ortak davranış ve test kapsamı](../SEARCH-CACHE-PARITY.md).

## Web

Örnek verilerle arayüz önizlemesidir. Gerçek hesaba bağlanma, sürekli arka plan kontrolü ve cihazlar arasında veri eşitleme hizmeti değildir.

## Günlük istatistikler

Windows ve Android için ayrı şifreli günlük arşiv eklendi. Varsayılan günlük özetleri kullanıcı silene kadar korur; yeni Veri saklama bölümünde süre seçilebilir. [Kullanım ve sınırlar](Gunluk-Istatistikler.md).

## Dil ve görünüm

Türkçe, English, Español ve Português (Brasil) paketleri bulunur. Sistem, açık, koyu ve OLED görünüm seçenekleri vardır. Paketlerdeki çeviriler kullanıcı adı, biyografi ve özel not gibi kullanıcı içeriklerini çevirmez.

## Kurulum dosyasını nereden alabilirim?

- [Windows 0.2.98 herkese açık ZIP](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.98)
- [Windows 0.2.97 herkese açık ZIP](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.97)
- [Windows 0.2.96 herkese açık ZIP](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.96)
- [Windows 0.2.95 herkese açık ZIP](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.95)
- [Windows 0.2.94 önceki ZIP’i](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.94)
- [Windows 0.2.93 önceki ZIP’i](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.93)
- [Android 0.1.103 imzalı APK](https://github.com/KaanKaya17/Followtrail/releases/tag/android-v0.1.103)
- [Windows 0.2.89 önceki ZIP’i](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.89)
- [Android 0.1.102 önceki APK’sı](https://github.com/KaanKaya17/Followtrail/releases/tag/android-v0.1.102)
- [Android 0.1.101 önceki APK’sı](https://github.com/KaanKaya17/Followtrail/releases/tag/android-v0.1.101)
- [Android 0.1.100 önceki APK’sı](https://github.com/KaanKaya17/Followtrail/releases/tag/android-v0.1.100)
- [Windows 0.2.84 önceki önizlemesi](https://github.com/KaanKaya17/Followtrail/releases/tag/windows-v0.2.84)
- [Android 0.1.92 önceki APK’sı](https://github.com/KaanKaya17/Followtrail/releases/tag/android-v0.1.92)

[Tüm önizlemeler](https://github.com/KaanKaya17/Followtrail/releases) ana deponun Releases bölümünde listelenir. Her sürümde SHA-256 dosyası yer alır.

<a name="destek-icin-hangi-bilgiler-gerekir"></a>

## Destek için hangi bilgiler gerekir?

Sorunu yeniden oluşturacak kısa adımlarla şu bilgileri iletin:

```text
Platform ve sürüm:
Beklenen sonuç:
Görülen sonuç:
Son deneme zamanı:
İstek bilgileri / varsa P adımı ve HTTP durumu:
Görünen yerel bekleme zamanı:
Sorunun başladığı işlem:
```

Parola, doğrulama/kurtarma kodu, çerez, oturum yedeği, anahtar veya gerçek ham API yanıtı eklemeyin. Kullanıcı adı, not, biyografi ve görselleri paylaşmadan önce gözden geçirin; mümkünse sentetik bir örnek kullanın.

Normal hata bildirimi için proje sahibinin belirttiği destek kanalını kullanın. Güvenlik konusu için [özel bildirim politikasını](../../SECURITY.md) izleyin. Bu kılavuz, varlığı doğrulanmamış bir e-posta adresi veya destek hizmeti tanımlamaz.

## Sonraya bırakılan geliştirmeler

Yerel indirme klasörünü otomatik izleme, işlevsel web hizmeti, geniş Threads/Facebook entegrasyonu ve AI içerik analizi sonraya bırakıldı. [Geliştirme notları](../DEVELOPMENT-BACKLOG.md) güncel kapsamı korur; listedeki bir fikir yayın tarihi taahhüdü değildir.

## Son verimlilik güncellemeleri

0.2.54 / 0.1.84 ile otomatik profil işleri yerel bütçenin %80 eşiğinde ertelenir. 0.2.55 / 0.1.85 günlük sınırları hesap için 3.000, cihaz için 6.000 yaptı; saatlik sınırlar 120 / 240 olarak kaldı. 0.2.56 / 0.1.86 doğrulanmış profil bilgisini ve eşzamanlı görsel işlerini yeniden kullanır. [Ortak politika](../REQUEST-POLICY.md) · [Yanıt paylaşımı](../RESPONSE-SHARING-TEST.md).

## GitHub ve dağıtım durumu

Kılavuz bu deponun `docs/wiki/` dizinindedir. Windows ve Android önizlemeleri kendi sürüm etiketlerine bağlı GitHub Releases sayfalarında dağıtılır.

## Son eşitleme

[Android / Windows eşitlemesi ve test sınırları](../PLATFORM-PARITY.md): ortak istek politikası ve Android hikâye arşivi eklendi. Android cihaz/ekran ve yeni canlı giriş kontrolü ertelendi; eksiksiz platform eşitliği veya çözülmüş giriş iddiası yoktur.

Android 0.1.82 CAPTCHA içerik sorgusu ve tanı kopyalama düzeltmesi: [kanıt/test kapsamı](../ANDROID-CAPTCHA-CONTENT.md). Girişten profil okumaya canlı doğrulama henüz tamamlanmadı.

Android 0.1.83, CAPTCHA’nın gerçek içerik şemasını ve gözlenen sonuç gönderme adımlarını ekler; [canlı kanıt ve bekleyen doğrulama](../ANDROID-CAPTCHA-CONTENT.md).

0.1.83 fiziksel testinde CAPTCHA sonrasında şifreli bekleyen Instagram oturumu oluştu; sonraki profil okuması HTTP 429 aldı. Followtrail profil/liste bağlantısı henüz tamamlanmadı. [Son canlı sonuç](../ANDROID-CAPTCHA-CONTENT.md).
