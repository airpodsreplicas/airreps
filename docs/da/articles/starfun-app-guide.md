---
title: 'StarFun-appguide: Huilian AirPods-replikaer'
description: 'Download StarFun til Android og iOS: understøttede Huilian AirPods-replikaer (V7, V6, V5.4, V5.3, AirPods 4 V2, AirPods 5.1), tilpasset EQ, sikre firmwareopdateringer og rettelser.'
category: Brug af dine kopier
order: 20
---
# StarFun APK-guide: EQ og firmware til Huilian-replikaer af AirPods

::: tip Prøv AirReps Studio — direkte i browseren uden installation
Konfigurer dine **Huilian**-replikaer direkte i **Chrome eller Edge** på computeren med **[AirReps Studio](https://studio.airpodsreplicas.com)** — fuld StarFun-paritet over LFSR-håndtryk inkl. 10-bånds live-EQ + **SLEQ v2 flashlagring/læsning** (bevares efter genstart), 3×3 hørehjælp + opdelte L/R-skydere, Tilpasset lydstyrke, Reduktion af høje lyde, kontekstafhængig stang-remapper, live opladningsringe, Sound Check Lab og **eksperimentel `.up` OTA-flashing til Huilian** (samt fuld TigerBuilder- og HR-paritet) uden at installere apps. **[Åbn AirReps Studio →](https://studio.airpodsreplicas.com)**
:::

StarFun er ledsagerappen til AirPods-replikaer med **Huilian**-chipsæt (247, 277, 377 og 377H3). Den gør for Huilian-modeller, hvad [FlyCC](/da/articles/flycc-app-guide) gør for Airoha- og TigerBuilder-modeller: Du kan bruge den til at justere EQ og opdatere firmwaren. Hvis du ejer en Huilian-replika som AirPods Pro 3 V7 Huilian eller Pro 2 V5.4, er StarFun appen, du skal installere.

> **Kort svar:** StarFun er appen til AirPods-replikaer med Huilian: AirPods Pro 3 V7 Huilian og V6 Huilian, AirPods Pro 2 V5.4 og V5.3 Huilian samt AirPods 4 V2 Huilian og AirPods 5.1 Huilian. Hent den som en Android-APK eller fra iOS App Store via [Nyttige apps](/da/useful-apps#huilian). Brug den til at justere EQ og kun til at opdatere firmwaren, hvis noget er gået i stykker. TigerBuilder-modeller bruger i stedet FlyCC. Hvis ingen app kan oprette forbindelse til dine øretelefoner, er de sandsynligvis en Jieli-klon i den lave ende.

## Hvilke replikaer bruger StarFun

Dette er de versioner i guiden, hvis versionsoversigter angiver StarFun som appen til EQ og indstillinger:

| Model | Version | Chipsæt | iCloud Connect |
| :--- | :--- | :--- | :--- |
| AirPods Pro 3 | V7 Huilian | Huilian 377H3 | ✅ |
| AirPods Pro 3 | V6 Huilian | Huilian 247 | ✅ |
| AirPods Pro 2 | V5.4 Huilian | Huilian 377 | ✅ |
| AirPods Pro 2 | V5.3 Huilian | Huilian 277 Pro Max | ✅ |
| AirPods 4 | V2 Huilian | Huilian 247 | ✅ |
| AirPods 5 | 5.1 Huilian | Huilian 247 | ✅ |

Tabellen for AirPods 3 angiver også StarFun til V1.2 (Huilian A10), men de betroede sælgere har i øjeblikket ingen AirPods 3 på listen.

Disse seks er også guidens modeller med iCloud Connect direkte ud af æsken, så hvis du købte et par for at skifte mellem dine Apple-enheder, er StarFun appen for dig. På TigerBuilder får Pro 3 V7 TB og Pro 2 V5.3 TB i stedet iCloud Connect gennem `ULTRA`-firmwaren i [AirReps Studio](https://studio.airpodsreplicas.com). Sammenlign versionerne på versionssiderne for [Pro](/da/version-info/pro) og [AirPods](/da/version-info/airpods).

## Hent StarFun til Android eller iOS

StarFun findes i to versioner, som begge er linket på [Nyttige apps](/da/useful-apps#huilian):

- **Android:** [StarFun-APK](https://airreps.link/starfun)
- **iPhone:** [StarFun i App Store](https://airreps.link/istarfun)

Android-versionen er en APK og kan ikke hentes fra Google Play. Hvis Android blokerer installationen, skal du aktivere **Installer fra ukendte kilder** (også kaldet **Installer ukendte apps**) for din browser eller filhåndtering. Du finder normalt indstillingen under Sikkerhed eller Tilgængelighed i indstillingerne. Åbn derefter den hentede `.apk`-fil, og tryk på **Installer**.

Før du åbner StarFun, skal du forbinde øretelefonerne til din telefon via de almindelige Bluetooth-indstillinger.

## Juster EQ

EQ kan variere fra sælger til sælger, så den samme version kan lyde forskelligt fra ét parti til det næste. Guiden anbefaler StarFun til at justere EQ på Huilian-enheder, ligesom FlyCC anbefales til TigerBuilder og BullSuper til HR. På AirPods 4 V2 Huilian synkroniseres brugerdefinerede EQ-profiler fra StarFun direkte til iOS.

Vil du ikke indstille EQ fra bunden? Medlemmer af fællesskabet deler deres egne EQ-indstillinger på Discord (se slutningen af denne guide). Læs [Lydkvalitet](/da/introduction/sound-quality) for at få mere at vide om, hvordan replikaer lyder direkte fra æsken.

## Opdater firmwaren med StarFun

Begynd med fællesskabets vigtigste regel: **Hvis det virker, så lad det være.** Firmwareopdateringer udgives primært for at rette fejl, der skyldes større iOS-opdateringer, eller alvorlige hardwarefejl. Hvis dine øretelefoner opretter forbindelse uden problemer og lyder, som de skal, indebærer en opdatering kun en risiko for at gøre dem ubrugelige.

Hvis du har brug for en opdatering, skal du først gennemgå sikkerhedstjeklisten:

1. Oplad begge øretelefoner og etuiet til over 80 %.
2. Hold etuiet tilsluttet strøm under opdateringen.
3. Lad begge øretelefoner ligge i etuiet med låget åbent.
4. Sørg for, at telefonens skærm forbliver tændt, så overførslen ikke går i stå.

Opdater derefter i StarFun:

1. Sørg for, at øretelefonerne er forbundet til telefonen, og at låget er åbent.
2. Åbn **StarFun**, og tryk på ikonet **Indstillinger / Firmware**.
3. Sammenlign den aktuelle firmwareversion med den nyeste version i skyen.
4. Tryk på **Opgrader**. Appen skriver konfigurationsblokkene én efter én.
5. Når øretelefonerne er genstartet, skal du glemme dem i telefonens Bluetooth-menu og foretage en blød nulstilling.

Brug kun StarFun til Huilian-øretelefoner. Hvis du installerer firmware, der er beregnet til et andet chipsæt, kan øretelefonerne blive ubrugelige, og firmware beregnet til en Airoha-chip ødelægger straks et Huilian-kort.

Hvis opdateringen fryser på en procentdel i mere end 5 minutter, må du ikke lukke låget eller tage øretelefonerne ud. Prøv igen, eller genstart appen, mens øretelefonerne stadig ligger på plads. Hvis øretelefonerne holder helt op med at reagere, skal du følge vejledningen til hård nulstilling i [Sådan nulstiller du falske AirPods](/da/articles/how-to-reset-fake-airpods) og derefter åbne StarFun igen. I de fleste tilfælde kan firmwaren installeres igen fra 0 %. [Guiden til firmwareopdatering](/da/articles/how-to-update-fake-airpods-firmware) dækker alle chipsæt.

## Kan StarFun ikke finde dine øretelefoner?

Gennemgå følgende i rækkefølge:

- **Par dem først via Bluetooth-indstillingerne.** StarFun kræver, at øretelefonerne allerede er forbundet til telefonen.
- **Kontrollér chippen.** StarFun er til Huilian-modeller. TigerBuilder-modeller (Airoha) bruger FlyCC, og HR-modeller bruger BullSuper. Den almindelige måde at identificere chippen på er at prøve appsene på [Nyttige apps](/da/useful-apps) én ad gangen og se, hvilken der opretter forbindelse.
- **Opretter ingen app forbindelse?** Så er dine øretelefoner sandsynligvis en klon i den helt lave ende med et Jieli-chipsæt, som ingen af fællesskabets apps understøtter. Ægte Apple AirPods reagerer heller ikke på disse apps.
- **Bliver forbindelsen ved med at falde ud?** Ryd parringscachen ved at nulstille controlleren som beskrevet i [nulstillingsguiden](/da/articles/how-to-reset-fake-airpods). Se [Falske AirPods kan ikke oprette forbindelse](/da/articles/fake-airpods-wont-connect), hvis du generelt har problemer med parringen.

::: tip Vil du have et par, der virker med StarFun?
Disse Huilian-versioner bruger StarFun og har iCloud Connect direkte ud af æsken:

<span class="pick-buy">Pro 3 V7 Huilian ($67–68) hos [Earhive](https://airreps.link/eprov7hl) [HiCity](https://airreps.link/hcprov7hl) [Jenny](https://airreps.link/jprov7hl)</span> <span class="pick-buy">AirPods 5.1 Huilian ($42–43) hos [Earhive](https://airreps.link/e51hl) [HiCity](https://airreps.link/hc51hl) [Jenny](https://airreps.link/j51hl)</span>
:::

## Relateret læsning

- Ejer du en TigerBuilder-model? Læs [FlyCC APK-guiden](/da/articles/flycc-app-guide).
- Skal du vælge mellem de to V7-versioner? Sammenlign [AirPods Pro 3 V7 Huilian og V7 TB](/da/articles/airpods-pro-3-v7-huilian-vs-v7-tb).
- Bruger du dine replikaer med en Mac? Guiden anbefaler Huilian-modeller; se [Virker falske AirPods med Mac?](/da/articles/fake-airpods-on-mac)
- Alle appdownloads samlet ét sted: [Nyttige apps](/da/useful-apps).
- Overvejer du at købe en Huilian-replika? Tag [quizzen på 1 minut](/da/quiz), eller se [links til sælgere af AirPods Pro](/da/links/pro).

## Spørg fællesskabet

Vil du have en EQ-indstilling at starte med i stedet for at indstille alt fra bunden? Medlemmer af fællesskabet deler deres egne EQ-indstillinger på [AirReps Discord](https://airreps.link/dghelp), og de fleste forudindstillinger er fastgjort i **#help-and-advice**. Fortæl dem, hvilken Huilian-version du ejer, når du spørger.

## Ofte stillede spørgsmål

::: details Findes StarFun til iPhone?
Ja. StarFun findes både i iOS App Store og som en Android-APK. Der er links til begge på [Nyttige apps](/da/useful-apps#huilian).
:::

::: details Hvilke AirPods-replikaer fungerer med StarFun?
Replikaer med Huilian: AirPods Pro 3 V7 Huilian og V6 Huilian, AirPods Pro 2 V5.4 og V5.3 Huilian samt AirPods 4 V2 Huilian og AirPods 5.1 Huilian. Firmwareguiden angiver Huilian 247-, 277-, 377- og 377H3-chipsættene til StarFun.
:::

::: details Hvilken app bruger TigerBuilder-replikaer?
FlyCC. TigerBuilder-modeller, herunder AirPods Pro 3 V7 TB, bruger FlyCC, mens StarFun er til Huilian-chipsæt. Hvis du installerer firmware, der er beregnet til et andet chipsæt, kan øretelefonerne blive ubrugelige, så sørg altid for, at appen passer til din chip.
:::

::: details Hvor kan jeg hente StarFun-APK'en?
Fra [StarFun-downloadlinket](https://airreps.link/starfun) på vores side med [Nyttige apps](/da/useful-apps#huilian). Hvis Android blokerer installationen, skal du aktivere "Installer fra ukendte kilder" i indstillingerne.
:::
