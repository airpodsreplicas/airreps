---
title: 'AirReps Studio: AirPods Replikaları için Ücretsiz Tarayıcı Uygulaması'
description: 'PC, Mac, Android ve iPhone''da ücretsiz FlyCC, StarFun ve BullSuper alternatifi olarak AirReps Studio v1.5.0''ı Chrome veya Edge''de (iPhone''da Bluefy) kullanın — Pro 3 V7 TB ve Pro 2 V5.3 TB''de gerçek Apple iCloud Connect, 10 bantlı EQ ve ANC için ULTRA v1.5.0''ı (bilgisayardan veya Android''den) yükleyin.'
category: Replikalarınızı kullanma
order: 1
---
# AirReps Studio: AirPods kopyaları için ücretsiz tarayıcı yardımcı uygulaması

![AirReps Studio — AirReps’inizin tüm özellikleri açık](/images/airreps-studio/banner.png)

::: tip AirReps Studio v1.5.0 yayında — TigerBuilder için gerçek Apple iCloud Connect, ücretsiz ve kurulum gerektirmez
APK’leri sideload etmekten veya ayrı telefon uygulamaları arasında geçiş yapmaktan kurtulun. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`), Windows ve Mac’te **Chrome veya Edge** üzerinden doğrudan **TigerBuilder (Airoha)**, **Huilian** ve **HR** AirPods kopyalarına bağlanır. Telefonlarda, TigerBuilder için Android’de **Chrome**, iPhone ve iPad’de ise ücretsiz **Bluefy** tarayıcısında çalışır (telefonlarda Huilian test edilmemiştir; HR kulaklıklar için bilgisayar gerekir) — **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) ve **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) modellerine **gerçek Apple iCloud Connect’i (`MagicPairing CID 0x0030`)** getirir. Her şey, **[GitHub](https://github.com/airpodsreplicas/airreps-studio)** üzerindeki açık kaynak koduyla, tamamen tarayıcınızda ve yerel olarak çalışır.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">AirReps Studio’yu aç →</a></p>

> **Kısa yanıt:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)), **Windows, Mac, Linux, Android ve iPhone/iPad** için (Chrome veya Edge; iPhone’da Bluefy) ücretsiz, açık kaynaklı bir web yardımcı uygulamasıdır. Kurulum gerektirmeden, bilgisayarda **FlyCC** (TigerBuilder), **StarFun** (Huilian) ve **BullSuper** (HR) ile **tam özellik eşitliği** sunar. **`v1.5.0`** sürümü, **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) ve **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) için **gerçek Apple iCloud Connect’i (`AES-SIV`, L/R kulaklık AWS senkronizasyonu ve BLE RPA dönüşümüyle `MagicPairing CID 0x0030`)**, kulaklık üzerinde **`0x0431` SHA-256 doğrulamasını**, %15 daha yumuşak, sıfır kesme eşiğine sahip dolgulu 48 kHz AirPods Pro seslerini, açık **`.v1.5.0` revizyon etiketlerini** ve macOS AB1562AE için **BLE GATT (Beta) yedeğini** sunar. Ayrıca kalıcı **10 bantlı canlı EQ**, **Acoustic Sound Check Lab**, ANC sahneleri ve güç kaydırıcıları, 3×3 İşitme Desteği, AirPods Max kontrolleri, sap yeniden eşleyicileri, kafa hareketleri, canlı şarj halkaları ve tek tıklamayla iOS açılır penceresi/seri numarası geri yükleme özellikleri de bulunur.

Yıllarca AirPods kopyalarını ayarlamak; kapalı kaynaklı mobil araçlar arasında — TigerBuilder için FlyCC, Huilian için StarFun, HR için BullSuper — gidip gelmek ve belirli aygıt yazılımı ayarları veya açılır pencere düzeltmeleri için Android cihaz kullanmak anlamına geliyordu. **AirReps Studio**, üç yonga seti ekosistemini tek bir hızlı ve şeffaf web stüdyosunda birleştirerek eşleştirilmiş kulaklıklarla doğrudan Web Serial Bluetooth RFCOMM üzerinden iletişim kurar (macOS AB1562AE için ayrıca **BLE GATT (Beta) yedeği** sunar). Sunucuya hiçbir şey yüklenmez; her protokol çerçevesi, kulaklık üzerindeki `0x0431` SHA-256 aygıt yazılımı kontrolü ve ses testi tarayıcınızda yerel olarak çalışır.

<CommunityCta variant="apps" />

## Her platformda çalışır {#works-on-every-platform}

AirReps Studio tarayıcıda çalıştığı için kurulum gerekmez. Cihazınıza uygun satırı seçin:

| Platform | Tarayıcı | Çalışan özellikler | Notlar |
| :--- | :--- | :--- | :--- |
| **Windows** | Chrome veya Edge | Her şey: ayarlar, EQ, aygıt yazılımı yükleme | Yükleme için en güvenilir seçenek. Linux da aynı şekilde çalışır. |
| **Mac** | Chrome veya Edge | Her şey: ayarlar, EQ, aygıt yazılımı yükleme | Web Serial veya Bluetooth üzerinden tarayıcıyla bağlanır. [Bilgisayarda bağlanma](#on-a-computer-windows-mac-linux) bölümüne bakın. |
| **Android** | Chrome | Ayarlar, EQ ve aygıt yazılımı yükleme (TigerBuilder) | Bluetooth LE üzerinden bağlanır. Yükleme, bilgisayara kıyasla daha uzun sürer. Huilian BLE bağlantısı test edilmemiştir. HR (BullSuper) kulaklıklar için bilgisayar kullanın. |
| **iPhone / iPad** | [Bluefy](https://apps.apple.com/app/id1492822055) (ücretsiz) | Bağlantı, EQ, ANC ve kontroller | AirPods Pro 3 V7 TB üzerinde test edilmiştir. iOS’ta Safari, Chrome ve Firefox bağlanamaz. [iPhone adımlarına](#on-iphone-or-ipad) bakın. |

::: tip Aygıt yazılımı mı yüklüyorsunuz? Bilgisayar kullanın
Aygıt yazılımı yükleme, Windows veya Mac’te Chrome ya da Edge ile en güvenilir şekilde çalışır. iPhone’da Studio’yu ayarlar, EQ ve ANC için kullanın; aygıt yazılımını bilgisayardan yükleyin.
:::

::: info Yerel iPhone uygulaması
Topluluk yerel bir iOS bağlantı noktası oluşturmayı tartışıyor; bu çalışmaya katkılar memnuniyetle karşılanır. Beklemeniz gerekmiyor: Studio bugün Bluefy üzerinden iPhone’da çalışıyor.
:::

## AirReps Studio v1.5.0 yenilikleri

- **Gerçek Apple iCloud Connect (`MagicPairing CID 0x0030`):** Hem **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) hem de **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), artık **AES-SIV şifreleme**, **L/R kulaklık AWS anahtar senkronizasyonu** ve **BLE RPA dönüşümüyle** gerçek Apple MagicPairing’i destekliyor — böylece 3 cihazlı Bluetooth çoklu noktayı korurken iPhone, iPad ve Mac arasında sorunsuz iCloud Connect geçişi sağlanıyor.
- **Kulaklık üzerinde `0x0431` SHA-256 doğrulaması:** Yeniden başlatmayı onaylamadan önce, RACE `0x0431` SHA-256 ile yazılan aygıt yazılımı bölümünü doğrudan kulaklıkların silikonunda doğrular.
- **%15 daha yumuşak, dolgulu ve sıfır kesme eşikli 48 kHz AirPods Pro sesleri:** Paketle gelen `ULTRA v1.5.0` aygıt yazılımı, seslerin kırpılmaması veya aniden kesilmemesi için %15 daha yumuşak, kesme eşiği sıfır olan dolgulu 48 kHz sesler kullanır.
- **Açık `.v1.5.0` revizyon etiketleri:** Paketle gelen ULTRA yapıları, kulaklıklarınıza yüklenmiş revizyonu kolayca doğrulayabilmeniz için açık `.v1.5.0` sürüm son ekleri taşır (`V310.1.865.10.ULTRA.v1.5.0` ve `V310.1.705.59.ULTRA.v1.5.0`).
- **macOS AB1562AE için BLE GATT (Beta) yedeği:** macOS RFCOMM seri bağlantısı sunulmadığında, Web Bluetooth BLE GATT üzerinden Airoha AB1562AE modellerine (AirPods Pro 2 V5.2 TB veya AirPods Max V3 TB gibi) bağlanır.

## Desteklenen yonga setleri ve yerini aldığı yardımcı uygulamalar

AirReps Studio, kulaklıklarınızın hangi yonga seti protokolünü kullandığını otomatik olarak algılar. Böylece **PC ve Mac için gerçek bir FlyCC alternatifi**, **StarFun web alternatifi** ve **HR BullSuper yerine kullanılabilecek bir uygulama** olur:

| Yonga Seti Ailesi | Yerini Aldığı Mobil Uygulama | Örnek Kopya Modeller | Protokol | AirReps Studio v1.5.0 Öne Çıkan Özellikleri |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/tr/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | SPP üzerinden Airoha RACE + YFY (+ macOS AB1562AE’de BLE GATT Beta yedeği) | Kulaklık üzerinde `0x0431` SHA-256 doğrulamalı otomatik onaylı çift kulaklık FOTA, **`ULTRA v1.5.0`** aygıt yazılımı (**Pro 3 V7 TB ve Pro 2 V5.3 TB’de gerçek Apple iCloud Connect `MagicPairing CID 0x0030`**, Live Translation, açılır pencereyi geri yükleme ve %15 daha yumuşak dolgulu 48 kHz sesler), tek tıklamayla iOS açılır penceresi ve seri numarası geri yükleme, 10 bantlı canlı PEQ (4 flaş yuvası), ANC ve FlyCC ANC sahneleri (`Traffic / Indoor / Meditation`), rüzgâr hassasiyeti, uzamsal jiroskop kalibrasyonu/senkronizasyonu, Arama Kontrolü (Aramayı Sonlandır), Kulak İçi Hassasiyeti L/R kaydırıcıları (%40 sıfırlamayla), basma hassasiyeti ve zamanlaması, AirPods Max kontrolleri (Digital Crown, ANC düğmesi döngüsü, Headset Style), Find My Buds, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/tr/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | LFSR el sıkışması, ANC / Adaptive / Wind, Conversation Awareness, Personalized Volume, Loud Sound Reduction, Spatial Audio, 3×3 İşitme Desteği + Ayrı L/R kaydırıcıları, yerleşik ve 10 bantlı canlı EQ + **SLEQ v2 Flash Save/Read** (yeniden başlatmalardan sonra da korunur), bağlama duyarlı sap yeniden eşleyici, canlı şarj halkaları ve durum bildirimleri, deneysel `.up` OTA yükleme *(Dikkatli Olun)* |
| **HR** (BullSuper Airoha yapıları) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, eski HR üniteleri | SPP üzerinden BullSuper AT `0x1101` | AT-over-SPP ile tam özellik eşitliği: ANC / Off / Transparency / Adaptive, ANC ve Transparency güç kaydırıcıları, yerleşik EQ ön ayarları, sap yeniden eşleyici + 4 modlu ANC döngü maskesi, kulaklık başına basma hassasiyeti, Game Mode, Voice Wake, iOS Popup, In-Ear, Conversation Awareness, Head Gestures (baş sallayarak/kafayı iki yana sallayarak kabul), Kutu / Sol / Sağ seri numarası yazma, canlı şarj halkaları, donanım/kutu meta verileri ve QC kartı dışa aktarma |

Kulaklıklarınız TigerBuilder, Huilian veya HR protokollerine yanıt vermiyorsa, muhtemelen eşlik eden uygulama protokolü olmayan düşük bütçeli bir Jieli veya Bluetrum çipi kullanıyordur.

![TigerBuilder, Huilian ve HR kulaklıkları için AirReps Studio masaüstü arayüzü](/images/airreps-studio/studio-hero.png)

## AirReps Studio’nun temel özellikleri

### 1. Özel aygıt yazılımı yükleme, gerçek iCloud Connect ve iOS açılır penceresini geri yükleme

AirReps Studio, güvenilmeyen APK’leri sideload etmeden veya terminal komutları çalıştırmadan **AirPods kopyalarının aygıt yazılımını doğrudan tarayıcınızdan güncellemenizi** sağlar:

- **Otomatik onaylı, doğrulanmış çift kulaklıklı TigerBuilder / Airoha FOTA:** Paketle gelen her resmî ve topluluk yapısı yerel olarak SHA-256 sağlama toplamıyla doğrulanır, hedef yonga setiyle eşleştirilir ve yükleme sonrasında onaylanmadan önce kulaklık üzerinde **`0x0431` SHA-256 doğrulamasından** geçirilir — böylece yeniden başlatmada sol ve sağ kulaklık senkronize kalır.
- **Gerçek Apple iCloud Connect içeren paketlenmiş `ULTRA v1.5.0` aygıt yazılımı:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** **Gerçek Apple iCloud Connect (`AES-SIV`, L/R kulaklık AWS senkronizasyonu ve BLE RPA dönüşümüyle `MagicPairing CID 0x0030`)**, **Live Translation** (Apple Intelligence uyumlu iPhone ile), **%15 daha yumuşak, dolgulu ve sıfır kesme eşikli 48 kHz AirPods Pro sesleri**, **sıfır bekleme hışırtısı** ve **yerel iOS eşleştirme açılır penceresinin geri yüklenmesi** özelliklerini ekler — ayrıca açık `.v1.5.0` revizyon etiketi taşır.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Aynı **gerçek Apple iCloud Connect’i (`MagicPairing CID 0x0030`)**, **%15 daha yumuşak, dolgulu ve sıfır kesme eşikli 48 kHz AirPods Pro seslerini** ve açık `.v1.5.0` revizyon etiketini amiral gemisi Pro 2 TigerBuilder yapısına getirir.
- **Tek tıklamayla iOS açılır penceresini değiştirme ve seri numarası yönetimi:** Android telefonunuz yok ama Pro 3 V7 TB’de animasyonlu iOS bağlantı kartını geri yüklemek veya devre dışı bırakmak mı istiyorsunuz? Açılır pencere bayrağını değiştirin ve seri numaranızı doğrudan Studio’dan tek tıklamayla geri yükleyin (ayrıca özel [iOS açılır pencere kılavuzumuza](/tr/articles/airpods-popup-toggle) bakın).
- **Deneysel Huilian `.up` OTA yükleme (Dikkatli Olun):** Huilian kullanıcıları, StarFun `.up` aygıt yazılımı paketini doğrudan Aygıt Yazılımı sekmesine bırakabilir. AirReps Studio `CONFIG` başlığını, `FIRM`/`OTAP` bölüm tablosunu, CRC-16/CCITT’yi ve SHA-256’yı yerel olarak doğrular; ardından yükleme öncesinde katı kontroller uygular (her iki kulaklık da kutunun dışında ve bağlı olmalı, pil **≥ %40 olmalı ve şarj olmamalı**, `C013` OTA desteği doğrulanmalı) ve yükleme öncesi açık bir **Dikkatli Olun** onayı ister.

![Yükleme öncesi güvenlik kontrollerine sahip AirReps Studio Huilian StarFun deneysel .up OTA aygıt yazılımı yükleyicisi](/images/airreps-studio/huilian-ota.png)

::: warning Huilian OTA yüklemesi, TigerBuilder FOTA’ya göre daha yüksek risk taşır
Çift senkronizasyonlu TigerBuilder güncellemelerinden farklı olarak StarFun, Huilian kulaklıkları **sırayla, her seferinde tek kulaklığa** yükler: ilk kulaklık işlemi tamamlayıp yeniden başladıktan sonra yeniden bağlanır ve ikinci kulaklığa aynı `.up` görüntüsünü yüklersiniz (aygıt yazılımınız çift senkronizasyonu desteklemiyorsa). Diğer telefonlardaki çoklu noktayı her zaman devre dışı bırakın, iki kulaklığı da kutunun dışında tutun ve doğrulanmamış `.up` dosyalarını asla yüklemeyin. Herhangi bir yonga setine aygıt yazılımı yüklemeden önce [Sahte AirPods Aygıt Yazılımı Güvenle Nasıl Güncellenir](/tr/articles/how-to-update-fake-airpods-firmware) yazısını okuyun.
:::

### 2. 10 bantlı canlı parametrik EQ ve Acoustic Sound Check Lab

Pek çok kopya ürün serisi kutudan çıktığında bas ağırlıklı veya üst orta frekanslarda biraz keskin bir ses verir. AirReps Studio, doğrudan kulaklıklarınızın donanım DSP’sine yazan gerçek zamanlı **10 bantlı parametrik EQ** sunar; böylece ayarlarınız kulaklıklarla birlikte iPhone, iPad, Android ve Mac’e taşınır:

- **Gerçek zamanlı eğri ve özenle seçilmiş ön ayarlar:** **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** veya **Warm & Smooth** ile başlayın, ardından müzik çalarken 10 bandın istediğinizi canlı olarak sürükleyin.
- **Üç yonga setinin tümünde kalıcı donanım EQ’su:** TigerBuilder kulaklıklarda en fazla **4 özel PEQ flaş yuvasına** kaydedin, Huilian’da **SLEQ v2 Flash Save/Read** (yeniden başlatmalardan sonra da korunur) desteğiyle yerleşik ve 10 bantlı canlı EQ’yu kullanın veya HR’da yerleşik EQ ön ayarları arasında geçiş yapın.
- **Tek satırlık Discord paylaşım kodları:** Herhangi bir EQ eğrisini AirReps Discord’da paylaşmak için tek bir `AIRREPS-EQ1:...` metni olarak dışa aktarın veya bir başkasının kodunu yapıştırarak 10 bandının tamamını anında yükleyin.

Ekolayzırın hemen altına yerleştirilen sıfır bağımlılıklı **Acoustic Sound Check & Audition Lab**, hem EQ’nuzu hem de donanım kalite kontrolünüzü test etmek için Web Audio stüdyosu sunar:

- **Stereo ve Denge Kontrolü (`L`, `L+R`, `R`, `L → C → R`):** Sert biçimde sola/sağa kaydırılmış stüdyo sesleri sol/sağ yönünü, merkez odağını ve iki sürücünün ses yüksekliğinin eşleşip eşleşmediğini doğrular.
- **ANC ve Sızdırmazlık Yalıtım Gürültüsü Üreteci:** ANC testleri için **Cabin Rumble** (95 Hz kabin uğultusuyla alçak geçiren kahverengi gürültü), Transparency testleri için ortam konuşmasına göre şekillendirilmiş sıcak pembe gürültü olan **Cafe & Street** ve kulaklık ucu sızdırmazlığı ile hışırtı kontrolleri için **White Noise** üretin.
- **20 Hz–20 kHz Sürücü Taraması ve Frekans İşaretçileri:** Duyulabilir aralığın tamamını tarayın veya sürücü tıkırtılarını ya da dengesizliğini bulmak için hızlı tonlara dokunun (**40 Hz** Sub-bass, **100 Hz** Punch, **1 kHz** Vocal, **4 kHz** Presence, **10 kHz** Air).
- **Canlı EQ Referans Döngüsü:** Canlı bir döngüde **Bass**, **Mids** ve **Air** seslerini dinleyin; donanım bağlıyken isteğe bağlı tarayıcı EQ önizlemesi otomatik olarak kapanır, böylece EQ’nuz iki kez uygulanmaz.

![AirReps Studio 10 bantlı parametrik EQ ön ayarları ve Acoustic Sound Check Audition Lab](/images/airreps-studio/sound-check-lab.png)

### 3. ANC, ses, işitme desteği, hareketler ve AirPods Max için tam eşdeğerlik

AirReps Studio `v1.5.0`, iOS’un kopya ürünlerde gizlediği veya eşzamanlayamadığı ayarlar da dahil olmak üzere üç yardımcı uygulama ekosistemindeki tüm düşük seviyeli kontrolleri sunar:

- **Gürültü Kontrolü, Sahneler ve Güç Kaydırıcıları:** Üç yonga setinin tümünde ANC, Transparency, Adaptive ve Off arasında geçiş yapın; TigerBuilder’da FlyCC **ANC sahnelerini (`Traffic / Indoor / Meditation`)** ve rüzgâr hassasiyetini seçin; Huilian’da **ANC / Adaptive / Wind** ayarlarını düzenleyin; HR’da **ANC ve Transparency güç kaydırıcılarını** ayarlayın ve **4 modlu ANC döngü maskesini** kullanın.
- **Huilian İşitme Desteği ve Akıllı Ses:** Yerel StarFun LFSR el sıkışması üzerinden **3×3 İşitme Desteği + Ayrı L/R kaydırıcılarını**, **Conversation Awareness**, **Personalized Volume** ve **Loud Sound Reduction** özelliklerini etkinleştirin.
- **Uzamsal Ses, Sensörler ve AirPods Max Kontrolleri:** Uzamsal ses jiroskobunu kalibre edin/eşzamanlayın, **Kulak İçi Hassasiyeti L/R kaydırıcılarını** (%40 sıfırlamayla) ayarlayın, **Find My Buds** özelliğini kullanın ve TigerBuilder’da **AirPods Max kontrollerini** (Digital Crown yönü, ANC düğmesi döngüsü ve Headset Style) yapılandırın.
- **Sap Yeniden Eşleyicileri, Arama Kontrolleri ve HR Ek Özellikleri:** TigerBuilder’da basma hassasiyetini ve zamanlamasını özelleştirmenin yanı sıra **Arama Kontrolü (Aramayı Sonlandır)** özelliğini kullanın; Huilian’da **bağlama duyarlı sap yeniden eşleyicisiyle** sapları yeniden eşleyin; HR’da ise **kulaklık başına basma hassasiyetini**, **Game Mode**, **Voice Wake**, **iOS Popup**, **In-Ear**, **Conversation Awareness** ve **Head Gestures (baş sallayarak/kafayı iki yana sallayarak kabul)** özelliklerini açıp kapatın.

### 4. Kimlik onarımı, canlı şarj halkaları, paylaşılabilir QC kartları ve Advanced Lab

Bağlanan her çift, kapsamlı donanım bilgileri ve bakım araçları sunar:

- **Yonga setini, aygıt yazılımını ve kutu meta verilerini doğrulayın:** Tam silikon modelini, aygıt yazılımı sürümünü (açık `.v1.5.0` ULTRA revizyon etiketleri dâhil) ve HR donanım/kutu meta verilerini hemen doğrulayın — sipariş ettiğiniz modelin geldiğini teslimattan hemen sonra kontrol etmek için yararlıdır.
- **Kulaklık başına Bluetooth adı onarımı ve seri numaraları:** Her iki kulaklıkta da saklanan tüm kayıtlardaki eşleşmeyen sol/sağ Bluetooth adlarını düzeltin; TigerBuilder ve HR yapılarında Kutu, Sol ve Sağ seri numaralarını inceleyin veya yazın.
- **Canlı şarj halkaları ve durum bildirimleri:** Sese müdahale etmeden Sol kulaklık, Sağ kulaklık ve Kutunun şarj halkalarını ve pasif durum bildirimlerini gerçek zamanlı izleyin.
- **Paylaşılabilir QC Kartları:** Yonga setini, aygıt yazılımını ve durumu özetleyen temiz bir donanım doğrulama kartı dışa aktararak QC kontrolü isterken Reddit’te veya Discord’da paylaşın.
- **Advanced Lab:** Uzman kullanıcılar ve geliştiriciler derinlemesine tanılama için **NVKEY denetleyicisine**, **aygıt yazılımı döküm aracına** ve **canlı paket konsoluna** erişebilir.

## Kulaklıklarınızı bağlama (adım adım)

AirReps Studio’da **hiçbir yazılımı yüklemeniz gerekmez**. Cihazınıza uygun adımları izleyin.

### Bilgisayarda (Windows, Mac, Linux) {#on-a-computer-windows-mac-linux}

1. **Kulaklıklarınızı bilgisayarınızla eşleştirin:** macOS Sistem Ayarları’nda, Windows Bluetooth Ayarları’nda veya Linux Bluetooth yöneticinizde eşleştirme yapın.
2. **Her iki kulaklığı da şarj kutusundan çıkarın**; böylece sol ve sağ kulaklık birbirine bağlı ve etkin kalır.
3. Telefonunuzdaki mobil yardımcı uygulamaları (`FlyCC`, `StarFun` veya `BullSuper`) **kapatın** — Bluetooth RFCOMM kontrol kanalları aynı anda yalnızca bir uygulama bağlantısına izin verir.
4. **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** adresini Web Serial Bluetooth RFCOMM ve Web Bluetooth destekli masaüstü tarayıcıları olan **Google Chrome** veya **Microsoft Edge**’de açın.
5. **Kulaklıkları bağla** seçeneğine tıklayın, tarayıcının Bluetooth bağlantı noktası isteminde eşleştirilmiş AirPods kopyanızı seçin ve Studio’nun yonga setinizi tanımlayıp canlı ayarlarınızı yüklemesi için birkaç saniye bekleyin. *(macOS’ta RFCOMM listelenmeyen bir Huilian veya **AB1562AE** çiftiyle **Connect via macOS Bridge** ya da **Connect via BLE (Beta)** seçeneğini kullanın.)*

### Android’de

1. Telefonunuzda **Chrome** ile **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** adresini açın.
2. Her iki kulaklığı da kutudan çıkarın ve FlyCC veya StarFun’ı kapatın.
3. **Connect via BLE (Beta)** seçeneğine dokunun ve listeden kulaklıklarınızı seçin.

TigerBuilder kulaklıklar Bluetooth LE üzerinden canlı kontroller, ANC, EQ, iOS açılır penceresi seçeneği ve aygıt yazılımı güncellemelerini destekler. BLE üzerinden aygıt yazılımı güncellemesi yaklaşık 15–20 dakika sürer; bilgisayarda ise yaklaşık 8 dakika sürer. Huilian’ın BLE üzerinden kullanımı test edilmemiştir. HR (BullSuper) kulaklıklar için bilgisayar kullanın.

### iPhone veya iPad’de {#on-iphone-or-ipad}

Studio, iPhone ve iPad’de ücretsiz **[Bluefy](https://apps.apple.com/app/id1492822055)** tarayıcısı ve Bluetooth LE üzerinden çalışır. iOS’ta Safari, Chrome ve Firefox’ta Web Bluetooth bulunmadığı için bağlanamazlar.

1. App Store’dan **[Bluefy](https://apps.apple.com/app/id1492822055)** uygulamasını yükleyin.
2. Bluefy’de **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** adresini açın.
3. Kulaklıkları kutudan çıkarın.
4. iOS **Ayarlar → Bluetooth** bölümünde kulaklıkların yanındaki **ⓘ** simgesine dokunun ve **Bağlantıyı Kes** seçeneğini belirleyin.
5. Varsa gerçek AirPods’larınızı kutularında tutun.
6. Studio’da **Connect via BLE (Beta)** seçeneğine dokunun ve listeden kulaklıklarınızı seçin. Hoparlörleri (Sonos hoparlör “S24 … LE” adıyla görünür) ve diğer cihazları dikkate almayın.
7. Hiçbir şey görünmüyorsa kulaklıkları 5 saniyeliğine kutuya koyun, çıkarın ve tekrar deneyin.

AirPods Pro 3 V7 TB (TigerBuilder) üzerinde test edilmiştir: bağlantı, EQ, ANC ve kontrollerin tümü çalışır. iPhone’da Huilian Bluetooth bağlantısı test edilmemiştir. HR (BullSuper) kulaklıklar ve aygıt yazılımı yükleme için Chrome veya Edge yüklü bir bilgisayar kullanın.

::: tip Henüz kulaklığınız yok mu? Çevrimdışı araçları ve simülatörleri deneyin
**10 bantlı Ekolayzır**, **Acoustic Sound Check Lab** ve **Aygıt yazılımı kataloğu**, donanım bağlamadan tüm güncel tarayıcılarda çalışır. Ayrıca yerleşik donanım simülatörleriyle arayüzün tamamını hemen keşfedebilirsiniz: [TigerBuilder demosu](https://studio.airpodsreplicas.com/?demo=tb), [Huilian demosu](https://studio.airpodsreplicas.com/?demo=huilian) veya [HR demosu](https://studio.airpodsreplicas.com/?demo=hr).
:::

## İlgili kılavuzlar

- Tüm mobil ve masaüstü yardımcı araçlarını [Yararlı Uygulamalar](/tr/useful-apps) bölümünde inceleyin.
- Airoha modelleri için mobil uygulamaya mı ihtiyacınız var? [FlyCC Uygulama Kılavuzu](/tr/articles/flycc-app-guide) yazımızı okuyun.
- Android veya iPhone’da Huilian kulaklık mı kullanıyorsunuz? [StarFun Uygulama Kılavuzu](/tr/articles/starfun-app-guide) yazımızı okuyun.
- Cihazı kullanılamaz hâle getirmeyi önleyen temel kuralları [Sahte AirPods Aygıt Yazılımı Güvenle Nasıl Güncellenir](/tr/articles/how-to-update-fake-airpods-firmware) yazımızda okuyun.
- Yalnızca iOS bağlantı kartını veya seri numarasını değiştirmek mi istiyorsunuz? [iOS AirPods Açılır Penceresini Açma veya Kapatma](/tr/articles/airpods-popup-toggle) bölümüne bakın.

## SSS

::: details AirReps Studio ücretsiz ve açık kaynaklı mı?
Evet. AirReps Studio tamamen ücretsizdir, MIT lisanslı açık kaynaklı bir yazılımdır ve AirReps topluluğu tarafından [GitHub](https://github.com/airpodsreplicas/airreps-studio) üzerinde sürdürülür. Her şey tarayıcınızda yerel olarak çalışır — hesap yok, izleme yok ve hiçbir aygıt yazılımı dosyası herhangi bir sunucuya yüklenmez.
:::

::: details AirReps Studio Mac, Windows, Linux, Android ve iPhone’da çalışıyor mu?
Evet. **Windows, Mac ve Linux**’ta her şeyin, aygıt yazılımı yüklemenin de çalışması için **Chrome** veya **Edge** kullanın. **Android**’de ayarlar, EQ ve yükleme için Bluetooth LE üzerinden bağlanan **Chrome**’u kullanın. **iPhone ve iPad**’de ücretsiz **[Bluefy](https://apps.apple.com/app/id1492822055)** tarayıcısını kullanın: bağlantı, EQ, ANC ve kontroller çalışır (AirPods Pro 3 V7 TB üzerinde test edilmiştir). iOS’ta Safari, Chrome ve Firefox bağlanamaz. HR (BullSuper) kulaklıklar her platformda bilgisayar gerektirir; iPhone’da aygıt yazılımını da bilgisayardan yüklemeniz gerekir. EQ tasarımcısı, Sound Check Lab ve aygıt yazılımı kataloğu tüm güncel tarayıcılarda çalışır. [Her platformda çalışır](#works-on-every-platform) bölümüne bakın.
:::

::: details AirReps Studio, FlyCC, StarFun ve BullSuper’ın yerini alıyor mu?
Masaüstünde evet — AirReps Studio `v1.5.0`, APK’leri sideload etmeden tek bir birleşik tarayıcı arayüzünde **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) ve **BullSuper** (HR) ile tam özellik eşitliği sağlar. Kaydettiğiniz tüm ayarlar — EQ eğrileri (TB’de 4 flaş yuvası ve Huilian SLEQ v2 flaş kaydı), sap eşlemeleri, ANC sahneleri/kaydırıcıları, aygıt yazılımı ve açılır pencere durumu dâhil — doğrudan kulaklıkların dahili belleğinde saklanır ve iPhone, iPad, Android ve Mac’e taşınır.
:::

::: details AirReps Studio v1.5.0, TigerBuilder modellerine gerçek Apple iCloud Connect ekliyor mu?
Evet. AirReps Studio `v1.5.0` ile birlikte gelen **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) veya **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) aygıt yazılımını yüklemek; AES-SIV şifreleme, L/R kulaklık AWS senkronizasyonu ve BLE RPA dönüşümüyle **gerçek Apple iCloud Connect’i (`MagicPairing CID 0x0030`)** etkinleştirir. Ayrıca kulaklık üzerinde `0x0431` SHA-256 doğrulaması ve %15 daha yumuşak, dolgulu, sıfır kesme eşikli 48 kHz AirPods Pro sesleri de sunulur. Pro 3 V7 TB’de `ULTRA v1.5.0`, Live Translation’ı (Apple Intelligence uyumlu bir iPhone ile) ve geri yüklenmiş iOS eşleştirme açılır penceresini de içerir.
:::

::: details AirReps Studio, AirPods Pro 3 V7 TB’de iOS açılır penceresini geri yükleyebilir mi?
Evet. **AirPods Pro 3 V7 TB** (TigerBuilder) üzerinde AirReps Studio, iOS eşleştirme açılır penceresini tek tıklamayla yeniden etkinleştirmenizi ve seri numaranızı geri yüklemenizi sağlar. Alternatif olarak, **gerçek Apple iCloud Connect**, **Live Translation** (Apple Intelligence uyumlu iPhone’da), %15 daha yumuşak dolgulu 48 kHz AirPods Pro sesleri, sıfır bekleme hışırtısı ve geri yüklenmiş iOS açılır penceresi içeren topluluk yapımı **`V310.1.865.10.ULTRA.v1.5.0`** aygıt yazılımını doğrudan Chrome veya Edge’den yükleyebilirsiniz; Android telefon gerekmez.
:::

::: details AirReps Studio’da Huilian aygıt yazılımı yüklemek güvenli mi?
Huilian `.up` OTA yüklemesi, StarFun’ın Huilian protokolü tek seferde bir kulaklığa sırayla yükleme yaptığı ve çift kulaklıklı TigerBuilder FOTA’ya kıyasla daha yüksek cihazı kullanılamaz hâle getirme riski taşıdığı için **Deneysel (Dikkatli Olun)** olarak işaretlenmiştir. AirReps Studio, `CONFIG`’i, bölüm tablolarını, CRC-16’yı ve SHA-256’yı yerel olarak doğrulayarak ve flaşlama düğmesini etkinleştirmeden önce iki kulaklığın da kutunun dışında olduğunu, pilin en az %40 olduğunu kontrol ederek riski azaltır — ancak yalnızca tam modelinize uygun, doğrulanmış `.up` yapılarını yüklemeli ve çoklu nokta bağlantısını kesmelisiniz.
:::

::: details AirReps Studio neden AirPods kopyalarımı algılamıyor?
iPhone’da Bluefy kullanın ve [iPhone adımlarını](#on-iphone-or-ipad) izleyin. Bilgisayarda önce **Chrome veya Edge** kullandığınızı, kulaklıklarınızın bilgisayarınızın Bluetooth ayarlarında **önceden eşleştirilmiş olduğunu**, **iki kulaklığın da kutunun dışında bulunduğunu** ve telefonunuzda **FlyCC, StarFun veya BullSuper’ın kapalı olduğunu** doğrulayın (Bluetooth kontrol kanalını aynı anda yalnızca bir uygulama kullanabilir). macOS’ta **AB1562AE** çiftiyle **BLE GATT (Beta)** yedek seçeneğini deneyin. Studio hâlâ kulaklıklarla iletişim kuramıyorsa, çiftiniz muhtemelen TigerBuilder, Huilian veya HR silikonu yerine düşük bütçeli bir Jieli ya da Bluetrum çipi kullanıyordur.
:::
