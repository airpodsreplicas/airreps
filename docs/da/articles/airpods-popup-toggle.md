---
title: "Slå iOS AirPods pop op-vinduet til eller fra, eller skift serienummeret"
description: "iOS-parringspop op'en er et firmwareflag på Pro 3 V7 TB. Gendan både pop op og serienummer med ét klik i AirReps Studio (eller flash ULTRA-firmware), eller brug FlyCC / CLI-værktøjet."
category: "Brug af dine kopier"
order: 18
---

# Slå iOS AirPods pop op-vinduet til eller fra (eller skift serienummeret)

::: tip Nemmeste løsning: Brug AirReps Studio i Chrome eller Edge
Ingen Android-telefon eller terminalkommandoer nødvendige: **[AirReps Studio](https://studio.airpodsreplicas.com)** gendanner både iOS-pop op-vinduet og serienummeret med ét klik direkte i Chrome eller Edge på computeren — og inkluderer fællesskabets **`V310.1.865.10.ULTRA`**-firmware (Live Translation, 48 kHz AirPods Pro-lyde og gendannet pop op) samt fuld `v1.1.0`-paritet for FlyCC, StarFun og BullSuper. **[Åbn AirReps Studio →](https://studio.airpodsreplicas.com)**
:::

Det animerede »AirPods tilsluttet«-pop op-vindue på iPhone findes på de fleste kopier — men det er ikke alle, der vil have det. Nogle vil gerne af med det (det tiltrækker opmærksomhed, eller det bliver ved med at dukke op på en enhed, de ikke vil have det på). Andre mistede det efter en FlyCC-firmwareopdatering, fik et par uden det, eller sidder fast, fordi en tidligere ejer slog det fra, og de ikke kan få det tilbage. Den gode nyhed: **det er bare en firmwareindstilling, du kan slå til eller fra**, og det virker begge veje.

::: info Hvilke modeller dette dækker
Denne side handler om **AirPods Pro 3 V7 TB** (TigerBuilder / YFY-firmware). Pop op-kontakten der er et firmwareflag. Andre replikamodeller viser det anderledes eller slet ikke — gå ikke ud fra, at den samme kontakt eller det samme værktøj virker på dem.
:::

> **Kort svar:** Pop op-vinduet er et flag gemt i øretelefonernes firmware (indstilling `id 3`), ikke en telefon- eller appindstilling. Den hurtigste måde at gendanne eller slå det til/fra på — og gendanne dit serienummer — er med ét klik inde i **[AirReps Studio](https://studio.airpodsreplicas.com)** i Chrome eller Edge (som også indeholder `V310.1.865.10.ULTRA`-firmwaren med Live Translation, gendannet pop op og 48 kHz AirPods Pro-lyde). Som alternativer kan du bruge kontakten **"Popup Off"** i [FlyCC](/da/useful-apps#tigerbuilder) på Android, eller det gratis [airreps-popup](#no-android-a-free-mac-or-pc-tool) CLI-værktøj på Mac eller Windows. Ændringen gemmes på øretelefonerne og følger dem til enhver telefon, herunder iPhone.

Fordi flaget ligger på øretelefonerne, behøver du kun ændre det én gang på en vilkårlig enhed og derefter bruge øretelefonerne på iOS som normalt. Du behøver ikke skifte det pr. telefon.

::: warning Dette er ikke permanent
En standard FlyCC-firmwareopdatering kan nulstille pop op-indstillingen (og serienummeret), så du skal anvende den igen efter opdatering. Gendan begge med ét klik i **[AirReps Studio](https://studio.airpodsreplicas.com)** (eller flash `V310.1.865.10.ULTRA` der, så pop op-vinduet er gendannet fra starten), eller slå det til igen med kontakten **"Popup Off"** i [FlyCC](/da/useful-apps#tigerbuilder) på Android / det gratis [Mac/Windows CLI-værktøj](#no-android-a-free-mac-or-pc-tool) nedenfor.
:::

## Slå det fra eller til i FlyCC

FlyCC er ledsagerappen til TigerBuilder/Airoha; på dette chipsæt viser den pop op-kontakten direkte. Hent Android-APK'en fra [Nyttige apps](/da/useful-apps#tigerbuilder), hvis du ikke har den endnu; [FlyCC-guiden](/da/articles/flycc-app-guide) gennemgår installationen.

1. Åbn **FlyCC**, og forbind dine øretelefoner (ude af etuiet, låget åbent).
2. Rul helt ned i bunden på enhedssiden.
3. Find **"Popup Off"**.
   - Slå den **til** for at fjerne iOS-pop op-vinduet.
   - Slå den **fra** for at få pop op-vinduet tilbage.

Det var det. Øretelefonerne husker indstillingen, når du afbryder forbindelsen.

> **Tip:** Forveksl den ikke med **"Flycc popup"** — den kontakt styrer kun FlyCC's *eget* kort inde i appen, ikke iOS-pop op-vinduet.

### »Jeg kan ikke se kontakten Popup Off«

Tre årsager i rækkefølge:

- **Du er ikke forbundet til øretelefonerne.** Rækken er skjult, indtil en enhed er forbundet i FlyCC.
- **Du kigger på den forkerte kontakt.** »Flycc popup« er ikke den rigtige; rul længere ned til »Popup Off«.
- **Din FlyCC er gammel.** Opdater til den aktuelle udgave fra siden [Nyttige apps](/da/useful-apps).

## Ingen Android? Et gratis Mac- eller pc-værktøj {#no-android-a-free-mac-or-pc-tool}

Pop op-kontakten ligger i FlyCC på Android, og ikke alle har en Android-telefon. Fællesskabsværktøjet **airreps-popup** gør præcis det samme fra en **Mac eller Windows-pc** via Bluetooth:

- `off` — fjern pop op-vinduet.
- `on` — få det tilbage.
- `status` — aflæs den nuværende tilstand uden at ændre noget.

Det taler med det samme firmwareflag, så resultatet er identisk med FlyCC-kontakten og følger med over på din iPhone.

### Kør værktøjet

Par først øretelefonerne med din computer, mens de er **ude af etuiet**. Indsæt derefter one-lineren til dit styresystem i en terminal, og vælg fra menuen:

**macOS (Terminal):**

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash
```

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.ps1 | iex
```

Det installerer selv alt, hvad det skal bruge, inklusive Python. I menuen vælger du **1** for at fjerne pop op-vinduet eller **2** for at få det tilbage. Det viser dine parrede øretelefoner, og du vælger dine.

Du kan springe menuen over med en kommando:

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash -s -- off
```

På Windows angiver du kommandoen først og indsætter derefter linjen: `$env:AIRREPS_POPUP_CMD='off'`.

Download og fuld vejledning findes i projektet: **[airreps-popup på GitHub](https://github.com/airpodsreplicas/airreps-popup)**.

## Skift serienummeret

Serienummeret (det, der vises under Indstillinger → Generelt → Om og i Bluetooth-indstillingerne) er samme type firmwaredata som pop op-vinduet — og det samme værktøj ændrer det. Ligesom pop op-vinduet slettes det ved en firmwareopdatering, så du skal tilføje det igen.

Vis det nuværende serienummer:

```sh
airreps-popup serial
```

Indstil et nyt (10 ASCII-tegn er det sædvanlige AirPods-format, maks. 30):

```sh
airreps-popup serial QXNRHHYXP6
```

Det skriver til begge øretelefoner og læser tilbage. Den nye værdi vises, når du genforbinder eller parrer igen. Bemærk, at venstre/højre individuelle serienumre er faste pr. enhed og ikke ændres.

## Værd at vide

- **Det kan fortrydes.** Hvis du skjuler pop op-vinduet og skifter mening, kan du bare køre `on` (eller slå FlyCC-kontakten tilbage). Det låser sig ikke fast for evigt.
- **Det gælder for øretelefonerne, ikke kun én telefon.** Når det først er indstillet, gælder det på iPhone, Mac og enhver anden telefon — indtil en firmwareopdatering nulstiller det, og du anvender det igen.
- **Én app ad gangen.** Kontrolkanalen er eksklusiv — afbryd FlyCC, før du bruger pc-værktøjet, og omvendt.
- **Ikke alle modeller har det.** Det er et flag på **Pro 3 V7 TB** (YFY-firmware). Billige Jieli-kloner har det ikke, og andre Airoha-chipsæt bruger et andet layout — pc-værktøjet tjekker og nægter at skrive, hvis enheden ikke svarer på YFY-kanalen.

## Ofte stillede spørgsmål

::: details Holder øretelefonerne op med at virke på iPhone, hvis jeg fjerner pop op-vinduet?
Nej. Det fjerner kun forbindelsesanimationen. Parring, lyd, ANC, betjening og batterivisning opfører sig fuldstændig som før.
:::

::: details Er pop op-vinduet slået til som standard?
Som regel ja. Dette er primært til folk, der vil have det fjernet, eller som har fået et par, hvor det var slået fra.
:::

::: details Kan jeg stadig parre normalt, efter det er slået fra?
Ja. Par via Bluetooth-indstillingerne ligesom ethvert andet headset; øretelefonerne viser blot ikke længere det animerede kort.
:::

::: details Nulstiller en firmwareopdatering det?
En firmware-flashing kan nulstille indstillinger. Tjek med `status` (eller i FlyCC / AirReps Studio) efter en opdatering, og indstil det igen om nødvendigt.
:::
