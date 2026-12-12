---
title: "AirReps Studio: AirPods Kopyaları İçin Ücretsiz Tarayıcı Uygulaması"
description: "PC ve Mac'te Chrome veya Edge üzerinden FlyCC, StarFun ve BullSuper yerine ücretsiz AirReps Studio kullanın: Ultra yazılım, iOS açılır pencere, 10 bant EQ ve ANC."
category: "Kopyalarınızı kullanma"
order: 1
---

# AirReps Studio: AirPods Kopyaları İçin Ücretsiz Tarayıcı Yardımcı Uygulaması

![AirReps Studio — AirReps kulaklıklarınız tamamen özgür](/images/airreps-studio/banner.png)

::: tip AirReps Studio'yu Başlatın — Ücretsiz, Açık Kaynak ve Kurulumsuz
APK yüklemekle veya farklı telefon uygulamaları arasında geçiş yapmakla uğraşmayın. **[AirReps Studio](https://studio.airpodsreplicas.com)**, masaüstü **Chrome veya Edge** üzerinden **TigerBuilder (Airoha)**, **Huilian** ve **HR** AirPods kopyalarına doğrudan bağlanır — tarayıcınızda %100 yerel çalışır ve **[GitHub](https://github.com/airpodsreplicas/airreps-studio)** üzerinde açık kaynaklıdır.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">AirReps Studio'yu Aç →</a></p>

> **Kısa Yanıt:** **AirReps Studio** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)), **Mac, Windows ve Linux** (Chrome veya Edge) için **FlyCC**, **StarFun** ve **BullSuper** uygulamalarının yerini kurulumsuz alan ücretsiz ve açık kaynaklı bir web uygulamasıdır. Tarayıcınızdan AirPods kopyası aygıt yazılımını güncelleyin (48 kHz AirPods Pro sesleri ve geri getirilen iOS açılır penceresiyle **`V310.1.865.10.ULTRA`** dâhil), **10 bantlı canlı parametrik EQ** ayarlayın, **Acoustic Sound Check Lab** ile sürücüleri test edin; ANC, uzamsal ses, işitme desteği, dokunma hareketleri ve seri numaralarını yönetin.

Yıllar boyunca AirPods kopyalarını ayarlamak için kapalı kaynaklı farklı mobil uygulamalar kullanmak gerekiyordu — TigerBuilder için FlyCC, Huilian için StarFun, HR için BullSuper — ve bazı aygıt yazılımı ya da iOS açılır pencere düzeltmeleri için Android telefon şarttı. **AirReps Studio**, üç yonga seti ailesini de Web Serial Bluetooth RFCOMM üzerinden doğrudan eşleştirilmiş kulaklıklarınızla konuşan tek bir hızlı masaüstü web stüdyosunda birleştirir. Hiçbir veri sunucuya yüklenmez; tüm protokol paketleri, SHA-256 doğrulamaları ve ses testleri yerel olarak tarayıcınızda çalışır.

<CommunityCta variant="apps" />

## Desteklenen yonga setleri ve yerini aldığı uygulamalar

AirReps Studio kulaklıklarınızın hangi protokolü kullandığını otomatik olarak algılar; PC ve Mac için gerçek bir **FlyCC alternatifi**, **StarFun web alternatifi** ve **HR BullSuper yerine geçen** tek araçtır:

| Yonga Seti Ailesi | Yerini Aldığı Mobil Uygulama | Örnek Modeller | Protokol | AirReps Studio Temel Özellikleri |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/tr/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | SPP üzerinden Airoha RACE + YFY | Çift kulaklık doğrulamalı FOTA yazma, **`ULTRA`** özel yazılım, iOS açılır pencere kurtarma, 10 bantlı canlı PEQ (4 DSP yuvası), ANC ve rüzgâr filtreleri, uzamsal jiroskop kalibrasyonu, hareketler, ad onarımı, NVKEY Advanced Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/tr/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | ANC ve uzamsal ses, işitme desteği ve özel şeffaf mod, yerleşik ve özel 10 bantlı EQ, cihaz bilgisi, deneysel `.up` OTA yazma *(Sorumluluk kullanıcıya aittir)* |
| **HR** (BullSuper Airoha sürümleri) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, eski HR modelleri | SPP `0x1101` üzerinden BullSuper AT | ANC modları, takma sensörleri, canlı pil takibi, Kutu / Sol / Sağ seri numarası yazma, doğrulanmış QC kartı |

Kulaklıklarınız TigerBuilder, Huilian veya HR protokollerinden hiçbirine yanıt vermiyorsa büyük olasılıkla yardımcı uygulama protokolü bulunmayan giriş seviyesi bir Jieli veya Bluetrum yongasına sahiptir.

![TigerBuilder, Huilian ve HR kulaklıklar için AirReps Studio masaüstü arayüzü](/images/airreps-studio/studio-hero.png)

## AirReps Studio'nun öne çıkan özellikleri

### 1. Özel aygıt yazılımı yükleme ve iOS açılır pencere kurtarma

AirReps Studio, bilinmeyen APK'lar yüklemeden veya terminal komutları çalıştırmadan **tarayıcınızda doğrudan AirPods kopyası aygıt yazılımı güncellemenizi** sağlar:

- **Çift kulaklık doğrulamalı TigerBuilder / Airoha FOTA:** Dahili her resmi ve topluluk sürümü, herhangi bir bellek sektörü silinmeden önce yerel olarak **SHA-256 sağlama toplamı** ve hedef yonga kimliği ile doğrulanır; sol ve sağ kulaklık senkronize kalır.
- **Dahili `V310.1.865.10.ULTRA` topluluk yazılımı:** **AirPods Pro 3 V7 TB** için AirReps Studio; net **48 kHz AirPods Pro sistem sesleri**, **boşta sıfır tıslama** ve **geri getirilen yerel iOS eşleştirme penceresi** sunan **Ultra** sürümünü içerir — standart FlyCC güncellemeleri sonrası yaşanan açılır pencere kaybını çözer.
- **Tek tıkla iOS açılır pencere anahtarı ve seri numarası:** Android telefon olmadan Pro 3 V7 TB'de animasyonlu iOS kartını geri açmak veya kapatmak mı istiyorsunuz? Studio içinden açılır pencere ayarını değiştirip seri numaranızı yazın (ayrıca İngilizce [Turn the iOS AirPods Popup On or Off](/articles/airpods-popup-toggle) rehberine bakabilirsiniz).
- **Deneysel Huilian `.up` OTA yükleme (Discretion Advised):** Huilian sahipleri bir StarFun `.up` dosyasını doğrudan Firmware sekmesine bırakabilir. AirReps Studio; `CONFIG` başlığını, `FIRM`/`OTAP` bölüm tablosunu, CRC-16/CCITT ve SHA-256 değerlerini yerel olarak doğrular, sıkı ön kontrolleri (iki kulaklık da kutu dışında ve bağlı, pil **≥ %40 ve şarjda değil**, `C013` OTA desteği onaylı) ve açık **Discretion Advised** onayını zorunlu kılar.

![Güvenlik ön kontrolleriyle AirReps Studio deneysel Huilian StarFun .up OTA yazılım yükleyicisi](/images/airreps-studio/huilian-ota.png)

::: warning Huilian OTA yüklemesi, TigerBuilder FOTA'ya göre daha risklidir
TigerBuilder'ın çift kulaklık eşzamanlamasının aksine StarFun, Huilian kulaklıkları **sırayla tek tek** yazar: ilk kulaklık bitip yeniden başladıktan sonra yeniden bağlanıp aynı `.up` dosyasını ikinci kulaklığa yüklemeniz gerekir (yazılımınız çift senkronizasyon desteklemiyorsa). Diğer telefonlardaki çoklu bağlantıyı mutlaka kapatın, iki kulaklığı da kutu dışında tutun ve işlem öncesi [Sahte AirPods Yazılımı Güvenle Nasıl Güncellenir](/tr/articles/how-to-update-fake-airpods-firmware) rehberini okuyun.
:::

### 2. 10 bantlı canlı parametrik EQ ve Acoustic Sound Check Lab

Bazı replika partileri kutudan çıktığında aşırı baslı veya üst orta frekanslarda biraz keskin olabilir. AirReps Studio, ayarlarınızı doğrudan kulaklıkların donanım DSP belleğine yazan **gerçek zamanlı 10 bantlı parametrik EQ** sunar; böylece ses profiliniz iPhone, iPad, Android ve Mac'te sizinle kalır:

- **Canlı eğri ve hazır profiller:** **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** veya **Warm & Smooth** ile başlayın ve müzik çalarken 10 bandı canlı ayarlayın.
- **4 donanım yuvası ve Huilian EQ desteği:** TigerBuilder kulaklıklarda birden fazla özel profili doğrudan cihaza kaydedin veya Huilian modellerde yerleşik ve özel 10 bantlı EQ eğrilerini yönetin.
- **Tek satırlık Discord paylaşım kodları:** EQ eğrinizi AirReps Discord'unda paylaşmak için tek bir `AIRREPS-EQ1:...` kodu olarak dışa aktarın veya başkasının kodunu yapıştırarak aynı 10 bandı anında yükleyin.

Ekolayzerin hemen altında, hem ses ayarı hem de donanım kalite kontrolü (QC) için bağımlılıksız **Acoustic Sound Check & Audition Lab** Web Audio stüdyosu yer alır:

- **Stereo ve Denge Testi (`L`, `L+R`, `R`, `L → C → R`):** Sert panlanmış stüdyo sesleri sol/sağ yönünü, merkez odağını ve iki sürücü arasındaki ses dengesini doğrular.
- **ANC ve Yalıtım Gürültü Üreteci:** ANC testi için **Cabin Rumble** (95 Hz kabin uğultulu alçak geçiren kahverengi gürültü), Şeffaf Mod için **Cafe & Street** (konuşma bandına odaklı sıcak pembe gürültü) ve kulak ucu yalıtımı/tıslama kontrolü için **White Noise** oynatın.
- **20 Hz–20 kHz Sürücü Taraması ve Hızlı Frekanslar:** Tüm duyulabilir aralığı tarayın veya sürücü cızırtısı/dengesizliğini yakalamak için sabit tonlara dokunun (**40 Hz** alt bas, **100 Hz** darbe, **1 kHz** vokal, **4 kHz** belirginlik, **10 kHz** parlaklık).
- **Canlı EQ Referans Döngüsü:** **Bass**, **Mids** ve **Air** bölümlerini döngüde dinleyin; donanım bağlıyken EQ iki kez uygulanmasın diye tarayıcı önizlemesi otomatik kapanır.

![AirReps Studio 10 bantlı parametrik EQ profilleri ve Acoustic Sound Check Audition Lab](/images/airreps-studio/sound-check-lab.png)

### 3. ANC, uzamsal ses, işitme desteği ve sap hareketleri

AirReps Studio, iOS ayarlarının kopyalarda gizlediği veya kalıcı olarak eşitlemediği düşük seviyeli yonga kontrollerini açar:

- **Gürültü Kontrolü ve Rüzgâr Filtresi:** Aktif Gürültü Engelleme, Şeffaf Mod, Uyarlanabilir ve Kapalı arasında geçiş yapın; rüzgâr gürültüsü hassasiyetini ve ANC mikrofon filtrelerini ayarlayın.
- **Huilian İşitme Desteği ve Özel Şeffaf Mod:** Desteklenen Huilian sürümlerinde konuşma odaklı şeffaflık güçlendirmesi ve özel işitme desteği ayarlarını açın.
- **Kafa Takipli Uzamsal Ses ve Jiroskop Kalibrasyonu:** Uzamsal kafa takibini yönetin ve kayma olduğunda dahili jiroskopu yeniden kalibre edin.
- **Sap Hareketleri ve Arama Kontrolleri:** Basma hızını, basılı tutma süresini, yanlışlıkla duraklatmayı önleyen takılıyken dokunma korumasını ve **baş sallayarak aramayı yanıtlama / reddetme** hareketlerini özelleştirin.

### 4. Kimlik onarımı, canlı pil, paylaşılabilir QC kartları ve Advanced Lab

Bağlanan her kulaklık seti eksiksiz donanım tanılama ve bakım araçlarına kavuşur:

- **Yonga seti ve yazılım doğrulama:** Kulaklıklarınızın içindeki gerçek yongayı ve yazılım sürümünü anında doğrulayın — paket elinize ulaştığında kontrol için idealdir.
- **Bluetooth adı onarımı ve seri numaraları:** Her iki kulaklıktaki tüm kayıtlarda uyuşmayan sol/sağ Bluetooth adlarını düzeltin; desteklenen modellerde Kutu, Sol ve Sağ seri numaralarını görüntüleyin veya güncelleyin.
- **Pasif canlı pil takibi:** Sesi kesmeden sol kulaklık, sağ kulaklık ve kutunun anlık pil yüzdelerini izleyin.
- **Paylaşılabilir QC Kartları:** Reddit veya Discord'da paylaşmak için yonga seti, yazılım ve durum özetli temiz bir doğrulama kartı dışa aktarın.
- **Advanced Lab:** İleri düzey kullanıcılar ve geliştiriciler için **NVKEY inceleyici**, **yazılım döküm aracı** ve **canlı paket konsolu** bulunur.

## Kulaklıklarınızı adım adım nasıl bağlarsınız

AirReps Studio, macOS, Windows veya Linux üzerinde **sıfır kurulum** gerektirir:

1. **Kulaklıklarınızı bilgisayarınızla eşleştirin** (macOS Sistem Ayarları, Windows Bluetooth Ayarları veya Linux Bluetooth yöneticisi).
2. **Her iki kulaklığı da şarj kutusundan çıkarın** ki sol ve sağ kulaklık birbirine bağlı ve aktif kalsın.
3. **Telefonunuzdaki mobil yardımcı uygulamaları kapatın** (`FlyCC`, `StarFun` veya `BullSuper`) — Bluetooth RFCOMM kontrol kanalı aynı anda yalnızca tek bir uygulamaya izin verir.
4. Masaüstü **Google Chrome** veya **Microsoft Edge** içinde **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** adresini açın (Web Serial Bluetooth RFCOMM destekli tarayıcılar).
5. **Connect earbuds** düğmesine tıklayın, tarayıcının Bluetooth penceresinden eşleştirilmiş AirPods kopyanızı seçin ve Studio'nun yonga setinizi tanıyıp canlı ayarları yüklemesi için birkaç saniye bekleyin.

::: tip Henüz yanınızda kulaklık yok mu? Çevrimdışı araçları ve simülatörleri deneyin
**10 bantlı ekolayzer**, **Acoustic Sound Check Lab** ve **yazılım kataloğu** donanım bağlı olmadan herhangi bir modern tarayıcıda çalışır. Ayrıca dahili simülatörlerle tüm arayüzü şimdi inceleyebilirsiniz: [TigerBuilder demosu](https://studio.airpodsreplicas.com/?demo=tb), [Huilian demosu](https://studio.airpodsreplicas.com/?demo=huilian) veya [HR demosu](https://studio.airpodsreplicas.com/?demo=hr).
:::

## İlgili rehberler

- Tüm mobil ve masaüstü araçlara [Faydalı Uygulamalar](/tr/useful-apps) sayfasından göz atın.
- Airoha modelleri için mobil uygulama mı arıyorsunuz? [FlyCC Uygulama Rehberi](/tr/articles/flycc-app-guide) yazımızı okuyun.
- Android veya iPhone'da Huilian mı kullanıyorsunuz? [StarFun Uygulama Rehberi](/tr/articles/starfun-app-guide) sayfamıza bakın.
- Cihazı kilitlemeden güncellemek için [Sahte AirPods Yazılımı Güvenle Nasıl Güncellenir](/tr/articles/how-to-update-fake-airpods-firmware) rehberini okuyun.
- Yalnızca iOS açılır penceresini veya seri numarasını mı değiştirmek istiyorsunuz? [Turn the iOS AirPods Popup On or Off](/articles/airpods-popup-toggle) sayfasına bakın (İngilizce).

## SSS

::: details AirReps Studio ücretsiz ve açık kaynaklı mı?
Evet. AirReps Studio, [GitHub](https://github.com/airpodsreplicas/airreps-studio) üzerinde AirReps topluluğu tarafından sürdürülen MIT lisanslı %100 ücretsiz, açık kaynaklı bir yazılımdır. Her şey yerel olarak tarayıcınızda çalışır — hesap gerekmez, izleme yoktur ve hiçbir yazılım dosyası sunucuya yüklenmez.
:::

::: details AirReps Studio Mac, Windows ve Linux'ta çalışır mı?
Evet. AirReps Studio, **macOS, Windows ve Linux** sistemlerinde masaüstü **Google Chrome** veya **Microsoft Edge** (Bluetooth RFCOMM üzerinden Web Serial destekli) içinde çalışır. Safari, Firefox ve mobil tarayıcılar henüz Bluetooth RFCOMM bağlantısını desteklemez; ancak EQ tasarımcısı, Sound Check Lab ve yazılım kataloğu gibi çevrimdışı araçlar her modern tarayıcıda çalışır.
:::

::: details AirReps Studio, FlyCC, StarFun ve BullSuper uygulamalarının yerini alır mı?
Masaüstünde evet — AirReps Studio; **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) ve **BullSuper** (HR) uygulamalarını APK yüklemeden tek arayüzde birleştirir. Kaydettiğiniz tüm ayarlar (EQ eğrileri, hareketler, ANC tercihleri, yazılım ve açılır pencere durumu) doğrudan kulaklıkların dahili belleğine yazılır ve iPhone, iPad, Android ile Mac'te korunur.
:::

::: details AirReps Studio, AirPods Pro 3 V7 TB'de iOS açılır penceresini geri getirebilir mi?
Evet. **AirPods Pro 3 V7 TB** (TigerBuilder) üzerinde AirReps Studio ile iOS eşleştirme penceresini yeniden açabilir, seri numaranızı geri yazabilir ve 48 kHz AirPods Pro sesleri, boşta sıfır tıslama ve geri getirilen iOS açılır penceresiyle **`V310.1.865.10.ULTRA`** topluluk yazılımını Android telefona ihtiyaç duymadan doğrudan Chrome veya Edge üzerinden yükleyebilirsiniz.
:::

::: details AirReps Studio'da Huilian yazılımı yüklemek güvenli mi?
Huilian `.up` OTA yazma işlemi **Deneysel (Sorumluluk Kullanıcıya Aittir)** olarak işaretlenmiştir; çünkü StarFun'ın Huilian protokolü kulaklıkları sırayla tek tek yazar ve çift kulaklıklı TigerBuilder FOTA'ya kıyasla daha yüksek risk taşır. AirReps Studio; `CONFIG`, bölüm tabloları, CRC-16 ve SHA-256 doğrulamalarını yerel yaparak ve yükleme düğmesini açmadan önce iki kulaklığın da kutu dışında ve en az %40 pilde olduğunu kontrol ederek riski azaltır — yine de yalnızca tam modeliniz için doğrulanmış `.up` dosyalarını kullanın ve çoklu bağlantıyı kapatın.
:::

::: details AirReps Studio neden AirPods kopyalarımı algılamıyor?
Öncelikle masaüstü **Chrome veya Edge** kullandığınızdan, kulaklıkların bilgisayarınızın Bluetooth ayarlarında **zaten eşleştirilmiş** ve **iki kulaklığın da kutu dışında** olduğundan ve telefonunuzda **FlyCC, StarFun veya BullSuper uygulamalarının kapalı** olduğundan emin olun (Bluetooth kontrol kanalını aynı anda yalnızca bir uygulama kullanabilir). Studio yine de bağlanamıyorsa kulaklıklarınız TigerBuilder, Huilian veya HR yerine giriş seviyesi bir Jieli veya Bluetrum yongası kullanıyor olabilir.
:::
