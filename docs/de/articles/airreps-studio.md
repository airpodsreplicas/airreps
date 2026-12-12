---
title: "AirReps Studio: Kostenlose Browser-App für AirPods-Replikate"
description: "AirReps Studio v1.5.0 in Chrome oder Edge als kostenlose FlyCC-, StarFun- & BullSuper-Alternative für PC und Mac — ULTRA v1.5.0 für echtes Apple iCloud Connect auf Pro 3 V7 TB & Pro 2 V5.3 TB, 10-Band-EQ & ANC."
category: "Deine Replikate verwenden"
order: 1
---

# AirReps Studio: Die kostenlose Browser-Companion-App für AirPods-Replikate

![AirReps Studio — Deine AirReps, vollständig freigeschaltet](/images/airreps-studio/banner.png)

::: tip AirReps Studio v1.5.0 starten — Echtes Apple iCloud Connect für TigerBuilder, kostenlos & ohne Installation
Kein Sideloading von APKs und kein ständiges Wechseln zwischen Smartphone-Apps mehr: **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) verbindet sich direkt im Desktop-**Chrome oder Edge** mit **TigerBuilder (Airoha)**-, **Huilian**- und **HR**-AirPods-Replikaten — und bringt **echtes Apple iCloud Connect (`MagicPairing CID 0x0030`)** auf **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) und **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), 100 % lokal im Browser und vollständig Open-Source auf **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">AirReps Studio öffnen →</a></p>

> **Kurzantwort:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) ist eine kostenlose Open-Source-Web-App für **Mac, Windows und Linux** (Chrome oder Edge), die **volle Funktionsparität** mit **FlyCC** (TigerBuilder), **StarFun** (Huilian) und **BullSuper** (HR) liefert — ganz ohne Installation. In **`v1.5.0`** führt es **echtes Apple iCloud Connect (`MagicPairing CID 0x0030` mit AES-SIV, L/R-Bud-AWS-Sync und BLE-RPA-Rotation)** für **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) und **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **On-Bud-`0x0431`-SHA-256-Verifizierung**, **15 % sanftere gepufferte 48-kHz-AirPods-Pro-Töne ohne Abschneiden**, explizite **`.v1.5.0`-Revisions-Tags** und einen **BLE-GATT-(Beta)-Fallback** für macOS AB1562AE ein — neben dauerhaftem **10-Band-Live-EQ**, dem **Acoustic Sound Check Lab**, ANC-Szenen & Stärkereglern, 3×3-Hörhilfe, AirPods Max-Steuerung, Stiel-Remappern, Kopfgesten, Live-Laderingen und Ein-Klick-Wiederherstellung von iOS-Popup/Seriennummer.

Jahrelang musste man für AirPods-Replikate mehrere Closed-Source-Handy-Apps parallel nutzen — FlyCC für TigerBuilder, StarFun für Huilian, BullSuper für HR — und brauchte für manche Popup- oder Firmware-Korrekturen zwingend ein Android-Gerät. **AirReps Studio** vereint alle drei Chipsatz-Ökosysteme in einem schnellen Desktop-Webstudio über Web Serial Bluetooth RFCOMM (plus einem **BLE-GATT-(Beta)-Fallback** für macOS AB1562AE). Es wird nichts auf externe Server hochgeladen: Jedes Protokollpaket, jede On-Bud-`0x0431`-SHA-256-Firmware-Prüfung und jeder Audiotest läuft vollständig lokal im Browser.

<CommunityCta variant="apps" />

## Neu in AirReps Studio v1.5.0

- **Echtes Apple iCloud Connect (`MagicPairing CID 0x0030`):** Sowohl **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) als auch **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) unterstützen jetzt authentisches Apple MagicPairing mit **AES-SIV-Verschlüsselung**, **L/R-Bud-AWS-Schlüsselsynchronisation** und **BLE-RPA-Rotation** — für nahtloses iCloud-Connect-Wechseln zwischen iPhone, iPad und Mac bei gleichzeitigem Erhalt des 3-Geräte-Bluetooth-Multipoint.
- **On-Bud-`0x0431`-SHA-256-Verifizierung:** Verifiziert die geschriebene Firmware-Partition über RACE `0x0431` SHA-256 direkt auf dem Chip der Ohrhörer, bevor der Neustart bestätigt wird.
- **15 % sanftere gepufferte 48-kHz-AirPods-Pro-Töne ohne Abschneiden:** Die enthaltene `ULTRA v1.5.0`-Firmware verwendet 15 % sanftere, gepufferte 48-kHz-Töne ohne Abschneiden, sodass Signaltöne niemals übersteuern oder abrupt abbrechen.
- **Explizite `.v1.5.0`-Revisions-Tags:** Enthaltene ULTRA-Builds tragen eindeutige `.v1.5.0`-Versionssuffixe (`V310.1.865.10.ULTRA.v1.5.0` und `V310.1.705.59.ULTRA.v1.5.0`), sodass du auf einen Blick erkennst, welche Revision auf deinen Hörern geflasht ist.
- **BLE-GATT-(Beta)-Fallback für macOS AB1562AE:** Verbindet sich über Web Bluetooth BLE GATT mit Airoha-AB1562AE-Modellen (wie AirPods Pro 2 V5.2 TB oder AirPods Max V3 TB), wenn macOS keinen RFCOMM-Seriellport bereitstellt.

## Unterstützte Chipsätze & ersetzte Companion-Apps

AirReps Studio erkennt automatisch das Protokoll deiner Kopfhörer und dient als universelle **FlyCC-Alternative für PC und Mac**, **StarFun-Web-Alternative** und **HR-BullSuper-Ersatz**:

| Chipsatz-Familie | Ersetzte Handy-App | Beispielmodelle | Protokoll | Wichtige Funktionen in AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/de/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY über SPP (+ BLE-GATT-Beta-Fallback auf macOS AB1562AE) | Auto-Commit Dual-Bud-FOTA mit On-Bud-`0x0431`-SHA-256-Verifizierung, **`ULTRA v1.5.0`**-Firmware (**echtes Apple iCloud Connect `MagicPairing CID 0x0030`** auf Pro 3 V7 TB & Pro 2 V5.3 TB, Live Translation, Popup-Wiederherstellung & 15 % sanftere gepufferte 48-kHz-Töne), Ein-Klick-Wiederherstellung von iOS-Popup & Seriennummer, 10-Band-Live-PEQ (4 Flash-Slots), ANC & FlyCC ANC-Szenen (`Traffic / Indoor / Meditation`), Windempfindlichkeit, 3D-Audio-Gyro-Kalibrierung/Sync, Anrufsteuerung (Anruf beenden), L/R-Regler für In-Ear-Empfindlichkeit (mit 40-%-Reset), Druckempfindlichkeit & Timing, AirPods Max-Steuerung (Digital Crown, ANC-Tastenzyklus, Headset Style), Find My Buds, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/de/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | LFSR-Handshake, ANC / Adaptiv / Wind, Konversationserkennung, Personalisierte Lautstärke, Reduzierung lauter Geräusche, 3D-Audio, 3×3-Hörhilfe + getrennte L/R-Regler, integrierter & 10-Band-Live-EQ + **SLEQ v2 Flash-Speicher/Lesezugriff** (bleibt nach Neustarts erhalten), kontextabhängiger Stiel-Remapper, Live-Laderinge & Status-Pushes, experimentelles `.up`-OTA-Flashen *(Auf eigenes Risiko)* |
| **HR** (BullSuper Airoha-Builds) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, ältere HR-Modelle | BullSuper AT über SPP `0x1101` | Volle AT-über-SPP-Parität: ANC / Aus / Transparenz / Adaptiv, ANC- & Transparenz-Stärkeregler, integrierte EQ-Presets, Stiel-Remapper + 4-Modi-ANC-Zyklusmaske, Druckempfindlichkeit pro Hörer, Gaming-Modus, Sprachaktivierung, iOS-Popup, In-Ear, Konversationserkennung, Kopfgesten (Nicken/Schütteln annehmen), Case-/Links-/Rechts-Seriennummern schreiben, Live-Laderinge, Hardware-/Case-Metadaten & QC-Karten-Export |

Reagieren deine Kopfhörer auf keines dieser drei Protokolle, enthalten sie vermutlich einen günstigen Jieli- oder Bluetrum-Chip ohne App-Protokoll.

![AirReps Studio Desktop-Oberfläche für TigerBuilder-, Huilian- und HR-Kopfhörer](/images/airreps-studio/studio-hero.png)

## Hauptfunktionen von AirReps Studio

### 1. Custom-Firmware flashen, echtes iCloud Connect & iOS-Popup wiederherstellen

Mit AirReps Studio kannst du **AirPods-Replikat-Firmware direkt im Browser aktualisieren**, ohne unbekannte APKs oder Terminal-Befehle zu verwenden:

- **Auto-Commit Dual-Bud-verifiziertes TigerBuilder-/Airoha-FOTA:** Jede enthaltene offizielle und Community-Firmware wird lokal per SHA-256-Prüfsumme geprüft, mit dem Ziel-Chipsatz abgeglichen und nach dem Flashen über **On-Bud-`0x0431`-SHA-256-Verifizierung** bestätigt, bevor übernommen wird — beide Hörer bleiben beim Neustart sauber synchron.
- **Enthaltene `ULTRA v1.5.0`-Firmware mit echtem Apple iCloud Connect:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Fügt **echtes Apple iCloud Connect (`MagicPairing CID 0x0030` mit AES-SIV, L/R-Bud-AWS-Sync und BLE-RPA-Rotation)**, **Live Translation** (mit einem Apple-Intelligence-kompatiblen iPhone), **15 % sanftere gepufferte 48-kHz-AirPods-Pro-Töne ohne Abschneiden**, **kein Grundrauschen im Leerlauf** und das **wiederhergestellte native iOS-Popup** hinzu — mit expliziter `.v1.5.0`-Revisionskennung.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Bringt dasselbe **echte Apple iCloud Connect (`MagicPairing CID 0x0030`)**, **15 % sanftere gepufferte 48-kHz-AirPods-Pro-Töne ohne Abschneiden** und explizite `.v1.5.0`-Revisionskennung auf das Pro-2-Flaggschiff von TigerBuilder.
- **Ein-Klick-iOS-Popup-Schalter & Seriennummern-Verwaltung:** Möchtest du das animierte iOS-Verbindungs-Popup auf einem Pro 3 V7 TB ohne Android-Handy wieder aktivieren oder abschalten? Schalte das Popup-Flag um und stelle deine Seriennummer mit einem Klick direkt in Studio wieder her (siehe auch unseren [iOS-Popup-Ratgeber](/de/articles/airpods-popup-toggle)).
- **Experimentelles Huilian `.up`-OTA-Flashen (Discretion Advised):** Huilian-Nutzer können eine StarFun-`.up`-Datei direkt in den Firmware-Tab ziehen. AirReps Studio prüft lokal `CONFIG`-Header, `FIRM`/`OTAP`-Partitionstabelle, CRC-16/CCITT und SHA-256 und erzwingt strenge Vorab-Checks (beide Hörer außerhalb des Cases verbunden, Akku **≥ 40 % und nicht ladend**, bestätigte `C013`-OTA-Unterstützung) sowie eine bewusste **Discretion Advised**-Bestätigung.

![AirReps Studio experimenteller Huilian-StarFun-.up-OTA-Flasher mit Sicherheitsprüfungen](/images/airreps-studio/huilian-ota.png)

::: warning Huilian-OTA-Flashen ist riskanter als TigerBuilder-FOTA
Anders als bei TigerBuilders Dual-Sync flasht StarFun Huilian-Kopfhörer **nacheinander pro Hörer**: Nachdem der erste Hörer fertig ist und neu startet, verbindest du erneut und flasht den zweiten Hörer mit exakt derselben `.up`-Datei (sofern deine Firmware kein Dual-Sync unterstützt). Trenne immer Multipoint von anderen Handys, lass beide Hörer außerhalb des Cases und lies vor jedem Update [Fake-AirPods-Firmware sicher aktualisieren](/de/articles/how-to-update-fake-airpods-firmware).
:::

### 2. Parametrischer 10-Band-Live-EQ & Acoustic Sound Check Lab

Viele Replikate klingen ab Werk etwas basslastig oder in den oberen Mitten zu spitz. AirReps Studio bietet einen **parametrischen 10-Band-Echtzeit-EQ**, der direkt in den Hardware-DSP deiner Kopfhörer geschrieben wird und so auf iPhone, iPad, Android und Mac aktiv bleibt:

- **Echtzeit-Kurve & kuratierte Presets:** Starte mit **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** oder **Warm & Smooth** und regle alle 10 Bänder live während Musik läuft.
- **Dauerhafter Hardware-EQ für alle 3 Chipsätze:** Speichere bis zu **4 eigene PEQ-Flash-Slots** auf TigerBuilder-Hörern, nutze integrierten & 10-Band-Live-EQ mit **SLEQ v2 Flash-Speicher/Lesezugriff** (bleibt nach Neustarts erhalten) bei Huilian oder wechsle integrierte EQ-Presets bei HR.
- **Einzeilige Discord-Share-Codes:** Exportiere deine EQ-Kurve als einzelnen `AIRREPS-EQ1:...`-Code für den AirReps-Discord oder füge Codes aus der Community ein, um exakt dieselben 10 Bänder sofort zu laden.

Direkt unter dem Equalizer liegt das abhängigkeitsfreie **Acoustic Sound Check & Audition Lab** — ein Web-Audio-Studio für EQ-Abgleich und Hardware-QC:

- **Stereo- & Balance-Check (`L`, `L+R`, `R`, `L → C → R`):** Hart gepannte Studio-Töne prüfen Links/Rechts-Ausrichtung, Mittenfokus und Lautstärkegleichheit beider Treiber.
- **ANC- & Dichtungs-Rauschgenerator:** Erzeuge **Cabin Rumble** (Tiefpass-Braunrauschen mit 95-Hz-Kabinenbrummen für ANC-Tests), **Cafe & Street** (warmes Rosa-Rauschen im Sprachbereich für Transparenz-Tests) und **White Noise** (für Ohrstöpsel-Sitz und Grundrauschen).
- **20 Hz–20 kHz Treiber-Sweep & Frequenzanker:** Fahre den gesamten Hörbereich ab oder tippe auf feste Töne (**40 Hz** Sub-Bass, **100 Hz** Punch, **1 kHz** Stimme, **4 kHz** Präsenz, **10 kHz** Air), um Treiber-Rasseln oder Ungleichgewichte aufzudecken.
- **Live-EQ-Referenz-Loop:** Teste **Bass**, **Mids** und **Air** im Loop; die Browser-EQ-Vorschau schaltet sich bei verbundenen Hörern automatisch aus, damit dein Hardware-EQ nicht doppelt angewendet wird.

![AirReps Studio 10-Band-Parametrik-EQ und Acoustic Sound Check Audition Lab](/images/airreps-studio/sound-check-lab.png)

### 3. Volle ANC-, Audio-, Hörhilfe-, Gesten- & AirPods Max-Parität

AirReps Studio `v1.5.0` macht jede hardwarenahe Option über alle drei Begleit-Ökosysteme hinweg zugänglich — einschließlich Einstellungen, die iOS bei Replikaten versteckt oder nicht synchronisiert:

- **Geräuschkontrolle, Szenen & Stärkeregler:** Wechsle auf allen drei Chipsätzen zwischen ANC, Transparenz, Adaptiv und Aus; wähle bei TigerBuilder FlyCC **ANC-Szenen (`Traffic / Indoor / Meditation`)** und Windempfindlichkeit; steuere bei Huilian **ANC / Adaptiv / Wind**; und justiere bei HR **ANC- & Transparenz-Stärkeregler** samt **4-Modi-ANC-Zyklusmaske**.
- **Huilian-Hörhilfe & Smart Audio:** Schalte **3×3-Hörhilfe + getrennte L/R-Regler**, **Konversationserkennung**, **Personalisierte Lautstärke** und **Reduzierung lauter Geräusche** über den nativen StarFun-LFSR-Handshake frei.
- **3D-Audio, Sensoren & AirPods Max-Steuerung:** Kalibriere/synchronisiere das 3D-Audio-Gyroskop, stelle **L/R-Regler für In-Ear-Empfindlichkeit** (mit 40-%-Reset) ein, starte **Find My Buds** und konfiguriere **AirPods Max-Steuerungen** (Digital-Crown-Richtung, ANC-Tastenzyklus und Headset Style) bei TigerBuilder.
- **Stiel-Remapper, Anrufsteuerung & HR-Extras:** Passe Druckempfindlichkeit & Timing sowie **Anrufsteuerung (Anruf beenden)** bei TigerBuilder an; belege Stiel-Aktionen mit dem **kontextabhängigen Stiel-Remapper** bei Huilian neu; und schalte bei HR **Druckempfindlichkeit pro Hörer**, **Gaming-Modus**, **Sprachaktivierung**, **iOS-Popup**, **In-Ear**, **Konversationserkennung** und **Kopfgesten (Nicken/Schütteln annehmen)** um.

### 4. Identitätsreparatur, Live-Laderinge, teilbare QC-Karten & Advanced Lab

Jedes verbundene Paar erhält eine vollständige Diagnose- und Wartungsansicht:

- **Chipsatz, Firmware & Case-Metadaten prüfen:** Sieh sofort, welcher Chip, welche Firmware (einschließlich expliziter `.v1.5.0`-ULTRA-Revisions-Tags) und welche HR-Hardware-/Case-Metadaten wirklich verbaut sind — ideal direkt nach dem Auspacken zur Kontrolle.
- **Bluetooth-Namen & Seriennummern reparieren:** Korrigiere abweichende Links-/Rechts-Bluetooth-Namen über alle gespeicherten Einträge beider Hörer und lies oder schreibe Case-, Links- und Rechts-Seriennummern auf TigerBuilder- und HR-Modellen.
- **Live-Laderinge & Status-Pushes:** Verfolge Echtzeit-Laderinge für linken Hörer, rechten Hörer und Case sowie passive Status-Pushes ohne Audiounterbrechung.
- **Teilbare QC-Karten:** Exportiere eine übersichtliche Hardware-Verifizierungskarte für Reddit oder Discord.
- **Advanced Lab:** Für Power-User und Entwickler gibt es **NVKEY-Inspektor**, **Firmware-Dumper** und **Live-Paketkonsole**.

## So verbindest du deine Kopfhörer (Schritt für Schritt)

AirReps Studio benötigt **keine Installation** auf macOS, Windows oder Linux:

1. **Kopple deine Kopfhörer mit deinem Computer** in den Bluetooth-Einstellungen von macOS, Windows oder Linux.
2. **Nimm beide Hörer aus dem Ladecase**, damit linker und rechter Hörer gekoppelt und aktiv bleiben.
3. **Schließe alle Handy-Companion-Apps** (`FlyCC`, `StarFun` oder `BullSuper`) auf deinem Smartphone — der Bluetooth-RFCOMM-Steuerkanal erlaubt nur eine App gleichzeitig.
4. Öffne **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** in **Google Chrome** oder **Microsoft Edge** (Desktop-Browser mit Web-Serial-Bluetooth-RFCOMM- und Web-Bluetooth-Unterstützung).
5. Klicke auf **Connect earbuds**, wähle deine gekoppelten AirPods-Replikate im Bluetooth-Auswahlfenster des Browsers und warte kurz, bis Studio Chipsatz und Live-Einstellungen lädt. *(Nutze unter macOS bei einem **AB1562AE**-Paar, falls RFCOMM nicht aufgelistet wird, den integrierten **BLE-GATT-(Beta)**-Fallback.)*

::: tip Gerade keine Kopfhörer zur Hand? Offline-Tools & Simulatoren testen
Der **10-Band-Equalizer**, das **Acoustic Sound Check Lab** und der **Firmware-Katalog** funktionieren in jedem modernen Browser auch ohne verbundene Hardware. Außerdem kannst du die komplette Oberfläche mit integrierten Simulatoren ausprobieren: [TigerBuilder-Demo](https://studio.airpodsreplicas.com/?demo=tb), [Huilian-Demo](https://studio.airpodsreplicas.com/?demo=huilian) oder [HR-Demo](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Passende Ratgeber

- Alle Handy- und Desktop-Tools findest du unter [Nützliche Apps](/de/useful-apps).
- Du suchst die Handy-App für Airoha-Modelle? Lies unseren [FlyCC App Guide](/de/articles/flycc-app-guide).
- Huilian-Modell auf Android oder iPhone? Lies unseren [StarFun App Guide](/de/articles/starfun-app-guide).
- Wichtige Sicherheitsregeln gegen Bricking findest du in [Fake-AirPods-Firmware sicher aktualisieren](/de/articles/how-to-update-fake-airpods-firmware).
- Du willst nur das iOS-Popup oder die Seriennummer ändern? Siehe [iOS AirPods-Pop-up ein- oder ausschalten](/de/articles/airpods-popup-toggle).

## FAQ

::: details Ist AirReps Studio kostenlos und Open-Source?
Ja. AirReps Studio ist 100 % kostenlose, MIT-lizenzierte Open-Source-Software der AirReps-Community auf [GitHub](https://github.com/airpodsreplicas/airreps-studio). Alles läuft lokal in deinem Browser — ohne Konto, ohne Tracking und ohne Upload deiner Firmware-Dateien auf einen Server.
:::

::: details Funktioniert AirReps Studio auf Mac, Windows und Linux?
Ja. AirReps Studio läuft auf **macOS, Windows und Linux** im Desktop-**Google Chrome** oder **Microsoft Edge** (die Web Serial über Bluetooth RFCOMM sowie einen **BLE-GATT-(Beta)-Fallback** für macOS-AB1562AE-Modelle unterstützen). Safari, Firefox und mobile Browser können noch keine RFCOMM-Verbindung zu Hörern aufbauen, aber Offline-Tools wie EQ, Sound Check Lab und Firmware-Katalog laufen in jedem modernen Browser.
:::

::: details Ersetzt AirReps Studio FlyCC, StarFun und BullSuper?
Am Desktop ja — AirReps Studio `v1.5.0` erreicht volle Parität mit **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) und **BullSuper** (HR) in einer einheitlichen Browser-Oberfläche ohne APK-Sideloading. Alle gespeicherten Einstellungen — EQ-Kurven (4 TB-Flash-Slots & Huilian SLEQ v2 Flash-Speicher), Stiel-Belegungen, ANC-Szenen/Regler, Firmware und Popup-Status — werden direkt im Speicher der Kopfhörer abgelegt und bleiben auf iPhone, iPad, Android und Mac erhalten.
:::

::: details Fügt AirReps Studio v1.5.0 echtes Apple iCloud Connect zu TigerBuilder-Modellen hinzu?
Ja. Das Flashen der enthaltenen Firmware **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) oder **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) in AirReps Studio `v1.5.0` aktiviert **echtes Apple iCloud Connect (`MagicPairing CID 0x0030`)** mit AES-SIV-Verschlüsselung, L/R-Bud-AWS-Sync und BLE-RPA-Rotation — zusammen mit On-Bud-`0x0431`-SHA-256-Verifizierung und 15 % sanfteren gepufferten 48-kHz-AirPods-Pro-Tönen ohne Abschneiden. Auf der Pro 3 V7 TB enthält `ULTRA v1.5.0` außerdem Live Translation (mit einem Apple-Intelligence-kompatiblen iPhone) und das wiederhergestellte iOS-Popup.
:::

::: details Kann AirReps Studio das iOS-Popup auf AirPods Pro 3 V7 TB wiederherstellen?
Ja. Bei **AirPods Pro 3 V7 TB** (TigerBuilder) kannst du in AirReps Studio das iOS-Popup wieder einschalten und deine Seriennummer mit einem Klick wiederherstellen oder die Community-Firmware **`V310.1.865.10.ULTRA.v1.5.0`** mit **echtem Apple iCloud Connect**, **Live Translation** (mit einem Apple-Intelligence-kompatiblen iPhone), 15 % sanfteren gepufferten 48-kHz-AirPods-Pro-Tönen, ohne Grundrauschen und mit wiederhergestelltem iOS-Popup direkt über Chrome oder Edge flashen — ganz ohne Android-Handy.
:::

::: details Ist das Flashen von Huilian-Firmware in AirReps Studio sicher?
Huilian-`.up`-OTA-Flashen ist als **Experimentell (Auf eigenes Risiko)** gekennzeichnet, da StarFuns Huilian-Protokoll jeden Hörer einzeln nacheinander flasht und ein höheres Risiko birgt als TigerBuilders Dual-Bud-FOTA. AirReps Studio minimiert das Risiko durch lokale Prüfung von `CONFIG`, Partitionstabellen, CRC-16 und SHA-256 sowie verpflichtende Vorab-Checks (beide Hörer außerhalb des Cases, mindestens 40 % Akku) — flashe dennoch nur verifizierte `.up`-Dateien für dein exaktes Modell und trenne Multipoint.
:::

::: details Warum erkennt AirReps Studio meine AirPods-Replikate nicht?
Prüfe zuerst, ob du Desktop-**Chrome oder Edge** nutzt, ob die Kopfhörer **bereits in den Bluetooth-Einstellungen deines Computers gekoppelt** sind, **beide Hörer außerhalb des Cases** liegen und **FlyCC, StarFun oder BullSuper auf deinem Smartphone geschlossen** sind (nur eine App darf den Bluetooth-Steuerkanal belegen). Probiere unter macOS bei einem **AB1562AE**-Paar den **BLE-GATT-(Beta)**-Fallback aus. Wenn Studio weiterhin keine Verbindung findet, nutzt dein Paar wahrscheinlich einen günstigen Jieli- oder Bluetrum-Chip statt TigerBuilder, Huilian oder HR.
:::
