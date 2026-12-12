---
title: "AirReps Studio: Gratis browser-app til AirPods-kopier"
description: "Brug AirReps Studio i Chrome eller Edge som gratis alternativ til FlyCC, StarFun og BullSuper på PC og Mac — Ultra-firmware, iOS pop op, 10-bånds EQ og ANC."
category: "Brug af dine kopier"
order: 1
---

# AirReps Studio: Den gratis browser-app til AirPods-replikaer

![AirReps Studio — Dine AirReps, fuldt låst op](/images/airreps-studio/banner.png)

::: tip Åbn AirReps Studio — Gratis, open-source og uden installation
Slip for at sideload'e APK-filer eller skifte mellem forskellige mobilapps. **[AirReps Studio](https://studio.airpodsreplicas.com)** opretter direkte forbindelse til **TigerBuilder (Airoha)**-, **Huilian**- og **HR**-AirPods-kopier i **Chrome eller Edge** på computeren — 100 % lokalt i din browser med open-source kode på **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Åbn AirReps Studio →</a></p>

> **Kort svar:** **AirReps Studio** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) er en gratis, open-source webbrowser-app til **Mac, Windows og Linux** (Chrome eller Edge), der erstatter **FlyCC**, **StarFun** og **BullSuper** uden installation. Brug den til at opdatere firmware på AirPods-kopier direkte i browseren (herunder **`V310.1.865.10.ULTRA`** med 48 kHz AirPods Pro-lyde og gendannet iOS pop op), finjustere en **10-bånds live parametrisk EQ**, teste enhederne i **Acoustic Sound Check Lab** og styre ANC, rumlig lyd, hørehjælp, stilk-bevægelser og serienumre.

Tidligere krævede justering af AirPods-kopier lukkede mobilapps — FlyCC til TigerBuilder, StarFun til Huilian og BullSuper til HR — og ofte en Android-telefon for at gendanne iOS pop op-vinduet efter en opdatering. **AirReps Studio** samler alle tre chipsæt-familier i ét hurtigt desktop-studie, der kommunikerer direkte med dine parrede øretelefoner via Web Serial Bluetooth RFCOMM. Intet uploades til nogen server; alle protokolrammer, SHA-256-tjek og lydtests kører lokalt i din browser.

<CommunityCta variant="apps" />

## Understøttede chipsæt og erstattede apps

AirReps Studio genkender automatisk, hvilken protokol dine øretelefoner bruger, og fungerer som et komplet **FlyCC-alternativ til PC og Mac**, **StarFun-webalternativ** og **HR BullSuper-erstatning**:

| Chipsæt-familie | Erstatter mobilapp | Eksempler på modeller | Protokol | Vigtigste funktioner i AirReps Studio |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/da/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY over SPP | Dual-bud verificeret FOTA-opdatering, **`ULTRA`**-firmware, gendannelse af iOS pop op, 10-bånds live PEQ (4 DSP-pladser), ANC og vindfiltre, gyro-synk til rumlig lyd, bevægelser, navne-reparation, NVKEY Advanced Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/da/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | ANC og rumlig lyd, hørehjælp og tilpasset transparens, indbygget og brugerdefineret 10-bånds EQ, enhedsinfo, eksperimentel `.up` OTA-flashing *(På eget ansvar)* |
| **HR** (BullSuper Airoha-builds) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, ældre HR-modeller | BullSuper AT over SPP `0x1101` | ANC-tilstande, bæresensorer, live batteristatus, skrivning af etui/venstre/højre serienumre, verificeret QC-kort |

Hvis dine øretelefoner ikke svarer på TigerBuilder-, Huilian- eller HR-protokollerne, bruger de sandsynligvis en Jieli- eller Bluetrum-budgetchip uden ledsagerapp-protokol.

![AirReps Studio desktop-brugerflade til TigerBuilder, Huilian og HR-øretelefoner](/images/airreps-studio/studio-hero.png)

## Nøglefunktioner i AirReps Studio

### 1. Brugerdefineret firmware og gendannelse af iOS pop op

Med AirReps Studio kan du **opdatere firmware på AirPods-kopier direkte i browseren** uden at installere ukendte APK'er eller køre terminalkommandoer:

- **Dual-bud verificeret TigerBuilder / Airoha FOTA:** Hver medfølgende officiel og fællesskabs-firmware kontrolleres lokalt med **SHA-256-tjeksum** og chip-ID, før noget flash-lager slettes, så venstre og højre øretelefon holdes synkroniserede.
- **Medfølgende `V310.1.865.10.ULTRA`-firmware:** Til **AirPods Pro 3 V7 TB** indeholder AirReps Studio fællesskabets **Ultra**-firmware med skarpe **48 kHz AirPods Pro-lyde**, **nul tomgangssusen** og **gendannet iOS pop op** — løsningen på problemet, hvor almindelige FlyCC-opdateringer skjuler iOS pop op og sletter serienummeret.
- **iOS pop op-skift og serienummer med ét klik:** Vil du gendanne eller slå iOS-forbindelseskortet fra på Pro 3 V7 TB uden en Android-telefon? Slå pop op-flaget til/fra og indtast dit serienummer direkte i Studio (se også vores engelske [iOS pop op-guide](/articles/airpods-popup-toggle)).
- **Eksperimentel Huilian `.up` OTA-flashing (På eget ansvar):** Huilian-ejere kan trække en StarFun `.up`-fil ind i Firmware-fanen. AirReps Studio tjekker lokalt `CONFIG`-header, `FIRM`/`OTAP`-partitionstabel, CRC-16/CCITT og SHA-256 og kræver beståede sikkerhedstjek (begge øretelefoner ude af etuiet og forbundet, batteri **≥ 40 % og ikke under opladning**, samt bekræftet `C013` OTA-understøttelse) samt en udtrykkelig **Discretion Advised**-bekræftelse før start.

![AirReps Studio eksperimentel Huilian StarFun .up OTA-firmware-flasher med sikkerhedstjek](/images/airreps-studio/huilian-ota.png)

::: warning Huilian OTA-flashing indebærer højere risiko end TigerBuilder FOTA
I modsætning til TigerBuilders synkrone opdatering flasher StarFun Huilian-øretelefoner **én øretelefon ad gangen**: Når den første er færdig og genstarter, skal du tilslutte igen og flashe den anden øretelefon med præcis den samme `.up`-fil (medmindre din firmware understøtter dual-sync). Slå altid multipoint fra på andre telefoner, hold begge øretelefoner ude af etuiet, og læs [Sådan opdaterer du firmware på falske AirPods](/da/articles/how-to-update-fake-airpods-firmware), før du opdaterer.
:::

### 2. 10-bånds live parametrisk EQ og Acoustic Sound Check Lab

Mange replikaer leveres med for kraftig bas eller skarp øvre mellemtone fra fabrikken. AirReps Studio giver dig en **10-bånds parametrisk EQ i realtid**, som gemmes direkte i øretelefonernes hardware-DSP, så lyden følger med til iPhone, iPad, Android og Mac:

- **Realtidskurve og færdige profiler:** Start fra **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** eller **Warm & Smooth**, og justér alle 10 bånd, mens musikken spiller.
- **4 hardware-pladser og Huilian EQ:** Gem flere profiler direkte på TigerBuilder-øretelefoner, eller styr indbyggede og brugerdefinerede 10-bånds kurver på Huilian.
- **Delingskoder på én linje til Discord:** Eksportér din EQ-kurve som én `AIRREPS-EQ1:...`-tekststreng til AirReps Discord, eller indsæt andres kode for at indlæse deres præcise indstilling med det samme.

Lige under equalizeren finder du **Acoustic Sound Check & Audition Lab** — et indbygget Web Audio-lydstudie til både EQ-test og hardware-kvalitetskontrol (QC):

- **Stereo- og balancetjek (`L`, `L+R`, `R`, `L → C → R`):** Hårdt panorerede studielyde kontrollerer venstre/højre-orientering, centerfokus og om begge drivere spiller lige højt.
- **ANC- og forseglingstest med støjgenerator:** Afspil **Cabin Rumble** (lavpas brun støj med 95 Hz kabinebrummen til ANC-test), **Cafe & Street** (varm pink støj omkring talebåndet til Transparens) og **White Noise** (til øreprop-forsegling og susen).
- **20 Hz–20 kHz driver-sweep og frekvenstoner:** Kør et fuldt frekvens-sweep eller tryk på faste toner (**40 Hz** Sub-bas, **100 Hz** Punch, **1 kHz** Vokal, **4 kHz** Nærvær, **10 kHz** Luft) for at opdage raslen eller ubalance.
- **Live EQ Reference Loop:** Lyt til **Bass**, **Mids** og **Air** i loop; forhåndsvisning i browseren slås automatisk fra, når hardware er tilsluttet, så EQ ikke lægges på dobbelt.

![AirReps Studio 10-bånds parametrisk EQ og Acoustic Sound Check Audition Lab](/images/airreps-studio/sound-check-lab.png)

### 3. ANC, rumlig lyd, hørehjælp og stilk-bevægelser

AirReps Studio åbner for chip-indstillinger, som iOS enten skjuler eller ikke synkroniserer på kopier:

- **Støjreduktion og vindfilter:** Skift mellem Aktiv støjreduktion, Transparens, Adaptiv og Fra, justér følsomhed over for vindstøj, og kalibrér ANC-mikrofonfiltre.
- **Huilian hørehjælp og tilpasset transparens:** Lås op for tale-fokuseret forstærkning og finjustering af transparens på understøttede Huilian-modeller.
- **Hovedsporet rumlig lyd og gyro-kalibrering:** Slå hovedsporing til/fra og nulstil gyroskopet, hvis lydbilledet driver til siden.
- **Stilk-bevægelser og opkaldsstyring:** Indstil trykhastighed, holdetid, beskyttelse mod utilsigtede tryk (touch-when-worn) samt hovedbevægelser (**nik for at besvare / ryst for at afvise** opkald).

### 4. Identitetsreparation, live batteri, QC-kort og Advanced Lab

Hvert tilsluttet sæt får komplet hardware-aflæsning og vedligeholdelsesværktøjer:

- **Verificér chipsæt og firmware:** Bekræft præcis, hvilken chip og firmwareversion der sidder i dine øretelefoner — ideelt lige når pakken ankommer.
- **Reparation af Bluetooth-navn og serienumre:** Ret uoverensstemmende venstre/højre Bluetooth-navne i alle gemte poster på begge øretelefoner, og aflæs eller opdatér serienumre for etui, venstre og højre.
- **Passiv live batteriovervågning:** Følg batteriprocenten i realtid for venstre, højre og etui uden at afbryde musikken.
- **Delbare QC-kort:** Eksportér et overskueligt hardware-kort med chipsæt, firmware og status til deling på Reddit eller Discord.
- **Advanced Lab:** Avancerede brugere får **NVKEY-inspektør**, **firmware-dumper** og **live pakkekonsol** til dyb fejlsøgning.

## Sådan forbinder du dine øretelefoner (trin for trin)

AirReps Studio kræver **ingen installation** på macOS, Windows eller Linux:

1. **Par dine øretelefoner med din computer** i macOS Systemindstillinger, Windows Bluetooth-indstillinger eller Linux Bluetooth.
2. **Tag begge øretelefoner ud af opladningsetuiet**, så venstre og højre forbliver forbundet.
3. **Luk alle mobil-ledsagerapps** (`FlyCC`, `StarFun` eller `BullSuper`) på din telefon — Bluetooth RFCOMM-kontrolkanalen tillader kun én app ad gangen.
4. Åbn **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** i **Google Chrome** eller **Microsoft Edge** (desktop-browsere med Web Serial Bluetooth RFCOMM).
5. Klik på **Connect earbuds**, vælg dine parrede AirPods-kopier i browserens Bluetooth-vindue, og vent et par sekunder, mens Studio genkender din chip og indlæser indstillingerne.

::: tip Ingen øretelefoner ved hånden endnu? Prøv offline-værktøjer og demoer
**10-bånds equalizeren**, **Acoustic Sound Check Lab** og **firmwarekataloget** fungerer i enhver moderne browser uden tilsluttet hardware. Du kan også udforske hele brugerfladen nu med de indbyggede simulatorer: [TigerBuilder-demo](https://studio.airpodsreplicas.com/?demo=tb), [Huilian-demo](https://studio.airpodsreplicas.com/?demo=huilian) eller [HR-demo](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Relaterede vejledninger

- Se alle mobil- og desktop-apps i [Nyttige apps](/da/useful-apps).
- Brug for mobilappen til Airoha-modeller? Læs vores [FlyCC App-guide](/da/articles/flycc-app-guide).
- Bruger du Huilian på Android eller iPhone? Læs vores [StarFun App-guide](/da/articles/starfun-app-guide).
- Læs de vigtigste sikkerhedsregler i [Sådan opdaterer du firmware på falske AirPods](/da/articles/how-to-update-fake-airpods-firmware).
- Vil du kun ændre iOS pop op eller serienummer? Se [Turn the iOS AirPods Popup On or Off](/articles/airpods-popup-toggle) (engelsk).

## Ofte stillede spørgsmål

::: details Er AirReps Studio gratis og open-source?
Ja. AirReps Studio er 100 % gratis open-source software under MIT-licens, vedligeholdt af AirReps-fællesskabet på [GitHub](https://github.com/airpodsreplicas/airreps-studio). Alt kører lokalt i din browser — ingen konto, ingen sporing, og ingen firmwarefiler uploades til nogen server.
:::

::: details Virker AirReps Studio på Mac, Windows og Linux?
Ja. AirReps Studio virker på **macOS, Windows og Linux** i desktop-udgaven af **Google Chrome** eller **Microsoft Edge** (som understøtter Web Serial over Bluetooth RFCOMM). Safari, Firefox og mobilbrowsere understøtter endnu ikke Bluetooth RFCOMM, men offline-værktøjerne som EQ, Sound Check Lab og firmwarekataloget virker i alle moderne browsere.
:::

::: details Erstatter AirReps Studio FlyCC, StarFun og BullSuper?
På computeren, ja — AirReps Studio samler **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) og **BullSuper** (HR) i én samlet brugerflade uden APK-installation. Alle ændringer du gemmer — inkl. EQ, bevægelser, ANC, firmware og pop op-status — lagres direkte i øretelefonernes interne hukommelse og følger med til iPhone, iPad, Android og Mac.
:::

::: details Kan AirReps Studio gendanne iOS pop op på AirPods Pro 3 V7 TB?
Ja. På **AirPods Pro 3 V7 TB** (TigerBuilder) kan AirReps Studio slå iOS pop op-vinduet til igen, gendanne serienummeret og flashe fællesskabets **`V310.1.865.10.ULTRA`**-firmware med 48 kHz AirPods Pro-lyde, nul tomgangssusen og gendannet iOS pop op — direkte i Chrome eller Edge uden brug af en Android-telefon.
:::

::: details Er Huilian firmware-flashing i AirReps Studio sikkert?
Huilian `.up` OTA-flashing er markeret som **Eksperimentel (På eget ansvar)**, fordi StarFuns Huilian-protokol flasher én øretelefon ad gangen og har højere risiko for bricking end dual-bud TigerBuilder FOTA. AirReps Studio reducerer risikoen ved lokalt at tjekke `CONFIG`, partitionstabeller, CRC-16 og SHA-256 samt kræve begge øretelefoner ude af etuiet med mindst 40 % batteri, før knappen låses op — men flash kun verificerede `.up`-filer til din præcise model, og afbryd multipoint først.
:::

::: details Hvorfor finder AirReps Studio ikke mine AirPods-kopier?
Kontrollér først, at du bruger **Chrome eller Edge** på computeren, at øretelefonerne **allerede er parret** i computerens Bluetooth-indstillinger med **begge øretelefoner ude af etuiet**, og at **FlyCC, StarFun eller BullSuper er lukket** på din telefon (kun én app kan bruge Bluetooth-kontrolkanalen ad gangen). Hvis Studio stadig ikke kan oprette forbindelse, har dit sæt sandsynligvis en Jieli- eller Bluetrum-budgetchip frem for TigerBuilder, Huilian eller HR.
:::
