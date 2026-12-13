---
title: 'AirReps Studio: Gratis browserapp til AirPods-kopier'
description: 'Brug AirReps Studio v1.5.0 i Chrome eller Edge som et gratis alternativ til FlyCC, StarFun og BullSuper på PC og Mac — flash ULTRA v1.5.0 for ægte Apple iCloud Connect på Pro 3 V7 TB og Pro 2 V5.3 TB, 10-bånds EQ og ANC.'
category: Brug af dine kopier
order: 1
---
# AirReps Studio: Den gratis browserbaserede ledsagerapp til AirPods-kopier

![AirReps Studio — Få fuld adgang til dine AirReps](/images/airreps-studio/banner.png)

::: tip Start AirReps Studio v1.5.0 — Ægte Apple iCloud Connect til TigerBuilder, gratis og uden installation
Slip for sideloading af APK’er eller at skifte mellem separate telefonapps. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) opretter direkte forbindelse til **TigerBuilder (Airoha)**, **Huilian** og **HR** AirPods-kopier i desktopversionerne af **Chrome eller Edge** — og giver **ægte Apple iCloud Connect (`MagicPairing CID 0x0030`)** til **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) og **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), 100 % lokalt i din browser med open source-kode på **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Åbn AirReps Studio →</a></p>

> **Kort svar:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) er en gratis, open source-webledsagerapp til **Mac, Windows og Linux** (Chrome eller Edge), der giver **fuld funktionsmæssig lighed** med **FlyCC** (TigerBuilder), **StarFun** (Huilian) og **BullSuper** (HR) — helt uden installation. I **`v1.5.0`** introduceres **ægte Apple iCloud Connect (`MagicPairing CID 0x0030` med AES-SIV, AWS-synkronisering mellem venstre/højre øreprop og BLE RPA-rotation)** til **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) og **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **SHA-256-verifikation på øreproppen via `0x0431`**, **15 % blidere, polstrede 48 kHz AirPods Pro-toner uden afklipning**, eksplicitte **`.v1.5.0`-revisionstags** og en **BLE GATT-reserveløsning (Beta)** til macOS AB1562AE — samt vedvarende **10-bånds live-EQ**, **Acoustic Sound Check Lab**, ANC-scener og styrkeskydeknapper, 3×3 høreassistance, AirPods Max-kontroller, stammeomlægning, hovedbevægelser, live-opladningsringe og gendannelse af iOS-popup/serienummer med ét klik.

I årevis har tilpasning af AirPods-kopier krævet, at man jonglerede med lukkede mobilværktøjer — FlyCC til TigerBuilder, StarFun til Huilian, BullSuper til HR — og i visse tilfælde havde en Android-enhed til firmwarejusteringer eller rettelse af popups. **AirReps Studio** samler alle tre chipsætøkosystemer i ét hurtigt, gennemsigtigt desktop-webstudio, der kommunikerer direkte med dine parrede ørepropper via Web Serial Bluetooth RFCOMM (samt en **BLE GATT-reserveløsning (Beta)** til macOS AB1562AE). Intet uploades til en server; hver protokolramme, SHA-256-firmwarekontrol på øreproppen via `0x0431` og lydtest køres lokalt i din browser.

<CommunityCta variant="apps" />

## Nyheder i AirReps Studio v1.5.0

- **Ægte Apple iCloud Connect (`MagicPairing CID 0x0030`):** Både **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) og **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) understøtter nu ægte Apple MagicPairing med **AES-SIV-kryptering**, **AWS-nøglesynkronisering mellem venstre/højre øreprop** og **BLE RPA-rotation** — så iCloud Connect skifter problemfrit mellem iPhone, iPad og Mac, samtidig med at Bluetooth-multipoint til 3 enheder bevares.
- **SHA-256-verifikation på øreproppen via `0x0431`:** Bekræfter den skrevne firmwarepartition direkte på øreproppernes chip via RACE `0x0431` SHA-256, inden genstarten gennemføres.
- **15 % blidere, polstrede 48 kHz AirPods Pro-toner uden afklipning:** Den medfølgende `ULTRA v1.5.0`-firmware bruger 15 % blidere, polstrede 48 kHz-toner uden afklipning, så lydene aldrig klipper eller afbrydes brat.
- **Eksplicitte `.v1.5.0`-revisionstags:** De medfølgende ULTRA-versioner har tydelige `.v1.5.0`-versionssuffikser (`V310.1.865.10.ULTRA.v1.5.0` og `V310.1.705.59.ULTRA.v1.5.0`), så du hurtigt kan se, hvilken revision der er installeret på dine ørepropper.
- **BLE GATT-reserveløsning (Beta) til macOS AB1562AE:** Opretter forbindelse til Airoha AB1562AE-modeller (f.eks. AirPods Pro 2 V5.2 TB eller AirPods Max V3 TB) via Web Bluetooth BLE GATT, når macOS ikke viser RFCOMM-seriel forbindelse.

## Understøttede chipsæt og erstattede ledsagerapps

AirReps Studio registrerer automatisk, hvilken chipsætprotokol dine ørepropper bruger, og fungerer dermed som et ægte alt-i-et-**FlyCC-alternativ til PC og Mac**, **StarFun-webalternativ** og **erstatning for HR BullSuper**:

| Chipsætfamilie | Erstattet mobilapp | Eksempler på kopimodeller | Protokol | Vigtige funktioner i AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/da/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY over SPP (+ BLE GATT Beta-reserveløsning på macOS AB1562AE) | Automatisk gennemførelse af FOTA for begge ørepropper med SHA-256-verifikation på øreproppen via `0x0431`, **`ULTRA v1.5.0`-firmware** (**ægte Apple iCloud Connect `MagicPairing CID 0x0030`** på Pro 3 V7 TB og Pro 2 V5.3 TB, Live Translation, gendannelse af popup og 15 % blidere, polstrede 48 kHz-toner), gendannelse af iOS-popup og serienummer med ét klik, 10-bånds live-PEQ (4 flashpladser), ANC og FlyCC ANC-scener (`Traffic / Indoor / Meditation`), vindfølsomhed, kalibrering/synkronisering af rumlig gyro, opkaldskontrol (afslut opkald), skydeknapper for følsomhed i øret L/R (med nulstilling til 40 %), trykfølsomhed og timing, AirPods Max-kontroller (Digital Crown, ANC-knapcyklus, headsetstil), Find My Buds, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/da/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | LFSR-håndtryk, ANC / Adaptive / Wind, Conversation Awareness, Personalized Volume, Loud Sound Reduction, Spatial Audio, 3×3 høreassistance + separate skydeknapper L/R, indbygget EQ og 10-bånds live-EQ + **SLEQ v2 Flash Save/Read** (bevares efter genstart), kontekstbevidst stammeomlægning, live-opladningsringe og statusopdateringer, eksperimentel `.up` OTA-flashning *(bruges med omtanke)* |
| **HR** (BullSuper Airoha-versioner) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, ældre HR-enheder | BullSuper AT over SPP `0x1101` | Fuld AT-over-SPP-funktionalitet: ANC / Off / Transparency / Adaptive, skydeknapper for ANC- og Transparency-styrke, indbyggede EQ-forudindstillinger, stammeomlægning + ANC-cyklusmaske med 4 tilstande, trykfølsomhed pr. øreprop, Game Mode, Voice Wake, iOS Popup, In-Ear, Conversation Awareness, Head Gestures (nik/ryst for at besvare), skrivning af serienummer for etui / venstre / højre, live-opladningsringe, eksport af hardware-/etuioplysninger og QC-kort |

Hvis dine ørepropper ikke reagerer på TigerBuilder-, Huilian- eller HR-protokollerne, bruger de sandsynligvis et billigt Jieli- eller Bluetrum-chipsæt uden en ledsagerapp-protokol.

![AirReps Studios desktopgrænseflade til TigerBuilder-, Huilian- og HR-ørepropper](/images/airreps-studio/studio-hero.png)

## Vigtige funktioner i AirReps Studio

### 1. Flashning af tilpasset firmware, ægte iCloud Connect og gendannelse af iOS-popup

AirReps Studio lader dig **opdatere firmware på AirPods-kopier direkte i browseren** uden at sideloade APK’er, du ikke har tillid til, eller køre terminalkommandoer:

- **Automatisk gennemførelse af verificeret TigerBuilder / Airoha FOTA for begge ørepropper:** Hver medfølgende officiel version og community-version verificeres lokalt med SHA-256-kontrolsum, kontrolleres mod målchipsættet og bekræftes efter flashning med **SHA-256-verifikation på øreproppen via `0x0431`**, inden den gennemføres — så venstre og højre øreprop forbliver synkroniseret efter genstart.
- **Medfølgende `ULTRA v1.5.0`-firmware med ægte Apple iCloud Connect:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Tilføjer **ægte Apple iCloud Connect (`MagicPairing CID 0x0030` med AES-SIV, AWS-synkronisering mellem venstre/højre øreprop og BLE RPA-rotation)**, **Live Translation** (med en iPhone, der er kompatibel med Apple Intelligence), **15 % blidere, polstrede 48 kHz AirPods Pro-toner uden afklipning**, **ingen susen i standby** og den **oprindelige iOS-parringspopup gendannet** — med eksplicit versionsmærkning `.v1.5.0`.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Tilføjer samme **ægte Apple iCloud Connect (`MagicPairing CID 0x0030`)**, **15 % blidere, polstrede 48 kHz AirPods Pro-toner uden afklipning** og eksplicit versionsmærkning `.v1.5.0` til den førende Pro 2 TigerBuilder-version.
- **Slå iOS-popup til/fra og administrer serienummer med ét klik:** Vil du gendanne eller slå det animerede iOS-forbindelseskort fra på en Pro 3 V7 TB uden at have en Android-telefon? Skift popup-indstillingen, og gendan serienummeret med ét klik direkte i Studio (se også vores særskilte [vejledning til iOS-popup](/da/articles/airpods-popup-toggle)).
- **Eksperimentel Huilian `.up` OTA-flashning (bruges med omtanke):** Huilian-ejere kan slippe en StarFun `.up`-firmwarepakke direkte ind under fanen Firmware. AirReps Studio validerer `CONFIG`-headeren, `FIRM`/`OTAP`-partitionstabellen, CRC-16/CCITT og SHA-256 lokalt og håndhæver derefter strenge kontroller før flashning (begge ørepropper skal være ude af etuiet og tilsluttet, batteriet skal være på **≥ 40 % og ikke under opladning**, og `C013`-understøttelse af OTA skal være bekræftet) samt kræver en udtrykkelig bekræftelse om, at funktionen **skal bruges med omtanke**, før flashning.

![AirReps Studios eksperimentelle .up OTA-firmwareflasher til Huilian StarFun med sikkerhedskontroller før flashning](/images/airreps-studio/huilian-ota.png)

::: warning OTA-flashning af Huilian indebærer større risiko end TigerBuilder FOTA
I modsætning til TigerBuilder-opdateringer med synkronisering af begge ørepropper flasher StarFun Huilian-ørepropperne **én ad gangen i rækkefølge**: Når den første øreprop er færdig og genstartet, opretter du forbindelse igen og flasher den anden med præcis det samme `.up`-billede (medmindre din firmware understøtter synkronisering af begge). Slå altid multipoint fra på andre telefoner, hold begge ørepropper ude af etuiet, og flash aldrig en `.up`-fil, der ikke er verificeret. Læs [Sådan opdaterer du firmwaren på falske AirPods sikkert](/da/articles/how-to-update-fake-airpods-firmware), før du flasher et chipsæt.
:::

### 2. 10-bånds live-parametrisk EQ og Acoustic Sound Check Lab

Mange kopimodeller har fra starten for meget bas eller en lidt skarp øvre mellemtone. AirReps Studio giver dig en **10-bånds parametrisk EQ** i realtid, der skriver direkte til øreproppernes hardware-DSP, så din lydindstilling følger med ørepropperne til iPhone, iPad, Android og Mac:

- **Kurve i realtid og nøje udvalgte forudindstillinger:** Start med **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** eller **Warm & Smooth**, og træk derefter i et af de 10 bånd i realtid, mens musikken spiller.
- **Vedvarende hardware-EQ på alle 3 chipsæt:** Gem op til **4 brugerdefinerede PEQ-flashpladser** på TigerBuilder-ørepropper, brug indbygget EQ og 10-bånds live-EQ med **SLEQ v2 Flash Save/Read** (bevares efter genstart) på Huilian, eller skift mellem indbyggede EQ-forudindstillinger på HR.
- **Delingskoder til Discord på én linje:** Eksportér en hvilken som helst EQ-kurve som en enkelt `AIRREPS-EQ1:...`-streng, du kan dele på AirReps Discord, eller indsæt en andens kode for straks at indlæse vedkommendes præcise 10 bånd.

Lige under equalizeren ligger det nulafhængige **Acoustic Sound Check & Audition Lab** — et Web Audio-studie, hvor du kan teste både EQ’en og din hardwares kvalitetskontrol:

- **Stereo- og balancekontrol (`L`, `L+R`, `R`, `L → C → R`):** Studietoner med hård panorering kontrollerer venstre/højre-retning, fokus i midten, og om begge drivere har samme lydstyrke.
- **Støjgenerator til ANC og tæthedskontrol:** Generér **Cabin Rumble** (lavpas-brun støj med en kabinetone på 95 Hz til ANC-test), **Cafe & Street** (varm lyserød støj formet efter omgivende tale til test af Transparency) og **White Noise** (til kontrol af øreproppernes tæthed og susen).
- **Driversweep fra 20 Hz til 20 kHz og frekvensmarkører:** Sweep gennem hele det hørbare område, eller tryk på hurtige toner (**40 Hz** subbas, **100 Hz** punch, **1 kHz** vokal, **4 kHz** nærvær, **10 kHz** luft) for at opdage raslen eller ubalance i driverne.
- **EQ-reference i loop i realtid:** Lyt til **Bass**, **Mids** og **Air** i et live-loop; forhåndsvisning med browser-EQ deaktiveres automatisk, når hardwaren er tilsluttet, så EQ’en ikke anvendes to gange.

![AirReps Studios 10-bånds parametriske EQ-forudindstillinger og Acoustic Sound Check Audition Lab](/images/airreps-studio/sound-check-lab.png)

### 3. Fuld funktionalitet for ANC, lyd, høreassistance, bevægelser og AirPods Max

AirReps Studio `v1.5.0` giver adgang til alle lavniveaukontroller i de tre ledsagerappøkosystemer — også indstillinger, som iOS skjuler eller ikke synkroniserer på kopier:

- **Støjkontrol, scener og styrkeskydeknapper:** Skift mellem ANC, Transparency, Adaptive og Off på alle tre chipsæt; vælg FlyCC **ANC-scener (`Traffic / Indoor / Meditation`)** og vindfølsomhed på TigerBuilder; justér **ANC / Adaptive / Wind** på Huilian; og indstil **skydeknapper for ANC- og Transparency-styrke** samt en **ANC-cyklusmaske med 4 tilstande** på HR.
- **Huilian-høreassistance og smart lyd:** Lås op for **3×3 høreassistance + separate skydeknapper L/R**, **Conversation Awareness**, **Personalized Volume** og **Loud Sound Reduction** via det oprindelige StarFun LFSR-håndtryk.
- **Spatial Audio, sensorer og AirPods Max-kontroller:** Kalibrér/synkronisér gyroskopet til rumlig lyd, justér **skydeknapper for følsomhed i øret L/R** (med nulstilling til 40 %), aktivér **Find My Buds**, og konfigurér **AirPods Max-kontroller** (retning for Digital Crown, ANC-knapcyklus og headsetstil) på TigerBuilder.
- **Stammeomlægning, opkaldskontroller og HR-ekstraindstillinger:** Tilpas trykfølsomhed og timing samt **opkaldskontrol (afslut opkald)** på TigerBuilder; omlæg stammer med den **kontekstbevidste stammeomlægning** på Huilian; og slå **trykfølsomhed pr. øreprop**, **Game Mode**, **Voice Wake**, **iOS Popup**, **In-Ear**, **Conversation Awareness** og **Head Gestures (nik/ryst for at besvare)** til eller fra på HR.

### 4. Reparation af identitet, live-opladningsringe, delbare QC-kort og Advanced Lab

Hvert tilsluttet par giver dig en komplet hardwareoversigt og et værktøjssæt til vedligeholdelse:

- **Kontrollér chipsæt, firmware og oplysninger om etuiet:** Bekræft præcis chip, firmwareversion (inklusive eksplicitte `.v1.5.0` ULTRA-revisionstags) og HR-oplysninger om hardware/etui med det samme — nyttigt lige efter levering, når du vil sikre dig, at du har modtaget den præcise model, du bestilte.
- **Reparation af Bluetooth-navne og serienumre for hver øreprop:** Ret forkerte Bluetooth-navne for venstre/højre i alle gemte poster på begge ørepropper, og undersøg eller skriv serienumre for etui, venstre og højre på TigerBuilder- og HR-versioner.
- **Live-opladningsringe og statusopdateringer:** Se opladningsringe for venstre øreprop, højre øreprop og etui samt passive statusopdateringer i realtid uden at afbryde lyden.
- **Delbare QC-kort:** Eksportér et overskueligt hardwarekontrolkort med chipsæt, firmware og status, som du kan dele på Reddit eller Discord, når du beder om en QC-kontrol.
- **Advanced Lab:** Avancerede brugere og udviklere får en **NVKEY-inspektør**, **firmwareudtrækker** og **live-pakkekonsol** til dybdegående diagnosticering.

## Sådan tilslutter du dine ørepropper (trin for trin)

AirReps Studio kræver **ingen softwareinstallation** på macOS, Windows eller Linux:

1. **Par dine ørepropper med computeren** i macOS’ Systemindstillinger, Windows’ Bluetooth-indstillinger eller Bluetooth-administratoren på Linux.
2. **Tag begge ørepropper ud af opladningsetuiet**, så venstre og højre forbliver forbundet og aktive.
3. **Luk eventuelle ledsagerapps til mobilen** (`FlyCC`, `StarFun` eller `BullSuper`) på telefonen — Bluetooth RFCOMM-styrekanaler tillader kun én appforbindelse ad gangen.
4. Åbn **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** i **Google Chrome** eller **Microsoft Edge** (desktopbrowsere med understøttelse af Web Serial Bluetooth RFCOMM og Web Bluetooth).
5. Klik på **Connect earbuds**, vælg dine parrede AirPods-kopier i browserens Bluetooth-portprompt, og vent et par sekunder, mens Studio identificerer chipsættet og indlæser dine aktuelle indstillinger. *(På macOS med et Huilian- eller **AB1562AE**-par, hvor RFCOMM ikke vises, skal du bruge **Connect via macOS Bridge** eller **Connect via BLE (Beta)**.)*

### Brug AirReps Studio på Android eller iPhone (uden computer)

- **Android (Chrome, Edge eller Brave):** Åbn **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** direkte på din Android-telefon, tag begge ørepropper ud af etuiet (luk først FlyCC / StarFun), og tryk på **Connect via BLE (Beta)**. TigerBuilder-ørepropper understøtter livekontroller, ANC, 10-bånds EQ, popup, Pro Live Tuning og BLE-firmwareopdateringer *(ca. 15–20 min. via BLE mod ca. 8 min. på desktop)*; Huilian understøtter BLE-kontroller/indstillinger.
- **iPhone / iPad (via Bluefy — eksperimentelt):** Apple blokerer Web Bluetooth i Safari og alle almindelige iOS-browsere. Hvis du ikke har en computer, kan du installere den gratis **[Bluefy – Web BLE Browser](https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055)** fra App Store, åbne `studio.airpodsreplicas.com` i Bluefy og trykke på **Connect via BLE (Beta)**. Hold skærmen vågen under flashning; desktopudgaven af Chrome/Edge er stadig hurtigst og mest pålidelig, når den er tilgængelig.

::: tip Har du ikke ørepropper ved hånden endnu? Prøv offlineværktøjerne og simulatorerne
**10-bånds Equalizer**, **Acoustic Sound Check Lab** og **Firmware catalog** fungerer i alle moderne browsere uden tilsluttet hardware. Du kan også udforske hele grænsefladen med de indbyggede hardwaresimulatorer allerede nu: [TigerBuilder-demo](https://studio.airpodsreplicas.com/?demo=tb), [Huilian-demo](https://studio.airpodsreplicas.com/?demo=huilian) eller [HR-demo](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Relaterede vejledninger

- Se alle ledsagerværktøjer til mobil og desktop under [Nyttige apps](/da/useful-apps).
- Har du brug for mobilappen til Airoha-modeller? Læs vores [vejledning til FlyCC-appen](/da/articles/flycc-app-guide).
- Bruger du et Huilian-par på Android eller iPhone? Læs vores [vejledning til StarFun-appen](/da/articles/starfun-app-guide).
- Læs de vigtigste regler for at undgå at ødelægge enheden i [Sådan opdaterer du firmwaren på falske AirPods sikkert](/da/articles/how-to-update-fake-airpods-firmware).
- Skal du kun slå iOS-forbindelseskortet eller serienummeret til eller fra? Se [Slå iOS-AirPods-popup til eller fra](/da/articles/airpods-popup-toggle).

## Ofte stillede spørgsmål

::: details Er AirReps Studio gratis og open source?
Ja. AirReps Studio er 100 % gratis open source-software med MIT-licens, vedligeholdt af AirReps-fællesskabet på [GitHub](https://github.com/airpodsreplicas/airreps-studio). Alt kører lokalt i din browser — ingen konti, ingen sporing og ingen firmwarefiler uploades til en server.
:::

::: details Fungerer AirReps Studio på Mac, Windows, Linux, Android og iPhone?
Ja. På **macOS, Windows og Linux** fungerer AirReps Studio i desktopversionerne af **Google Chrome**, **Microsoft Edge** eller **Brave** (Web Serial Bluetooth RFCOMM + valgfri macOS Bridge til Huilian / AB1562AE). På **Android** fungerer det direkte i **Chrome, Edge eller Brave** via **Web Bluetooth (BLE)** til TigerBuilder og Huilian (herunder BLE-firmwareflashning på TigerBuilder). På **iPhone / iPad** blokerer Apple Web Bluetooth i Safari, men hvis du ikke har en computer, kan du eksperimentelt åbne `studio.airpodsreplicas.com` i den gratis **[Bluefy – Web BLE Browser](https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055)** fra App Store. Offlineværktøjer (EQ-designer, Sound Check Lab og firmwarekatalog) fungerer i alle moderne browsere.
:::

::: details Erstatter AirReps Studio FlyCC, StarFun og BullSuper?
På desktop, ja — AirReps Studio `v1.5.0` matcher **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) og **BullSuper** (HR) fuldt ud i én samlet browsergrænseflade uden sideloading af APK’er. Alle indstillinger, du gemmer — inklusive EQ-kurver (4 TB-flashpladser og Huilian SLEQ v2 Flash Save), stammeomlægninger, ANC-scener/-skydeknapper, firmware og popup-status — gemmes direkte i øreproppernes interne hukommelse og følger med til iPhone, iPad, Android og Mac.
:::

::: details Tilføjer AirReps Studio v1.5.0 ægte Apple iCloud Connect til TigerBuilder-modeller?
Ja. Flashning af den medfølgende **`V310.1.865.10.ULTRA.v1.5.0`**-firmware (AirPods Pro 3 V7 TB) eller **`V310.1.705.59.ULTRA.v1.5.0`**-firmware (AirPods Pro 2 V5.3 TB) i AirReps Studio `v1.5.0` aktiverer **ægte Apple iCloud Connect (`MagicPairing CID 0x0030`)** med AES-SIV-kryptering, AWS-synkronisering mellem venstre/højre øreprop og BLE RPA-rotation — sammen med SHA-256-verifikation på øreproppen via `0x0431` og 15 % blidere, polstrede 48 kHz AirPods Pro-toner uden afklipning. På Pro 3 V7 TB indeholder `ULTRA v1.5.0` også Live Translation (med en iPhone, der er kompatibel med Apple Intelligence) og den gendannede iOS-parringspopup.
:::

::: details Kan AirReps Studio gendanne iOS-popup på AirPods Pro 3 V7 TB?
Ja. På **AirPods Pro 3 V7 TB** (TigerBuilder) kan du slå iOS-parringspopup til igen og gendanne serienummeret med ét klik i AirReps Studio eller flashe community-firmwaren **`V310.1.865.10.ULTRA.v1.5.0`** med **ægte Apple iCloud Connect**, **Live Translation** (på en iPhone, der er kompatibel med Apple Intelligence), 15 % blidere, polstrede 48 kHz AirPods Pro-toner, ingen susen i standby og gendannet iOS-popup — alt sammen direkte fra Chrome eller Edge uden en Android-telefon.
:::

::: details Er firmwareflashning af Huilian i AirReps Studio sikker?
Huilian `.up` OTA-flashning er mærket **Eksperimentel (bruges med omtanke)**, fordi StarFuns Huilian-protokol flasher én øreprop ad gangen i rækkefølge og indebærer større risiko for at ødelægge ørepropperne end TigerBuilder FOTA for begge ørepropper. AirReps Studio mindsker risikoen ved lokalt at verificere `CONFIG`, partitionstabeller, CRC-16 og SHA-256 og kontrollere, at begge ørepropper er ude af etuiet med mindst 40 % batteri, før flashknappen låses op — men du bør kun flashe verificerede `.up`-versioner til din præcise model og holde multipoint afbrudt.
:::

::: details Hvorfor registrerer AirReps Studio ikke mine AirPods-kopier?
Kontrollér først, at du bruger desktopversionen af **Chrome eller Edge**, at ørepropperne allerede er **parret** i computerens Bluetooth-indstillinger med **begge ørepropper ude af etuiet**, og at **FlyCC, StarFun eller BullSuper er lukket** på telefonen (kun én app kan have Bluetooth-styrekanalen ad gangen). På macOS med et **AB1562AE**-par kan du prøve **BLE GATT-reserveløsningen (Beta)**. Hvis Studio stadig ikke kan kommunikere med ørepropperne, bruger dit par sandsynligvis et billigt Jieli- eller Bluetrum-chipsæt i stedet for TigerBuilder-, Huilian- eller HR-chipsæt.
:::
