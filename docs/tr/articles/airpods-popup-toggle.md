---
title: 'iOS AirPods Açılır Penceresini Açma veya Kapatma (ya da Seri Numarasını Değiştirme)'
description: 'iOS eşleştirme açılır penceresi Pro 3 V7 TB''de bir aygıt yazılımı bayrağıdır. AirReps Studio ile tek tıkla hem açılır pencereyi hem seri numarasını geri yükleyin (veya ULTRA yükleyin) ya da FlyCC / CLI aracını kullanın.'
category: Kopyalarınızı kullanma
order: 18
---
# iOS AirPods Açılır Penceresini Açma veya Kapatma (ya da Seri Numarasını Değiştirme)

::: tip En Kolay Seçenek: Chrome veya Edge'de AirReps Studio'yu Kullanın
Android telefona veya terminal komutlarına gerek yok: **[AirReps Studio](https://studio.airpodsreplicas.com)**, masaüstünde doğrudan Chrome veya Edge üzerinden hem iOS açılır penceresini hem de seri numarasını tek tıkla geri yükler — ayrıca topluluk yapımı **`V310.1.865.10.ULTRA`** yazılımını (Canlı Çeviri, 48 kHz AirPods Pro sesleri ve geri yüklenmiş açılır pencere) ve tam `v1.1.0` FlyCC, StarFun ve BullSuper denkliğini içerir. **[AirReps Studio'yu Aç →](https://studio.airpodsreplicas.com)**
:::

iPhone'daki animasyonlu "AirPods bağlandı" açılır penceresi çoğu replikada gerçeğe uygundur — ancak herkes bundan hoşlanmaz. Bazı kişiler bu pencereyi kaldırmak ister (dikkat çeker veya istemedikleri bir cihazda sürekli açılır). Bazıları ise bir FlyCC yazılım güncellemesinden sonra kaybetmiştir, açılır penceresiz bir çift almıştır veya önceki sahibi kapattığı için geri getiremiyordur. İyi haber: **bu yalnızca açıp kapatabileceğiniz bir aygıt yazılımı ayarıdır** ve her iki yönde de çalışır.

::: info Hangi modelleri kapsar?
Bu sayfa **AirPods Pro 3 V7 TB** (TigerBuilder / YFY aygıt yazılımı) hakkındadır. Açılır pencere anahtarı burada bir aygıt yazılımı bayrağıdır. Diğer replika modelleri bunu farklı şekilde sunar veya hiç sunmaz — aynı anahtarın ya da aracın onlarda da çalışacağını varsaymayın.
:::

> **Kısa yanıt:** Açılır pencere, bir telefon veya uygulama ayarı değil, kulaklıkların aygıt yazılımında saklanan bir bayraktır (`id 3` ayarı). Bunu geri yüklemenin veya açıp kapatmanın — ve seri numaranızı geri getirmenin — en hızlı yolu, Chrome veya Edge üzerinden **[AirReps Studio](https://studio.airpodsreplicas.com)** içinde tek tıkla işlem yapmaktır (Canlı Çeviri, geri yüklenmiş açılır pencere ve 48 kHz AirPods Pro seslerini içeren `V310.1.865.10.ULTRA` yazılımı da dahildir). Alternatif olarak Android'de [FlyCC](/tr/useful-apps#tigerbuilder) içindeki **"Popup Off"** anahtarını veya Mac ya da Windows'ta ücretsiz [airreps-popup](#no-android-a-free-mac-or-pc-tool) CLI aracını kullanabilirsiniz. Değişiklik kulaklıklara kaydedilir ve iPhone dahil tüm telefonlarda geçerli olur.

Bayrak kulaklıkların üzerinde saklandığı için değişikliği herhangi bir cihazda yalnızca bir kez yapmanız yeterlidir; ardından kulaklıkları iOS'ta her zamanki gibi kullanırsınız. Her telefon için ayrı ayrı değiştirmeniz gerekmez.

::: warning Bu ayar kalıcı değildir
Standart bir FlyCC yazılım güncellemesi açılır pencere ayarını (ve seri numarasını) sıfırlayabilir; bu nedenle güncellemeden sonra yeniden uygulamanız gerekir. Her ikisini de **[AirReps Studio](https://studio.airpodsreplicas.com)** üzerinden tek tıkla geri yükleyin (veya açılır pencere kutudan çıktığı gibi açık olsun diye orada `V310.1.865.10.ULTRA` yükleyin) ya da Android'de [FlyCC](/tr/useful-apps#tigerbuilder) içindeki **"Popup Off"** anahtarıyla / aşağıdaki ücretsiz [Mac/Windows CLI aracıyla](#no-android-a-free-mac-or-pc-tool) yeniden uygulayın.
:::

## FlyCC'de kapatma veya açma

FlyCC, TigerBuilder/Airoha yardımcı uygulamasıdır; bu yonga setinde açılır pencere anahtarını doğrudan sunar. Henüz sahip değilseniz Android APK dosyasını [Yararlı uygulamalar](/tr/useful-apps#tigerbuilder) sayfasından indirin; kurulum adımları [FlyCC rehberinde](/tr/articles/flycc-app-guide) yer alır.

1. **FlyCC** uygulamasını açın ve kulaklıklarınızı bağlayın (kutudan çıkarılmış, kapak açık).
2. Cihaz sayfasında en alta kaydırın.
3. **"Popup Off"** seçeneğini bulun.
   - iOS açılır penceresini kaldırmak için **açın**.
   - Açılır pencereyi geri getirmek için **kapatın**.

Hepsi bu. Bağlantıyı kesseniz bile kulaklıklar bu ayarı korur.

> **İpucu:** Bunu **"Flycc popup"** ile karıştırmayın — o anahtar yalnızca FlyCC'nin *kendi* uygulama içi kartını kontrol eder, iOS açılır penceresini değil.

### "Popup Off anahtarını görmüyorum"

Sırasıyla üç olası neden:

- **Kulaklıklara bağlı değilsiniz.** FlyCC'de bir cihaz bağlanana kadar bu satır gizlidir.
- **Yanlış anahtara bakıyorsunuz.** "Flycc popup" o ayar değildir; daha aşağı kaydırarak "Popup Off" seçeneğini bulun.
- **FlyCC sürümünüz eski.** [Yararlı uygulamalar](/tr/useful-apps) sayfasından güncel sürüme geçin.

## Android yok mu? Ücretsiz Mac veya PC aracı {#no-android-a-free-mac-or-pc-tool}

Açılır pencere anahtarı Android'deki FlyCC uygulamasında bulunur ancak herkesin Android telefonu yoktur. Topluluk aracı **airreps-popup**, Bluetooth üzerinden bir **Mac veya Windows PC**'den aynı işi yapar:

- `off` — açılır pencereyi kaldırır.
- `on` — geri getirir.
- `status` — hiçbir şeyi değiştirmeden mevcut durumu okur.

Aynı aygıt yazılımı bayrağıyla iletişim kurduğundan sonuç FlyCC anahtarıyla birebir aynıdır ve iPhone'unuza da taşınır.

### Çalıştırma

Önce kulaklıkları **kutudan çıkarılmış hâlde** bilgisayarınızla eşleştirin. Ardından işletim sisteminize uygun tek satırlık komutu terminale yapıştırın ve menüden seçim yapın:

**macOS (Terminal):**

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash
```

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.ps1 | iex
```

Python dahil ihtiyaç duyduğu her şeyi kendisi kurar. Menüde açılır pencereyi kaldırmak için **1**, geri getirmek için **2** seçeneğini seçin. Eşleştirilmiş kulaklıklarınızı listeler ve siz kendinizinkini seçersiniz.

Komutu doğrudan vererek menüyü atlayabilirsiniz:

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash -s -- off
```

Windows'ta önce komutu ayarlayın, ardından satırı yapıştırın: `$env:AIRREPS_POPUP_CMD='off'`.

İndirme bağlantısı ve tüm talimatlar proje sayfasında yer alır: **[GitHub'da airreps-popup](https://github.com/airpodsreplicas/airreps-popup)**.

## Seri numarasını değiştirme

Seri numarası (Ayarlar → Genel → Hakkında ve Bluetooth ayarlarında görünen numara), açılır pencereyle aynı türden bir aygıt yazılımı verisidir ve aynı araçla değiştirilebilir. Açılır pencere gibi, aygıt yazılımı güncellemesi bunu da siler ve yeniden eklemeniz gerekir.

Mevcut seri numarasını göster:

```sh
airreps-popup serial
```

Yeni bir tane ayarla (olağan AirPods biçimi 10 ASCII karakterdir, en fazla 30):

```sh
airreps-popup serial QXNRHHYXP6
```

Her iki kulaklığa da yazar ve geri okuyarak doğrular. Yeni değer, yeniden bağlandığınızda veya yeniden eşleştirdiğinizde görünür. Sol/sağ kulaklıklara özgü seri numaralarının üniteye sabit olarak işlendiğini ve değişmediğini unutmayın.

## Bilmeniz gerekenler

- **Geri alınabilir.** Açılır pencereyi kapatıp fikrinizi değiştirirseniz `on` komutunu çalıştırın (veya FlyCC anahtarını geri çevirin). Kalıcı değildir.
- **Tek bir telefona değil, kulaklıklara uygulanır.** Ayarlandıktan sonra iPhone, Mac ve diğer tüm telefonlarda geçerli olur — ta ki bir yazılım güncellemesi sıfırlayıp yeniden uygulamanızı gerektirene kadar.
- **Aynı anda tek uygulama.** Kontrol kanalı özeldir — PC aracını kullanmadan önce FlyCC bağlantısını kesin, tersi durumda da aynı şekilde davranın.
- **Her modelde bulunmaz.** Bu, **Pro 3 V7 TB** (YFY yazılımı) üzerindeki bir bayraktır. Bütçe dostu Jieli klonları bunu sunmaz ve diğer Airoha yonga setleri farklı bir ayar düzeni kullanır — PC aracı bunu kontrol eder ve cihaz YFY kanalına yanıt vermezse yazmayı reddeder.

## SSS

::: details Açılır pencereyi kaldırmak kulaklıkların iPhone'da çalışmasını durdurur mu?
Hayır. Yalnızca bağlantı animasyonunu kaldırır. Eşleştirme, ses, ANC, kontroller ve pil göstergesi tamamen aynı şekilde çalışır.
:::

::: details Açılır pencere varsayılan olarak açık mıdır?
Genellikle evet. Bu rehber çoğunlukla pencereyi kaldırmak isteyenler veya penceresi kapatılmış bir çift devralanlar içindir.
:::

::: details Kapattıktan sonra yine normal şekilde eşleştirebilir miyim?
Evet. Herhangi bir kulaklık gibi Bluetooth ayarlarından eşleştirin; kulaklıklar yalnızca animasyonlu kartı göstermeyi bırakır.
:::

::: details Aygıt yazılımı güncellemesi bunu sıfırlar mı?
Yazılım yüklemesi ayarları sıfırlayabilir. Herhangi bir güncellemeden sonra `status` (veya FlyCC) ile kontrol edin ve gerekirse tekrar ayarlayın.
:::
