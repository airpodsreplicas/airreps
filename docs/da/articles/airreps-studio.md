---
title: 'AirReps Studio: Gratis browserapp til AirPods-replikaer'
description: 'Brug AirReps Studio v1.5.0 i Chrome eller Edge (Bluefy på iPhone) som et gratis alternativ til FlyCC, StarFun og BullSuper på PC, Mac, Android og iPhone — flash ULTRA v1.5.0 (fra en computer eller Android) for ægte Apple iCloud Connect på Pro 3 V7 TB og Pro 2 V5.3 TB, 10-bånds EQ og ANC.'
category: Brug af dine replikaer
order: 1
---
# AirReps Studio: Den gratis browserbaserede ledsagerapp til AirPods-kopier

![AirReps Studio — Dine AirReps, helt låst op](/images/airreps-studio/banner.png)

::: tip Start AirReps Studio v1.5.0 — Ægte Apple iCloud Connect til TigerBuilder, gratis og uden installation
Slip for sideloading af APK'er eller skift mellem separate mobilapps. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) opretter direkte forbindelse til **TigerBuilder (Airoha)**, **Huilian** og **HR** AirPods-kopier i **Chrome eller Edge** på Windows og Mac. På telefoner kører den i **Chrome** på Android og den gratis browser **Bluefy** på iPhone og iPad til TigerBuilder (Huilian på telefoner er ikke testet; HR-øretelefoner kræver en computer) — og giver **ægte Apple iCloud Connect (`MagicPairing CID 0x0030`)** til **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) og **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), helt lokalt i din browser med open source-kode på **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Åbn AirReps Studio →</a></p>

> **Kort svar:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) er en gratis, open source-webledsagerapp til **Windows, Mac, Linux, Android og iPhone/iPad** (Chrome eller Edge; Bluefy på iPhone), som på computer leverer **fuld funktionsparitet** med **FlyCC** (TigerBuilder), **StarFun** (Huilian) og **BullSuper** (HR) — uden installation. I **`v1.5.0`** introduceres **ægte Apple iCloud Connect (`MagicPairing CID 0x0030` med AES-SIV, AWS-synkronisering mellem venstre/højre øretelefon og BLE RPA-rotation)** til **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) og **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **SHA-256-verifikation på øretelefonen via `0x0431`**, **15 % blidere, polstrede AirPods Pro-toner ved 48 kHz uden afskæring**, eksplicitte **`.v1.5.0`-revisionstags** og en **BLE GATT-reservefunktion (Beta)** til macOS AB1562AE — sammen med vedvarende **10-bånds live-EQ**, **Acoustic Sound Check Lab**, ANC-scener og styrkeskydere, 3×3 høreassistance, AirPods Max-betjening, omtilknytning af stænger, hovedbevægelser, live-opladningsringe og gendannelse af iOS-popup/serienummer med ét klik.

I årevis har tilpasning af AirPods-kopier betydet, at man måtte jonglere med lukkede mobilværktøjer — FlyCC til TigerBuilder, StarFun til Huilian, BullSuper til HR — og have en Android-enhed til visse firmwarejusteringer eller rettelser af popups. **AirReps Studio** samler alle tre chipsætfamilier i ét hurtigt og gennemsigtigt webstudio, der kommunikerer direkte med dine parrede øretelefoner via Web Serial Bluetooth RFCOMM (plus en **BLE GATT-reservefunktion (Beta)** til macOS AB1562AE). Intet uploades til en server; alle protokolrammer, SHA-256-firmwarekontroller på øretelefonen via `0x0431` og lydtest køres lokalt i din browser.

<CommunityCta variant="apps" />

## Virker på alle platforme {#works-on-every-platform}

AirReps Studio kører i browseren, så der er intet, du skal installere. Vælg rækken for din enhed:

| Platform | Browser | Hvad virker | Bemærkninger |
| :--- | :--- | :--- | :--- |
| **Windows** | Chrome eller Edge | Alt: indstillinger, EQ, firmwareopdatering | Det mest pålidelige valg til firmwareopdatering. Linux fungerer på samme måde. |
| **Mac** | Chrome eller Edge | Alt: indstillinger, EQ, firmwareopdatering | Opretter forbindelse via browseren med Web Serial eller Bluetooth. Se [opret forbindelse på en computer](#on-a-computer-windows-mac-linux). |
| **Android** | Chrome | Indstillinger, EQ og firmwareopdatering (TigerBuilder) | Opretter forbindelse via Bluetooth LE. Opdateringen tager længere tid end på en computer. Huilian via BLE er ikke testet. HR-øretelefoner (BullSuper): brug en computer. |
| **iPhone / iPad** | [Bluefy](https://apps.apple.com/app/id1492822055) (gratis) | Forbindelse, EQ, ANC og betjening | Testet på AirPods Pro 3 V7 TB. Safari, Chrome og Firefox på iOS kan ikke oprette forbindelse. Se [trinnene til iPhone](#on-iphone-or-ipad). |

::: tip Skal du opdatere firmware? Brug en computer
Firmwareopdatering er mest pålidelig i Chrome eller Edge på Windows eller Mac. På iPhone kan du bruge Studio til indstillinger, EQ og ANC og opdatere firmwaren fra en computer.
:::

::: info Indbygget iPhone-app
Fællesskabet drøfter en indbygget iOS-port, og bidrag til arbejdet er velkomne. Du behøver ikke vente på den: Studio fungerer allerede på iPhone via Bluefy.
:::

## Nyt i AirReps Studio v1.5.0

- **Ægte Apple iCloud Connect (`MagicPairing CID 0x0030`):** Både **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) og **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) understøtter nu ægte Apple MagicPairing med **AES-SIV-kryptering**, **AWS-nøglesynkronisering mellem venstre/højre øretelefon** og **BLE RPA-rotation** — hvilket muliggør problemfrit skift mellem iPhone, iPad og Mac via iCloud Connect, samtidig med at Bluetooth-multipoint til 3 enheder bevares.
- **SHA-256-verifikation på øretelefonen via `0x0431`:** Verificerer den skrevne firmwarepartition direkte på øretelefonernes chip med RACE `0x0431` SHA-256, før genstarten gennemføres.
- **15 % blidere, polstrede AirPods Pro-toner ved 48 kHz uden afskæring:** Den medfølgende `ULTRA v1.5.0`-firmware bruger 15 % blødere, polstrede toner ved 48 kHz uden afskæring, så tonerne aldrig klipper eller afbrydes brat.
- **Eksplicitte `.v1.5.0`-revisionstags:** De medfølgende ULTRA-versioner har tydelige `.v1.5.0`-versionssuffikser (`V310.1.865.10.ULTRA.v1.5.0` og `V310.1.705.59.ULTRA.v1.5.0`), så du straks kan se, hvilken revision der er installeret på dine øretelefoner.
- **BLE GATT-reservefunktion (Beta) til macOS AB1562AE:** Opretter forbindelse til Airoha AB1562AE-modeller (som AirPods Pro 2 V5.2 TB eller AirPods Max V3 TB) via Web Bluetooth BLE GATT, når macOS ikke viser RFCOMM-serieforbindelsen.

## Understøttede chipsæt og erstattede ledsagerapps

AirReps Studio registrerer automatisk, hvilken chipsætprotokol dine øretelefoner bruger, og fungerer dermed som et ægte alt-i-ét-**alternativ til FlyCC på PC og Mac**, **webalternativ til StarFun** og **erstatning for HR BullSuper**:

| Chipsætfamilie | Erstattet mobilapp | Eksempler på kopimodeller | Protokol | Vigtige funktioner i AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/da/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY over SPP (+ BLE GATT-reservefunktion (Beta) på macOS AB1562AE) | Automatisk gennemførelse af FOTA på begge øretelefoner med SHA-256-verifikation via `0x0431` på øretelefonen, **`ULTRA v1.5.0`**-firmware (**ægte Apple iCloud Connect `MagicPairing CID 0x0030`** på Pro 3 V7 TB og Pro 2 V5.3 TB, Live Translation, gendannelse af popup og 15 % blidere polstrede toner ved 48 kHz), gendannelse af iOS-popup og serienummer med ét klik, 10-bånds live-PEQ (4 flash-pladser), ANC og FlyCC ANC-scener (`Traffic / Indoor / Meditation`), vindfølsomhed, kalibrering/synkronisering af rumlig gyro, Opkaldsstyring (Afslut opkald), skydere for følsomhed i øret L/R (med nulstilling til 40 %), trykfølsomhed og timing, AirPods Max-betjening (Digital Crown, ANC-knapcyklus, headsetstil), Find mine øretelefoner, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/da/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | LFSR-håndtryk, ANC / Adaptiv / Vind, Opmærksomhed på samtaler, Personlig lydstyrke, Reduktion af høje lyde, rumlig lyd, 3×3 høreassistance + separate L/R-skydere, indbygget EQ og 10-bånds live-EQ + **SLEQ v2 Flash Save/Read** (bevares efter genstart), kontekstafhængig omtilknytning af stænger, live-opladningsringe og statusopdateringer, eksperimentel `.up` OTA-firmwareopdatering *(brug med omtanke)* |
| **HR** (BullSuper Airoha-versioner) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, ældre HR-enheder | BullSuper AT over SPP `0x1101` | Fuld AT-over-SPP-paritet: ANC / Fra / Transparens / Adaptiv, skydere til styring af ANC og transparens, indbyggede EQ-forudindstillinger, omtilknytning af stænger + ANC-cyklusmaske med 4 tilstande, trykfølsomhed for hver øretelefon, Spiltilstand, stemmeaktivering, iOS-popup, øregenkendelse, Opmærksomhed på samtaler, hovedbevægelser (nik/ryst for at acceptere), skrivning af serienumre til etui/venstre/højre, live-opladningsringe, eksport af hardware-/etuioplysninger og QC-kort |

Hvis dine øretelefoner ikke reagerer på TigerBuilder-, Huilian- eller HR-protokoller, bruger de sandsynligvis en billig Jieli- eller Bluetrum-chip uden protokol til en ledsagerapp.

![AirReps Studios computergrænseflade til TigerBuilder-, Huilian- og HR-øretelefoner](/images/airreps-studio/studio-hero.png)

## Vigtige funktioner i AirReps Studio

### 1. Brugerdefineret firmware, ægte iCloud Connect og gendannelse af iOS-popup

Med AirReps Studio kan du **opdatere firmwaren på AirPods-kopier direkte i browseren** uden at sideloade upålidelige APK'er eller køre terminalkommandoer:

- **Automatisk gennemførelse af verificeret TigerBuilder / Airoha FOTA på begge øretelefoner:** Alle medfølgende officielle og fællesskabsudviklede versioner verificeres lokalt med SHA-256-kontrolsum, kontrolleres mod målchipsættet og bekræftes efter opdatering med **SHA-256-verifikation via `0x0431` på øretelefonen**, før opdateringen gennemføres — så venstre og højre øretelefon forbliver synkroniserede efter genstart.
- **Medfølgende `ULTRA v1.5.0`-firmware med ægte Apple iCloud Connect:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Tilføjer **ægte Apple iCloud Connect (`MagicPairing CID 0x0030` med AES-SIV, AWS-synkronisering mellem venstre/højre øretelefon og BLE RPA-rotation)**, **Live Translation** (med en iPhone, der er kompatibel med Apple Intelligence), **15 % blidere, polstrede AirPods Pro-toner ved 48 kHz uden afskæring**, **ingen hvilesusen** og den **oprindelige iOS-parringspopup gendannet** — med eksplicit `.v1.5.0`-revisionstag.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Tilføjer samme **ægte Apple iCloud Connect (`MagicPairing CID 0x0030`)**, **15 % blidere, polstrede AirPods Pro-toner ved 48 kHz uden afskæring** og eksplicitte `.v1.5.0`-revisionstags til TigerBuilder-versionen til Pro 2.
- **Slå iOS-popup til/fra og administrer serienumre med ét klik:** Vil du gendanne eller deaktivere det animerede iOS-forbindelseskort på en Pro 3 V7 TB uden at have en Android-telefon? Slå popup-flaget til eller fra, og gendan serienummeret med ét klik direkte i Studio (se også vores særskilte [vejledning til iOS-popup](/da/articles/airpods-popup-toggle)).
- **Eksperimentel Huilian `.up` OTA-firmwareopdatering (brug med omtanke):** Huilian-ejere kan slippe en StarFun `.up`-firmwarepakke direkte ind på fanen Firmware. AirReps Studio validerer `CONFIG`-headeren, partitionstabellen `FIRM`/`OTAP`, CRC-16/CCITT og SHA-256 lokalt og håndhæver derefter strenge kontroller før opdatering (begge øretelefoner skal være ude af etuiet og tilsluttet, batteriniveauet skal være **≥ 40 % og enhederne må ikke oplade**, og understøttelse af `C013` OTA skal være bekræftet) samt en udtrykkelig bekræftelse om **brug med omtanke** før opdateringen.

![AirReps Studios eksperimentelle StarFun .up OTA-firmwareværktøj til Huilian med sikkerhedskontroller før opdatering](/images/airreps-studio/huilian-ota.png)

::: warning Huilian OTA-firmwareopdatering indebærer større risiko end TigerBuilder FOTA
I modsætning til TigerBuilder-opdateringer med synkronisering af begge øretelefoner opdaterer StarFun Huilian-øretelefoner **én ad gangen i rækkefølge**: Når den første øretelefon er færdig og genstartet, opretter du forbindelse igen og opdaterer den anden med præcis det samme `.up`-billede (medmindre firmwaren understøtter synkronisering af begge). Deaktiver altid multipoint på andre telefoner, hold begge øretelefoner ude af etuiet, og opdater aldrig med en ubekræftet `.up`-fil. Læs [Sådan opdaterer du firmware på falske AirPods sikkert](/da/articles/how-to-update-fake-airpods-firmware), før du opdaterer noget chipsæt.
:::

### 2. 10-bånds live-parametrisk EQ og Acoustic Sound Check Lab

Mange kopier lyder fra start basdominerede eller lidt skarpe i det øvre mellemtoneområde. AirReps Studio giver dig en ægte **10-bånds parametrisk EQ i realtid**, der skriver direkte til øretelefonernes hardware-DSP, så din lydindstilling følger med øretelefonerne til iPhone, iPad, Android og Mac:

- **Kurve i realtid og udvalgte forudindstillinger:** Start med **Flad**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** eller **Warm & Smooth**, og træk derefter i et af de 10 bånd, mens musikken spiller.
- **Vedvarende hardware-EQ på alle 3 chipsæt:** Gem op til **4 brugerdefinerede PEQ-flashpladser** på TigerBuilder-øretelefoner, brug indbygget EQ og 10-bånds live-EQ med **SLEQ v2 Flash Save/Read** (bevares efter genstart) på Huilian, eller skift mellem HR's indbyggede EQ-forudindstillinger.
- **Delingskoder på én linje til Discord:** Eksportér enhver EQ-kurve som en enkelt `AIRREPS-EQ1:...`-streng, så du kan dele den på AirReps Discord, eller indsæt en andens kode for straks at indlæse præcis deres 10 bånd.

Direkte under equalizeren finder du det helt afhængighedsfrie **Acoustic Sound Check & Audition Lab** — et Web Audio-studie til test af både din EQ og din hardwares kvalitetskontrol:

- **Stereo- og balancekontrol (`L`, `L+R`, `R`, `L → C → R`):** Studietoner panoreret helt til venstre eller højre kontrollerer venstre/højre-orienteringen, centerfokus og om begge drivere har samme lydstyrke.
- **Støjgenerator til ANC- og pasformstest:** Generér **Kabinerumlen** (brun støj med lavpasfilter og en kabinebrummen på 95 Hz til ANC-test), **Café og gade** (varm lyserød støj formet efter omgivende tale til test af transparens) og **Hvid støj** (til kontrol af øreproppens tætning og susen).
- **Driversweep fra 20 Hz til 20 kHz og frekvensankre:** Fej gennem hele det hørbare frekvensområde, eller afspil hurtige toner (**40 Hz** subbas, **100 Hz** slagkraft, **1 kHz** vokal, **4 kHz** nærvær, **10 kHz** luft) for at finde raslen eller ubalance i en driver.
- **Live-EQ-referenceloop:** Lyt til **Bas**, **Mellemtone** og **Luft** i en live-loop; den valgfrie EQ-forhåndsvisning i browseren slås automatisk fra, når hardwaren er tilsluttet, så EQ'en ikke anvendes to gange.

![AirReps Studios 10-bånds parametriske EQ-forudindstillinger og Acoustic Sound Check Audition Lab](/images/airreps-studio/sound-check-lab.png)

### 3. Fuld paritet for ANC, lyd, høreassistance, bevægelser og AirPods Max

AirReps Studio `v1.5.0` giver adgang til alle lavniveauindstillinger på tværs af alle tre ledsagerapp-familier — herunder indstillinger, som iOS skjuler eller ikke synkroniserer på kopier:

- **Støjstyring, scener og styrkeskydere:** Skift mellem ANC, Transparens, Adaptiv og Fra på alle tre chipsæt; vælg FlyCC **ANC-scener (`Traffic / Indoor / Meditation`)** og vindfølsomhed på TigerBuilder; justér **ANC / Adaptiv / Vind** på Huilian; og finjustér **styrkeskydere for ANC og transparens** samt en **ANC-cyklusmaske med 4 tilstande** på HR.
- **Huilian-høreassistance og smart lyd:** Lås op for **3×3 høreassistance + separate L/R-skydere**, **Opmærksomhed på samtaler**, **Personlig lydstyrke** og **Reduktion af høje lyde** via det oprindelige StarFun LFSR-håndtryk.
- **Rumlig lyd, sensorer og AirPods Max-betjening:** Kalibrér/synkronisér gyroskopet til rumlig lyd, justér **skydere for følsomhed i øret L/R** (med nulstilling til 40 %), aktivér **Find mine øretelefoner**, og konfigurer **AirPods Max-betjening** (retning for Digital Crown, cyklus for ANC-knappen og headsetstil) på TigerBuilder.
- **Omtilknytning af stænger, opkaldsstyring og HR-ekstraindstillinger:** Tilpas trykfølsomhed og timing samt **Opkaldsstyring (Afslut opkald)** på TigerBuilder; tilknyt stænger på ny med **den kontekstafhængige omtilknytning af stænger** på Huilian; og slå **trykfølsomhed for hver øretelefon**, **Spiltilstand**, **stemmeaktivering**, **iOS-popup**, **øregenkendelse**, **Opmærksomhed på samtaler** og **hovedbevægelser (nik/ryst for at acceptere)** til eller fra på HR.

### 4. Reparation af identitet, live-opladningsringe, delbare QC-kort og avanceret laboratorium

Hvert tilsluttet par giver dig et komplet hardwareoverblik og et værktøjssæt til vedligeholdelse:

- **Bekræft chipsæt, firmware og etuioplysninger:** Kontrollér med det samme præcis chip, firmwareversion (herunder eksplicitte `.v1.5.0` ULTRA-revisionstags) og HR-hardware-/etuioplysninger — nyttigt lige efter levering, så du kan bekræfte, at du har modtaget den præcise model, du bestilte.
- **Reparation af Bluetooth-navne for hver øretelefon og serienumre:** Ret uoverensstemmende Bluetooth-navne for venstre/højre øretelefon i alle gemte registreringer på begge øretelefoner, og inspicér eller skriv serienumre for etui, venstre og højre på TigerBuilder- og HR-versioner.
- **Live-opladningsringe og statusopdateringer:** Se opladningsringe for venstre øretelefon, højre øretelefon og etui i realtid samt passive statusopdateringer uden at afbryde lyden.
- **Delbare QC-kort:** Eksportér et overskueligt hardwarekontrolkort med chipsæt, firmware og status, som du kan dele på Reddit eller Discord, når du beder om en kvalitetskontrol.
- **Avanceret laboratorium:** Erfarne brugere og udviklere får adgang til en **NVKEY-inspektør**, **firmwareudlæser** og **live-pakkekonsol** til dybdegående diagnosticering.

## Sådan opretter du forbindelse til dine øretelefoner (trin for trin)

AirReps Studio kræver **ingen softwareinstallation**. Følg trinnene for din enhed.

### På en computer (Windows, Mac, Linux) {#on-a-computer-windows-mac-linux}

1. **Par dine øretelefoner med din computer** i macOS' Systemindstillinger, Windows' Bluetooth-indstillinger eller din Linux-Bluetoothadministrator.
2. **Tag begge øretelefoner ud af opladningsetuiet**, så venstre og højre forbliver forbundet og aktive.
3. **Luk alle ledsagerapps på mobilen** (`FlyCC`, `StarFun` eller `BullSuper`) — Bluetooth RFCOMM-styrekanaler tillader kun én appforbindelse ad gangen.
4. Åbn **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** i **Google Chrome** eller **Microsoft Edge** (desktopbrowsere med understøttelse af Web Serial Bluetooth RFCOMM og Web Bluetooth).
5. Klik på **Tilslut øretelefoner**, vælg dine parrede AirPods-kopier i browserens Bluetooth-portprompt, og vent et par sekunder, mens Studio identificerer dit chipsæt og indlæser dine aktuelle indstillinger. *(Hvis RFCOMM ikke vises på macOS med et Huilian- eller **AB1562AE**-par, skal du bruge **Opret forbindelse via macOS Bridge** eller **Opret forbindelse via BLE (Beta)**.)*

### På Android

1. Åbn **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** i **Chrome** på din telefon.
2. Tag begge øretelefoner ud af etuiet, og luk FlyCC eller StarFun.
3. Tryk på **Opret forbindelse via BLE (Beta)**, og vælg dine øretelefoner på listen.

TigerBuilder-øretelefoner får live-betjening, ANC, EQ, iOS-popupknappen og firmwareopdateringer via Bluetooth LE. En firmwareopdatering via BLE tager omkring 15–20 minutter mod cirka 8 minutter på en computer. Huilian via BLE er ikke testet. Brug en computer til HR-øretelefoner (BullSuper).

### På iPhone eller iPad {#on-iphone-or-ipad}

Studio fungerer på iPhone og iPad i den gratis browser **[Bluefy](https://apps.apple.com/app/id1492822055)** via Bluetooth LE. Safari, Chrome og Firefox på iOS understøtter ikke Web Bluetooth og kan derfor ikke oprette forbindelse.

1. Installer **[Bluefy](https://apps.apple.com/app/id1492822055)** fra App Store.
2. Åbn **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** i Bluefy.
3. Tag øretelefonerne ud af etuiet.
4. Gå til iOS' **Indstillinger → Bluetooth**, tryk på **ⓘ** ud for dem, og vælg **Afbryd forbindelse**.
5. Lad eventuelle originale AirPods blive i deres etui.
6. Tryk på **Opret forbindelse via BLE (Beta)** i Studio, og vælg dine øretelefoner på listen. Ignorér højttalere (en Sonos-højttaler vises som "S24 … LE") og andre enheder.
7. Hvis der ikke vises noget, skal du lægge øretelefonerne tilbage i etuiet i 5 sekunder, tage dem ud og prøve igen.

Testet på AirPods Pro 3 V7 TB (TigerBuilder): forbindelse, EQ, ANC og betjening fungerer. Huilian via Bluetooth på iPhone er ikke testet. Brug en computer med Chrome eller Edge til HR-øretelefoner (BullSuper) og firmwareopdatering.

::: tip Har du ikke øretelefoner ved hånden endnu? Prøv offlineværktøjerne og simulatorerne
**10-bånds equalizer**, **Acoustic Sound Check Lab** og **firmwarekataloget** fungerer i enhver moderne browser uden hardwareforbindelse. Du kan også udforske hele grænsefladen med de indbyggede hardwaresimulatorer: [TigerBuilder-demo](https://studio.airpodsreplicas.com/?demo=tb), [Huilian-demo](https://studio.airpodsreplicas.com/?demo=huilian) eller [HR-demo](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Relaterede vejledninger

- Gennemse alle ledsagerværktøjer til mobil og computer under [Nyttige apps](/da/useful-apps).
- Har du brug for mobilappen til Airoha-modeller? Læs vores [FlyCC-appvejledning](/da/articles/flycc-app-guide).
- Bruger du et Huilian-par på Android eller iPhone? Læs vores [StarFun-appvejledning](/da/articles/starfun-app-guide).
- Læs de vigtige regler for at undgå at ødelægge enheden i [Sådan opdaterer du firmware på falske AirPods sikkert](/da/articles/how-to-update-fake-airpods-firmware).
- Skal du kun slå iOS-forbindelseskortet til eller fra eller ændre serienummeret? Se [Slå iOS-AirPods-popup til eller fra](/da/articles/airpods-popup-toggle).

## FAQ

::: details Er AirReps Studio gratis og open source?
Ja. AirReps Studio er 100 % gratis, MIT-licenseret open source-software, som vedligeholdes af AirReps-fællesskabet på [GitHub](https://github.com/airpodsreplicas/airreps-studio). Alt kører lokalt i din browser — ingen konti, ingen sporing, og ingen firmwarefiler uploades til en server.
:::

::: details Fungerer AirReps Studio på Mac, Windows, Linux, Android og iPhone?
Ja. På **Windows, Mac og Linux** skal du bruge **Chrome** eller **Edge**: alt fungerer, inklusive firmwareopdatering. På **Android** skal du bruge **Chrome**: forbindelsen går via Bluetooth LE, og indstillinger, EQ og firmwareopdatering fungerer. På **iPhone og iPad** skal du bruge den gratis browser **[Bluefy](https://apps.apple.com/app/id1492822055)**: forbindelse, EQ, ANC og betjening fungerer (testet på AirPods Pro 3 V7 TB). Safari, Chrome og Firefox på iOS kan ikke oprette forbindelse. HR-øretelefoner (BullSuper) kræver en computer på alle platforme, og på iPhone skal du også opdatere firmwaren fra en computer. EQ-designeren, Sound Check Lab og firmwarekataloget fungerer i enhver moderne browser. Se [Virker på alle platforme](#works-on-every-platform).
:::

::: details Erstatter AirReps Studio FlyCC, StarFun og BullSuper?
På computer, ja — AirReps Studio `v1.5.0` opnår fuld paritet med **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) og **BullSuper** (HR) i én samlet browsergrænseflade uden sideloading af APK'er. Alle indstillinger, du gemmer — herunder EQ-kurver (4 TB-flashpladser og Huilian SLEQ v2-flashlagring), omtilknytning af stænger, ANC-scener/skydere, firmware og popupstatus — lagres direkte i øretelefonernes interne hukommelse og følger med til iPhone, iPad, Android og Mac.
:::

::: details Tilføjer AirReps Studio v1.5.0 ægte Apple iCloud Connect til TigerBuilder-modeller?
Ja. Hvis du installerer den medfølgende firmware **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) eller **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) i AirReps Studio `v1.5.0`, aktiveres **ægte Apple iCloud Connect (`MagicPairing CID 0x0030`)** med AES-SIV-kryptering, AWS-synkronisering mellem venstre/højre øretelefon og BLE RPA-rotation — sammen med SHA-256-verifikation via `0x0431` på øretelefonen og 15 % blidere, polstrede AirPods Pro-toner ved 48 kHz uden afskæring. På Pro 3 V7 TB indeholder `ULTRA v1.5.0` også Live Translation (med en iPhone, der er kompatibel med Apple Intelligence) og den gendannede iOS-parringspopup.
:::

::: details Kan AirReps Studio gendanne iOS-popup'en på AirPods Pro 3 V7 TB?
Ja. På **AirPods Pro 3 V7 TB** (TigerBuilder) kan du slå iOS-parringspopup'en til igen og gendanne serienummeret med ét klik i AirReps Studio eller installere fællesskabets firmware **`V310.1.865.10.ULTRA.v1.5.0`** med **ægte Apple iCloud Connect**, **Live Translation** (på en iPhone, der er kompatibel med Apple Intelligence), 15 % blidere, polstrede AirPods Pro-toner ved 48 kHz, ingen hvilesusen og den gendannede iOS-popup — alt sammen direkte fra Chrome eller Edge uden brug af en Android-telefon.
:::

::: details Er Huilian-firmwareopdatering i AirReps Studio sikker?
Huilian `.up` OTA-firmwareopdatering er markeret som **Eksperimentel (brug med omtanke)**, fordi StarFuns Huilian-protokol opdaterer én øretelefon ad gangen i rækkefølge og indebærer større risiko for at ødelægge enheden end TigerBuilder FOTA, der opdaterer begge øretelefoner. AirReps Studio mindsker risikoen ved lokalt at verificere `CONFIG`, partitionstabeller, CRC-16 og SHA-256 og kontrollere, at begge øretelefoner er ude af etuiet og har mindst 40 % batteri, før opdateringsknappen låses op — men du bør kun installere verificerede `.up`-versioner, der er beregnet til netop din model, og holde multipoint afbrudt.
:::

::: details Hvorfor registrerer AirReps Studio ikke mine AirPods-kopier?
På iPhone skal du bruge Bluefy og følge [trinnene til iPhone](#on-iphone-or-ipad). På en computer skal du først kontrollere, at du bruger **Chrome eller Edge**, at øretelefonerne **allerede er parret** i computerens Bluetooth-indstillinger, at **begge øretelefoner er ude af etuiet**, og at **FlyCC, StarFun eller BullSuper er lukket** på telefonen (kun én app ad gangen kan bruge Bluetooth-styrekanalen). Hvis du bruger macOS med et **AB1562AE**-par, kan du prøve **BLE GATT-reservefunktionen (Beta)**. Hvis Studio stadig ikke kan kommunikere med øretelefonerne, bruger dit par sandsynligvis en billig Jieli- eller Bluetrum-chip i stedet for TigerBuilder-, Huilian- eller HR-chip.
:::
