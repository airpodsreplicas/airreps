---
title: "AirReps Studio: Gratis browser-app til AirPods-kopier"
description: "Brug AirReps Studio v1.5.0 i Chrome eller Edge som gratis alternativ til FlyCC, StarFun og BullSuper på PC og Mac — flash ULTRA v1.5.0 for ægte Apple iCloud Connect på Pro 3 V7 TB og Pro 2 V5.3 TB, 10-bånds EQ og ANC."
category: "Brug af dine kopier"
order: 1
---

# AirReps Studio: Den gratis browser-app til AirPods-replikaer

![AirReps Studio — Dine AirReps, fuldt låst op](/images/airreps-studio/banner.png)

::: tip Åbn AirReps Studio v1.5.0 — Ægte Apple iCloud Connect til TigerBuilder, gratis og uden installation
Slip for at sideload'e APK-filer eller skifte mellem forskellige mobilapps. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) opretter direkte forbindelse til **TigerBuilder (Airoha)**-, **Huilian**- og **HR**-AirPods-kopier i **Chrome eller Edge** på computeren — og giver **ægte Apple iCloud Connect (`MagicPairing CID 0x0030`)** til **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) og **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), 100 % lokalt i din browser med open-source kode på **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Åbn AirReps Studio →</a></p>

> **Kort svar:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) er en gratis, open-source webbrowser-app til **Mac, Windows og Linux** (Chrome eller Edge), der leverer **fuld funktionsparitet** med **FlyCC** (TigerBuilder), **StarFun** (Huilian) og **BullSuper** (HR) — helt uden installation. I **`v1.5.0`** introducerer den **ægte Apple iCloud Connect (`MagicPairing CID 0x0030` med AES-SIV, L/R-øretelefon AWS-synkronisering og BLE RPA-rotation)** til **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) og **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **on-bud `0x0431` SHA-256-verifikation**, **15 % blødere 48 kHz AirPods Pro-lyde uden afskæring**, tydelige **`.v1.5.0`-revisionstags** og **BLE GATT (Beta)-fallback** til macOS AB1562AE — sammen med permanent **10-bånds live-EQ**, **Acoustic Sound Check Lab**, ANC-scener og styrkeskydere, 3×3 hørehjælp, AirPods Max-kontroller, stang-remappere, hovedbevægelser, live opladningsringe og ét-kliks gendannelse af iOS pop op og serienummer.

Tidligere krævede justering af AirPods-kopier lukkede mobilapps — FlyCC til TigerBuilder, StarFun til Huilian og BullSuper til HR — og ofte en Android-telefon for at gendanne iOS pop op-vinduet efter en opdatering. **AirReps Studio** samler alle tre chipsæt-familier i ét hurtigt desktop-studie, der kommunikerer direkte med dine parrede øretelefoner via Web Serial Bluetooth RFCOMM (plus **BLE GATT (Beta)-fallback** til macOS AB1562AE). Intet uploades til nogen server; alle protokolrammer, on-bud `0x0431` SHA-256-tjek og lydtests kører lokalt i din browser.

<CommunityCta variant="apps" />

## Nyheder i AirReps Studio v1.5.0

- **Ægte Apple iCloud Connect (`MagicPairing CID 0x0030`):** Både **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) og **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) understøtter nu ægte Apple MagicPairing med **AES-SIV-kryptering**, **L/R-øretelefon AWS-nøglesynkronisering** og **BLE RPA-rotation** — problemfrit iCloud Connect-skift mellem iPhone, iPad og Mac samtidig med 3-enheds Bluetooth-multipoint.
- **On-bud `0x0431` SHA-256-verifikation:** Bekræfter den skrevne firmwarepartition direkte på øretelefonernes chip via RACE `0x0431` SHA-256 før genstart og commit.
- **15 % blødere 48 kHz AirPods Pro-lyde uden afskæring:** Medfølgende `ULTRA v1.5.0`-firmware har 15 % mildere og korrekt polstrede 48 kHz-lyde uden brat afklipning.
- **Tydelige `.v1.5.0`-revisionstags:** Medfølgende ULTRA-builds bærer klare `.v1.5.0`-versionsnavne (`V310.1.865.10.ULTRA.v1.5.0` og `V310.1.705.59.ULTRA.v1.5.0`), så du straks kan se den installerede revision.
- **BLE GATT (Beta)-fallback til macOS AB1562AE:** Opretter forbindelse til Airoha AB1562AE-modeller (som Pro 2 V5.2 TB eller AirPods Max V3 TB) via Web Bluetooth BLE GATT, når macOS RFCOMM ikke vises.

## Understøttede chipsæt og erstattede apps

AirReps Studio genkender automatisk, hvilken protokol dine øretelefoner bruger, og fungerer som et komplet **FlyCC-alternativ til PC og Mac**, **StarFun-webalternativ** og **HR BullSuper-erstatning**:

| Chipsæt-familie | Erstatter mobilapp | Eksempler på modeller | Protokol | Vigtigste funktioner i AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/da/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY over SPP (+ BLE GATT Beta-fallback på macOS AB1562AE) | Auto-commit dual-bud FOTA med on-bud `0x0431` SHA-256-verifikation, **`ULTRA v1.5.0`**-firmware (**ægte Apple iCloud Connect `MagicPairing CID 0x0030`** på Pro 3 V7 TB og Pro 2 V5.3 TB, Live Translation, pop op-gendannelse og 15 % blødere 48 kHz-lyde), ét-kliks gendannelse af iOS pop op og serienummer, 10-bånds live PEQ (4 flash-pladser), ANC og FlyCC ANC-scener (`Traffic / Indoor / Meditation`), vindfølsomhed, gyro-kalibrering/synk, opkaldsstyring (Afslut opkald), L/R-skydere til in-ear-følsomhed (40 % nulstilling), trykfølsomhed og timing, AirPods Max-kontroller, Find My Buds, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/da/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | LFSR-håndtryk, ANC / Adaptiv / Vind, Samtaleopmærksomhed, Tilpasset lydstyrke, Reduktion af høje lyde, Rumlig lyd, 3×3 hørehjælp + opdelte L/R-skydere, indbygget og 10-bånds live-EQ + **SLEQ v2 flashlagring/læsning** (bevares efter genstart), kontekstafhængig stang-remapper, live opladningsringe og status-pushes, eksperimentel `.up` OTA-flashing *(På eget ansvar)* |
| **HR** (BullSuper Airoha-builds) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, ældre HR-modeller | BullSuper AT over SPP `0x1101` | Fuld AT-over-SPP-paritet: ANC / Fra / Transparens / Adaptiv, styrkeskydere til ANC og Transparens, indbyggede EQ-forudindstillinger, stang-remapper + 4-tilstands ANC-cyklusmaske, trykfølsomhed pr. øretelefon, spiltilstand, stemmeaktivering, iOS pop op, In-Ear, Samtaleopmærksomhed, Hovedbevægelser (nik/ryst besvar), skrivning af etui/venstre/højre serienumre, live opladningsringe, hardware-/etui-metadata og eksport af QC-kort |

Hvis dine øretelefoner ikke svarer på TigerBuilder-, Huilian- eller HR-protokollerne, bruger de sandsynligvis en Jieli- eller Bluetrum-budgetchip uden ledsagerapp-protokol.

![AirReps Studio desktop-brugerflade til TigerBuilder, Huilian og HR-øretelefoner](/images/airreps-studio/studio-hero.png)

## Nøglefunktioner i AirReps Studio

### 1. Brugerdefineret firmware, ægte iCloud Connect og gendannelse af iOS pop op

Med AirReps Studio kan du **opdatere firmware på AirPods-kopier direkte i browseren** uden at installere ukendte APK'er eller køre terminalkommandoer:

- **Auto-commit dual-bud verificeret TigerBuilder / Airoha FOTA:** Hver medfølgende firmware kontrolleres lokalt med SHA-256-tjeksum, chip-ID og bekræftes efter skrivning med **on-bud `0x0431` SHA-256-verifikation** før commit, så venstre og højre øretelefon holdes synkroniserede ved genstart.
- **Medfølgende `ULTRA v1.5.0`-firmware med ægte Apple iCloud Connect:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Tilføjer **ægte Apple iCloud Connect (`MagicPairing CID 0x0030` med AES-SIV, L/R AWS-synkronisering og BLE RPA-rotation)**, **Live Translation** (på en Apple Intelligence-kompatibel iPhone), **15 % blødere 48 kHz AirPods Pro-lyde uden afskæring**, **nul tomgangssusen** og **gendannet iOS pop op** — med tydeligt `.v1.5.0`-revisionstag.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Giver den samme **ægte Apple iCloud Connect (`MagicPairing CID 0x0030`)**, **15 % blødere 48 kHz AirPods Pro-lyde uden afskæring** og tydeligt `.v1.5.0`-tag til topmodellen Pro 2 V5.3 TB.
- **iOS pop op-skift og serienummer med ét klik:** Vil du gendanne eller slå iOS-forbindelseskortet fra på Pro 3 V7 TB uden en Android-telefon? Slå pop op-flaget til/fra og gendan dit serienummer med ét klik direkte i Studio (se også vores [iOS pop op-guide](/da/articles/airpods-popup-toggle)).
- **Eksperimentel Huilian `.up` OTA-flashing (På eget ansvar):** Huilian-ejere kan trække en StarFun `.up`-fil ind i Firmware-fanen. AirReps Studio tjekker lokalt `CONFIG`-header, `FIRM`/`OTAP`-partitionstabel, CRC-16/CCITT og SHA-256 og kræver beståede sikkerhedstjek (begge øretelefoner ude af etuiet og forbundet, batteri **≥ 40 % og ikke under opladning**, samt bekræftet `C013` OTA-understøttelse) samt en udtrykkelig **Discretion Advised**-bekræftelse før start.

![AirReps Studio eksperimentel Huilian StarFun .up OTA-firmware-flasher med sikkerhedstjek](/images/airreps-studio/huilian-ota.png)

::: warning Huilian OTA-flashing indebærer højere risiko end TigerBuilder FOTA
I modsætning til TigerBuilders synkrone opdatering flasher StarFun Huilian-øretelefoner **én øretelefon ad gangen**: Når den første er færdig og genstarter, skal du tilslutte igen og flashe den anden øretelefon med præcis den samme `.up`-fil (medmindre din firmware understøtter dual-sync). Slå altid multipoint fra på andre telefoner, hold begge øretelefoner ude af etuiet, og læs [Sådan opdaterer du firmware på falske AirPods](/da/articles/how-to-update-fake-airpods-firmware), før du opdaterer.
:::

### 2. 10-bånds live parametrisk EQ og Acoustic Sound Check Lab

Mange replikaer leveres med for kraftig bas eller skarp øvre mellemtone fra fabrikken. AirReps Studio giver dig en **10-bånds parametrisk EQ i realtid**, som gemmes direkte i øretelefonernes hardware-DSP, så lyden følger med til iPhone, iPad, Android og Mac:

- **Realtidskurve og færdige profiler:** Start fra **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** eller **Warm & Smooth**, og justér alle 10 bånd, mens musikken spiller.
- **Permanent hardware-EQ på tværs af alle 3 chipsæt:** Gem op til **4 brugerdefinerede PEQ-flashpladser** på TigerBuilder-øretelefoner, brug indbygget og 10-bånds live-EQ med **SLEQ v2 flashlagring/læsning** (bevares efter genstart) på Huilian, eller skift mellem indbyggede EQ-forudindstillinger på HR.
- **Delingskoder på én linje til Discord:** Eksportér din EQ-kurve som én `AIRREPS-EQ1:...`-tekststreng til AirReps Discord, eller indsæt andres kode for at indlæse deres præcise indstilling med det samme.

Lige under equalizeren finder du **Acoustic Sound Check & Audition Lab** — et indbygget Web Audio-lydstudie til både EQ-test og hardware-kvalitetskontrol (QC):

- **Stereo- og balancetjek (`L`, `L+R`, `R`, `L → C → R`):** Hårdt panorerede studielyde kontrollerer venstre/højre-orientering, centerfokus og om begge drivere spiller lige højt.
- **ANC- og forseglingstest med støjgenerator:** Afspil **Cabin Rumble** (lavpas brun støj med 95 Hz kabinebrummen til ANC-test), **Cafe & Street** (varm pink støj omkring talebåndet til Transparens) og **White Noise** (til øreprop-forsegling og susen).
- **20 Hz–20 kHz driver-sweep og frekvenstoner:** Kør et fuldt frekvens-sweep eller tryk på faste toner (**40 Hz** Sub-bas, **100 Hz** Punch, **1 kHz** Vokal, **4 kHz** Nærvær, **10 kHz** Luft) for at opdage raslen eller ubalance.
- **Live EQ Reference Loop:** Lyt til **Bass**, **Mids** og **Air** i loop; forhåndsvisning i browseren slås automatisk fra, når hardware er tilsluttet, så EQ ikke lægges på dobbelt.

![AirReps Studio 10-bånds parametrisk EQ og Acoustic Sound Check Audition Lab](/images/airreps-studio/sound-check-lab.png)

### 3. Fuld paritet for ANC, lyd, hørehjælp, bevægelser og AirPods Max

AirReps Studio `v1.5.0` giver adgang til samtlige chip-indstillinger på tværs af alle tre ledsager-økosystemer — inkl. indstillinger, som iOS skjuler eller ikke synkroniserer på kopier:

- **Støjreduktion, scener og styrkeskydere:** Skift mellem ANC, Transparens, Adaptiv og Fra på alle tre chipsæt; vælg FlyCC **ANC-scener (`Traffic / Indoor / Meditation`)** og vindfølsomhed på TigerBuilder; juster **ANC / Adaptiv / Vind** på Huilian; og finjuster **styrkeskydere til ANC og Transparens** samt en **4-tilstands ANC-cyklusmaske** på HR.
- **Huilian hørehjælp og smart lyd:** Lås op for **3×3 hørehjælp + opdelte L/R-skydere**, **Samtaleopmærksomhed**, **Tilpasset lydstyrke** og **Reduktion af høje lyde** over det indbyggede StarFun LFSR-håndtryk.
- **Rumlig lyd, sensorer og AirPods Max-kontroller:** Kalibrér/synkronisér gyroskopet til rumlig lyd, juster **L/R-skydere til in-ear-følsomhed** (med 40 % nulstilling), start **Find My Buds**, og konfigurér **AirPods Max-kontroller** (Digital Crown-retning, ANC-knapcyklus og Headset Style) på TigerBuilder.
- **Stang-remappere, opkaldsstyring og HR-ekstrafunktioner:** Tilpas trykfølsomhed og timing samt **Opkaldsstyring (Afslut opkald)** på TigerBuilder; omlæg stilk-knapper med den **kontekstafhængige stang-remapper** på Huilian; og styr **trykfølsomhed pr. øretelefon**, **spiltilstand**, **stemmeaktivering**, **iOS pop op**, **In-Ear**, **Samtaleopmærksomhed** og **Hovedbevægelser (nik/ryst besvar)** på HR.

### 4. Identitetsreparation, live opladningsringe, delbare QC-kort og Advanced Lab

Hvert tilsluttet sæt får komplet hardware-aflæsning og vedligeholdelsesværktøjer:

- **Verificér chipsæt, firmware og etui-metadata:** Bekræft præcis, hvilken chip, firmwareversion og HR hardware-/etui-metadata der sidder i dine øretelefoner — ideelt lige når pakken ankommer.
- **Reparation af Bluetooth-navn og serienumre:** Ret uoverensstemmende venstre/højre Bluetooth-navne i alle gemte poster på begge øretelefoner, og aflæs eller skriv serienumre for etui, venstre og højre på TigerBuilder- og HR-modeller.
- **Live opladningsringe og status-pushes:** Følg realtids opladningsringe for venstre, højre og etui samt passive status-pushes uden at afbryde musikken.
- **Delbare QC-kort:** Eksportér et overskueligt hardware-kort med chipsæt, firmware og status til deling på Reddit eller Discord.
- **Advanced Lab:** Avancerede brugere får **NVKEY-inspektør**, **firmware-dumper** og **live pakkekonsol** til dyb fejlsøgning.

## Sådan forbinder du dine øretelefoner (trin for trin)

AirReps Studio kræver **ingen installation** på macOS, Windows eller Linux:

1. **Par dine øretelefoner med din computer** i macOS Systemindstillinger, Windows Bluetooth-indstillinger eller Linux Bluetooth.
2. **Tag begge øretelefoner ud af opladningsetuiet**, så venstre og højre forbliver forbundet.
3. **Luk alle mobil-ledsagerapps** (`FlyCC`, `StarFun` eller `BullSuper`) på din telefon — Bluetooth RFCOMM-kontrolkanalen tillader kun én app ad gangen.
4. Åbn **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** i **Google Chrome** eller **Microsoft Edge** (desktop-browsere med Web Serial Bluetooth RFCOMM).
5. Klik på **Connect earbuds**, vælg dine parrede AirPods-kopier i browserens Bluetooth-vindue, og vent et par sekunder, mens Studio genkender din chip og indlæser indstillingerne. *(På macOS med en **AB1562AE**-model, hvor RFCOMM ikke vises, kan du bruge **BLE GATT (Beta)**-fallback.)*

::: tip Ingen øretelefoner ved hånden endnu? Prøv offline-værktøjer og demoer
**10-bånds equalizeren**, **Acoustic Sound Check Lab** og **firmwarekataloget** fungerer i enhver moderne browser uden tilsluttet hardware. Du kan også udforske hele brugerfladen nu med de indbyggede simulatorer: [TigerBuilder-demo](https://studio.airpodsreplicas.com/?demo=tb), [Huilian-demo](https://studio.airpodsreplicas.com/?demo=huilian) eller [HR-demo](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Relaterede vejledninger

- Se alle mobil- og desktop-apps i [Nyttige apps](/da/useful-apps).
- Brug for mobilappen til Airoha-modeller? Læs vores [FlyCC App-guide](/da/articles/flycc-app-guide).
- Bruger du Huilian på Android eller iPhone? Læs vores [StarFun App-guide](/da/articles/starfun-app-guide).
- Læs de vigtigste sikkerhedsregler i [Sådan opdaterer du firmware på falske AirPods](/da/articles/how-to-update-fake-airpods-firmware).
- Vil du kun ændre iOS pop op eller serienummer? Se [Slå iOS AirPods pop op-vinduet til eller fra](/da/articles/airpods-popup-toggle).

## Ofte stillede spørgsmål

::: details Er AirReps Studio gratis og open-source?
Ja. AirReps Studio er 100 % gratis open-source software under MIT-licens, vedligeholdt af AirReps-fællesskabet på [GitHub](https://github.com/airpodsreplicas/airreps-studio). Alt kører lokalt i din browser — ingen konto, ingen sporing, og ingen firmwarefiler uploades til nogen server.
:::

::: details Virker AirReps Studio på Mac, Windows og Linux?
Ja. AirReps Studio virker på **macOS, Windows og Linux** i desktop-udgaven af **Google Chrome** eller **Microsoft Edge** (som understøtter Web Serial over Bluetooth RFCOMM, plus **BLE GATT (Beta)-fallback** til macOS AB1562AE). Safari, Firefox og mobilbrowsere understøtter endnu ikke Bluetooth RFCOMM, men offline-værktøjerne som EQ, Sound Check Lab og firmwarekataloget virker i alle moderne browsere.
:::

::: details Erstatter AirReps Studio FlyCC, StarFun og BullSuper?
På computeren, ja — AirReps Studio `v1.5.0` opnår fuld paritet med **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) og **BullSuper** (HR) i én samlet browser-brugerflade uden APK-installation. Alle ændringer du gemmer — inkl. EQ-kurver (4 TB-flashpladser og Huilian SLEQ v2-flashlagring), stang-remaps, ANC-scener/skydere, firmware og pop op-status — lagres direkte i øretelefonernes interne hukommelse og følger med til iPhone, iPad, Android og Mac.
:::

::: details Tilføjer AirReps Studio v1.5.0 ægte Apple iCloud Connect til TigerBuilder-modeller?
Ja. Flashing af den medfølgende **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) eller **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) i AirReps Studio `v1.5.0` aktiverer **ægte Apple iCloud Connect (`MagicPairing CID 0x0030`)** med AES-SIV-kryptering, L/R AWS-synkronisering og BLE RPA-rotation — sammen med on-bud `0x0431` SHA-256-verifikation og 15 % blødere 48 kHz AirPods Pro-lyde uden afskæring. På Pro 3 V7 TB inkluderer `ULTRA v1.5.0` også Live Translation og gendannet iOS pop op.
:::

::: details Kan AirReps Studio gendanne iOS pop op på AirPods Pro 3 V7 TB?
Ja. På **AirPods Pro 3 V7 TB** (TigerBuilder) kan AirReps Studio slå iOS pop op-vinduet til igen og gendanne serienummeret med ét klik, eller flashe fællesskabets **`V310.1.865.10.ULTRA.v1.5.0`**-firmware med **ægte Apple iCloud Connect**, **Live Translation** (på en Apple Intelligence-kompatibel iPhone), 15 % blødere 48 kHz AirPods Pro-lyde, nul tomgangssusen og gendannet iOS pop op — direkte i Chrome eller Edge uden brug af en Android-telefon.
:::

::: details Er Huilian firmware-flashing i AirReps Studio sikkert?
Huilian `.up` OTA-flashing er markeret som **Eksperimentel (På eget ansvar)**, fordi StarFuns Huilian-protokol flasher én øretelefon ad gangen og har højere risiko for bricking end dual-bud TigerBuilder FOTA. AirReps Studio reducerer risikoen ved lokalt at tjekke `CONFIG`, partitionstabeller, CRC-16 og SHA-256 samt kræve begge øretelefoner ude af etuiet med mindst 40 % batteri, før knappen låses op — men flash kun verificerede `.up`-filer til din præcise model, og afbryd multipoint først.
:::

::: details Hvorfor finder AirReps Studio ikke mine AirPods-kopier?
Kontrollér først, at du bruger **Chrome eller Edge** på computeren, at øretelefonerne **allerede er parret** i computerens Bluetooth-indstillinger med **begge øretelefoner ude af etuiet**, og at **FlyCC, StarFun eller BullSuper er lukket** på din telefon (kun én app kan bruge Bluetooth-kontrolkanalen ad gangen). Hvis Studio stadig ikke kan oprette forbindelse, har dit sæt sandsynligvis en Jieli- eller Bluetrum-budgetchip frem for TigerBuilder, Huilian eller HR.
:::
