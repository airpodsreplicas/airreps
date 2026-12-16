---
title: 'AirReps Studio: Kostenlose Browser-App für AirPods-Repliken'
description: 'Verwende AirReps Studio v1.5.0 in Chrome oder Edge (Bluefy auf dem iPhone) als kostenlose Alternative zu FlyCC, StarFun & BullSuper auf PC, Mac, Android und iPhone — flashe ULTRA v1.5.0 (von einem Computer oder Android-Gerät) für echte Apple iCloud Connect-Funktion auf Pro 3 V7 TB & Pro 2 V5.3 TB, 10-Band-EQ & ANC.'
category: Deine Repliken verwenden
order: 1
---
# AirReps Studio: Die kostenlose Browser-Begleit-App für AirPods-Replikate

![AirReps Studio — Deine AirReps, vollständig freigeschaltet](/images/airreps-studio/banner.png)

::: tip Starte AirReps Studio v1.5.0 — echte Apple-iCloud-Verbindung für TigerBuilder, kostenlos und ohne Installation
Überspringe das Sideloading von APKs oder den Wechsel zwischen separaten Smartphone-Apps. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) verbindet sich direkt mit **TigerBuilder (Airoha)**-, **Huilian**- und **HR**-AirPods-Replikaten in **Chrome oder Edge** unter Windows und Mac. Auf Smartphones läuft es in **Chrome** unter Android und im kostenlosen Browser **Bluefy** auf iPhone und iPad für TigerBuilder (Huilian auf Smartphones ist ungetestet; HR-Ohrhörer benötigen einen Computer) — und bringt **echte Apple-iCloud-Verbindung (`MagicPairing CID 0x0030`)** auf **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) und **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), vollständig lokal in deinem Browser und mit quelloffenem Code auf **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">AirReps Studio öffnen →</a></p>

> **Kurzantwort:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) ist eine kostenlose, quelloffene Web-Begleit-App für **Windows, Mac, Linux, Android und iPhone/iPad** (Chrome oder Edge; Bluefy auf dem iPhone), die am Computer **vollständige Funktionsgleichheit** mit **FlyCC** (TigerBuilder), **StarFun** (Huilian) und **BullSuper** (HR) bietet — ohne Installation. In **`v1.5.0`** kommt **echte Apple-iCloud-Verbindung (`MagicPairing CID 0x0030` mit AES-SIV, AWS-Synchronisierung der linken/rechten Ohrhörer und BLE-RPA-Rotation)** für **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) und **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) hinzu, ebenso **SHA-256-Verifizierung direkt auf den Ohrhörern per `0x0431`**, um 15 % sanftere, gepolsterte 48-kHz-AirPods-Pro-Klänge ohne abruptes Abschneiden, explizite Revisionskennzeichnungen **`.v1.5.0`** und ein **BLE-GATT-Fallback (Beta)** für macOS AB1562AE — neben dauerhaftem **Live-EQ mit 10 Bändern**, dem **Acoustic Sound Check Lab**, ANC-Szenen und Reglern für die Intensität, 3×3-Hörunterstützung, AirPods-Max-Steuerung, Stiel-Neubelegung, Kopfgesten, Live-Laderinganzeigen sowie der Wiederherstellung des iOS-Pop-ups und der Seriennummer mit einem Klick.

Jahrelang bedeutete das Anpassen von AirPods-Replikaten, zwischen proprietären Mobil-Apps zu wechseln — FlyCC für TigerBuilder, StarFun für Huilian, BullSuper für HR — und für bestimmte Firmware-Anpassungen oder Pop-up-Korrekturen ein Android-Gerät zu benötigen. **AirReps Studio** vereint alle drei Chipsatz-Ökosysteme in einem schnellen, transparenten Webstudio, das direkt über Web Serial Bluetooth RFCOMM mit den gekoppelten Ohrhörern kommuniziert (plus **BLE-GATT-Fallback (Beta)** für macOS AB1562AE). Es wird nichts auf einen Server hochgeladen; jeder Protokollframe, jede SHA-256-Firmwareprüfung per `0x0431` direkt auf den Ohrhörern und jeder Audiotest läuft lokal in deinem Browser.

<CommunityCta variant="apps" />

## Funktioniert auf jeder Plattform {#works-on-every-platform}

AirReps Studio läuft im Browser, du musst also nichts installieren. Wähle die Zeile für dein Gerät:

| Plattform | Browser | Funktionen | Hinweise |
| :--- | :--- | :--- | :--- |
| **Windows** | Chrome oder Edge | Alles: Einstellungen, EQ, Firmware flashen | Die zuverlässigste Wahl zum Flashen. Unter Linux funktioniert es genauso. |
| **Mac** | Chrome oder Edge | Alles: Einstellungen, EQ, Firmware flashen | Verbindet sich über den Browser via Web Serial oder Bluetooth. Siehe [Verbindung am Computer](#on-a-computer-windows-mac-linux). |
| **Android** | Chrome | Einstellungen, EQ und Firmware-Flashen (TigerBuilder) | Verbindung über Bluetooth LE. Das Flashen dauert länger als am Computer. Huilian über BLE ist ungetestet. Für HR-Ohrhörer (BullSuper): Computer verwenden. |
| **iPhone / iPad** | [Bluefy](https://apps.apple.com/app/id1492822055) (kostenlos) | Verbinden, EQ, ANC und Steuerung | Getestet mit AirPods Pro 3 V7 TB. Safari, Chrome und Firefox unter iOS können keine Verbindung herstellen. Siehe [die Schritte fürs iPhone](#on-iphone-or-ipad). |

::: tip Firmware flashen? Verwende einen Computer
Das Flashen von Firmware funktioniert am zuverlässigsten in Chrome oder Edge unter Windows oder Mac. Verwende Studio auf dem iPhone für Einstellungen, EQ und ANC und flashe die Firmware am Computer.
:::

::: info Native iPhone-App
Die Community diskutiert eine native iOS-Portierung, und Beiträge dazu sind willkommen. Du musst darauf nicht warten: Studio funktioniert schon heute auf dem iPhone mit Bluefy.
:::

## Neu in AirReps Studio v1.5.0

- **Echte Apple-iCloud-Verbindung (`MagicPairing CID 0x0030`):** Sowohl **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) als auch **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) unterstützen jetzt authentisches Apple MagicPairing mit **AES-SIV-Verschlüsselung**, **AWS-Schlüsselsynchronisierung der linken/rechten Ohrhörer** und **BLE-RPA-Rotation** — für nahtloses Wechseln der iCloud-Verbindung zwischen iPhone, iPad und Mac bei gleichzeitiger Beibehaltung der Bluetooth-Multipoint-Verbindung mit 3 Geräten.
- **SHA-256-Verifizierung direkt auf den Ohrhörern per `0x0431`:** Verifiziert die geschriebene Firmwarepartition direkt auf dem Silizium der Ohrhörer via RACE `0x0431` SHA-256, bevor der Neustart bestätigt wird.
- **Um 15 % sanftere, gepolsterte 48-kHz-AirPods-Pro-Klänge ohne abruptes Abschneiden:** Die gebündelte Firmware `ULTRA v1.5.0` verwendet um 15 % leisere, gepolsterte 48-kHz-Klänge ohne abruptes Abschneiden, sodass Töne weder übersteuern noch abrupt abbrechen.
- **Explizite Revisionskennzeichnungen `.v1.5.0`:** Gebündelte ULTRA-Builds tragen eindeutige Versionssuffixe `.v1.5.0` (`V310.1.865.10.ULTRA.v1.5.0` und `V310.1.705.59.ULTRA.v1.5.0`), sodass du sofort erkennen kannst, welche Revision auf deinen Ohrhörern installiert ist.
- **BLE-GATT-Fallback (Beta) für macOS AB1562AE:** Verbindet Airoha-Modelle mit AB1562AE (wie AirPods Pro 2 V5.2 TB oder AirPods Max V3 TB) über Web Bluetooth BLE GATT, wenn macOS RFCOMM Serial nicht verfügbar ist.

## Unterstützte Chipsätze und ersetzte Begleit-Apps

AirReps Studio erkennt automatisch, welches Chipsatzprotokoll deine Ohrhörer verwenden. So wird es zu einer echten **FlyCC-Alternative für PC und Mac**, einer **StarFun-Web-Alternative** und einem **Ersatz für HR BullSuper**:

| Chipsatzfamilie | Ersetzte Mobil-App | Beispiele für Replikatmodelle | Protokoll | Zentrale Funktionen in AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/de/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY über SPP (+ BLE-GATT-Fallback Beta unter macOS AB1562AE) | Automatische Bestätigung des Dual-Bud-FOTA-Updates mit SHA-256-Verifizierung per `0x0431` direkt auf den Ohrhörern, **`ULTRA v1.5.0`**-Firmware (**echte Apple-iCloud-Verbindung `MagicPairing CID 0x0030`** für Pro 3 V7 TB und Pro 2 V5.3 TB, Live-Übersetzung, Pop-up-Wiederherstellung und um 15 % sanftere, gepolsterte 48-kHz-Klänge), Wiederherstellung des iOS-Pop-ups und der Seriennummer mit einem Klick, Live-PEQ mit 10 Bändern (4 Flash-Speicherplätze), ANC und FlyCC-ANC-Szenen (`Traffic / Indoor / Meditation`), Windempfindlichkeit, Kalibrierung/Synchronisierung des Raumklang-Gyroskops, Anrufsteuerung (Anruf beenden), L/R-Regler für die In-Ear-Empfindlichkeit (mit Zurücksetzen auf 40 %), Druckempfindlichkeit und Timing, AirPods-Max-Steuerung (Digital Crown, ANC-Tastenzyklus, Headset-Stil), „Meine Ohrhörer suchen“, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/de/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | LFSR-Handshake, ANC / Adaptiv / Wind, Konversationserkennung, Personalisierte Lautstärke, Reduzierung lauter Geräusche, Raumklang, 3×3-Hörunterstützung + getrennte L/R-Regler, integrierter EQ und Live-EQ mit 10 Bändern + **SLEQ v2 Flash Save/Read** (bleibt nach Neustarts erhalten), kontextabhängige Neubelegung der Stiele, Live-Laderinganzeigen und Statusmeldungen, experimentelles `.up`-OTA-Flashen *(Vorsicht geboten)* |
| **HR** (BullSuper-Airoha-Builds) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, ältere HR-Geräte | BullSuper AT über SPP `0x1101` | Vollständige AT-over-SPP-Funktionsgleichheit: ANC / Aus / Transparenz / Adaptiv, ANC- und Transparenz-Regler, integrierte EQ-Voreinstellungen, Neubelegung der Stiele + 4-Modi-ANC-Zyklusmaske, Druckempfindlichkeit je Ohrhörer, Game Mode, Voice Wake, iOS-Pop-up, In-Ear, Konversationserkennung, Kopfgesten (Annehmen durch Nicken/Schütteln), Schreiben der Seriennummern von Case / links / rechts, Live-Laderinganzeigen, Hardware-/Case-Metadaten und QC-Kartenexport |

Wenn deine Ohrhörer nicht auf TigerBuilder-, Huilian- oder HR-Protokolle reagieren, verwenden sie wahrscheinlich einen günstigen Jieli- oder Bluetrum-Chip ohne Protokoll für eine Begleit-App.

![AirReps-Studio-Desktop-Oberfläche für TigerBuilder-, Huilian- und HR-Ohrhörer](/images/airreps-studio/studio-hero.png)

## Zentrale Funktionen in AirReps Studio

### 1. Benutzerdefiniertes Firmware-Flashen, echte iCloud-Verbindung und iOS-Pop-up-Wiederherstellung

Mit AirReps Studio kannst du **die Firmware von AirPods-Replikaten direkt im Browser aktualisieren**, ohne nicht vertrauenswürdige APKs per Sideloading zu installieren oder Terminalbefehle auszuführen:

- **Automatisches Bestätigen verifizierter TigerBuilder-/Airoha-FOTA-Updates für beide Ohrhörer:** Jeder gebündelte offizielle und Community-Build wird lokal per SHA-256-Prüfsumme verifiziert, mit dem Zielchipsatz abgeglichen und nach dem Flashen mit einer **SHA-256-Verifizierung per `0x0431` direkt auf den Ohrhörern** bestätigt — so bleiben linke und rechte Ohrhörer beim Neustart synchronisiert.
- **Gebündelte Firmware `ULTRA v1.5.0` mit echter Apple-iCloud-Verbindung:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Bietet **echte Apple-iCloud-Verbindung (`MagicPairing CID 0x0030` mit AES-SIV, AWS-Synchronisierung der linken/rechten Ohrhörer und BLE-RPA-Rotation)**, **Live-Übersetzung** (mit einem Apple-Intelligence-kompatiblen iPhone), **um 15 % sanftere, gepolsterte 48-kHz-AirPods-Pro-Klänge ohne abruptes Abschneiden**, **kein Rauschen im Leerlauf** und das **wiederhergestellte native iOS-Kopplungs-Pop-up** — mit expliziter Revisionskennzeichnung `.v1.5.0`.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Bringt dieselbe **echte Apple-iCloud-Verbindung (`MagicPairing CID 0x0030`)**, **um 15 % sanftere, gepolsterte 48-kHz-AirPods-Pro-Klänge ohne abruptes Abschneiden** und die explizite Revisionskennzeichnung `.v1.5.0` in den Spitzen-Build für Pro 2 TigerBuilder.
- **iOS-Pop-up-Umschaltung und Seriennummernverwaltung mit einem Klick:** Möchtest du die animierte iOS-Verbindungskarte auf einem Pro 3 V7 TB wiederherstellen oder deaktivieren, ohne ein Android-Smartphone zu besitzen? Schalte die Pop-up-Option um und stelle deine Seriennummer mit einem Klick direkt in Studio wieder her (siehe auch unseren ausführlichen [Leitfaden zum iOS-Pop-up](/de/articles/airpods-popup-toggle)).
- **Experimentelles Huilian-`.up`-OTA-Flashen (Vorsicht geboten):** Huilian-Besitzer können ein StarFun-`.up`-Firmwarepaket direkt auf die Registerkarte „Firmware“ ziehen. AirReps Studio überprüft lokal den `CONFIG`-Header, die `FIRM`-/`OTAP`-Partitionstabelle, CRC-16/CCITT und SHA-256. Anschließend führt es strenge Prüfungen vor dem Flashen durch (beide Ohrhörer aus dem Case und verbunden, Akku **≥ 40 % und nicht am Laden** sowie bestätigte OTA-Unterstützung durch `C013`) und verlangt vor dem Flashen eine ausdrückliche Bestätigung **Vorsicht geboten**.

![Experimenteller .up-OTA-Firmware-Flasher von AirReps Studio StarFun für Huilian mit Sicherheitsprüfungen vor dem Flashen](/images/airreps-studio/huilian-ota.png)

::: warning Das Flashen von Huilian-OTA-Firmware ist riskanter als TigerBuilder-FOTA
Anders als TigerBuilder-Updates mit Synchronisierung beider Ohrhörer flasht StarFun Huilian-Ohrhörer **nacheinander einzeln**: Nachdem der erste Ohrhörer fertig geflasht und neu gestartet wurde, verbindest du dich erneut und flasht den zweiten Ohrhörer mit exakt demselben `.up`-Image (sofern deine Firmware keine Dual-Sync-Funktion unterstützt). Deaktiviere immer Multipoint auf anderen Smartphones, lass beide Ohrhörer aus dem Case und flashe niemals eine nicht verifizierte `.up`-Datei. Lies vor dem Flashen eines beliebigen Chipsatzes [So aktualisierst du die Firmware gefälschter AirPods sicher](/de/articles/how-to-update-fake-airpods-firmware).
:::

### 2. Live-parametrischer EQ mit 10 Bändern und Acoustic Sound Check Lab

Viele Replikat-Chargen haben ab Werk zu viel Bass oder eine leichte Schärfe in den oberen Mitten. AirReps Studio bietet dir einen parametrischen **Echtzeit-EQ mit 10 Bändern**, der direkt auf den Hardware-DSP deiner Ohrhörer schreibt. So bleibt deine Abstimmung erhalten, wenn du die Ohrhörer mit iPhone, iPad, Android oder Mac verwendest:

- **Echtzeitkurve und ausgewählte Voreinstellungen:** Beginne mit **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** oder **Warm & Smooth** und verschiebe dann beim Musikhören live eines der 10 Bänder.
- **Dauerhafter Hardware-EQ über alle 3 Chipsätze hinweg:** Speichere bis zu **4 benutzerdefinierte PEQ-Flash-Speicherplätze** auf TigerBuilder-Ohrhörern, nutze integrierten EQ und Live-EQ mit 10 Bändern samt **SLEQ v2 Flash Save/Read** (bleibt nach Neustarts erhalten) auf Huilian oder wechsle bei HR zwischen integrierten EQ-Voreinstellungen.
- **Discord-Freigabecodes in einer Zeile:** Exportiere jede EQ-Kurve als einzelne Zeichenfolge im Format `AIRREPS-EQ1:...`, um sie im AirReps-Discord zu teilen, oder füge den Code einer anderen Person ein, um sofort deren exakte 10-Band-Einstellung zu laden.

Direkt unter dem Equalizer befindet sich das vollständig eigenständige **Acoustic Sound Check & Audition Lab** — ein Web-Audio-Studio zum Testen deines EQs und der Qualitätskontrolle deiner Hardware:

- **Stereo- und Balanceprüfung (`L`, `L+R`, `R`, `L → C → R`):** Hart auf einen Kanal gelegte Studio-Klänge prüfen die Links-/Rechts-Ausrichtung, die Zentrierung und ob beide Treiber gleich laut sind.
- **ANC- und Dichtungs-Isolationsrauschgenerator:** Erzeugt **Kabinenbrummen** (tiefpassgefiltertes braunes Rauschen mit einem 95-Hz-Kabinenbrummen für ANC-Tests), **Café und Straße** (warmes rosa Rauschen, auf Umgebungsstimmen abgestimmt, für Transparenztests) und **Weißes Rauschen** (zur Prüfung der Ohrstöpselabdichtung und von Rauschen).
- **20-Hz–20-kHz-Treiber-Sweep und Frequenzanker:** Durchläuft den gesamten hörbaren Bereich oder spielt schnelle Töne ab (**40 Hz** Subbass, **100 Hz** Druck, **1 kHz** Gesang, **4 kHz** Präsenz, **10 kHz** Luft), um Treiberrasseln oder Ungleichgewicht zu erkennen.
- **Live-EQ-Referenzschleife:** Höre **Bass**, **Mitten** und **Luft** in einer Live-Schleife an; die optionale EQ-Vorschau im Browser wird automatisch ausgeschaltet, sobald Hardware verbunden ist, damit dein EQ nicht doppelt angewendet wird.

![AirReps-Studio-EQ-Voreinstellungen mit 10 parametrischen Bändern und Acoustic Sound Check Audition Lab](/images/airreps-studio/sound-check-lab.png)

### 3. Vollständige Funktionsgleichheit bei ANC, Audio, Hörunterstützung, Gesten und AirPods Max

AirReps Studio `v1.5.0` bietet Zugriff auf alle Low-Level-Steuerungen der drei Begleit-App-Ökosysteme — einschließlich Einstellungen, die iOS bei Replikaten ausblendet oder nicht synchronisiert:

- **Geräuschsteuerung, Szenen und Regler für die Intensität:** Wechsle bei allen drei Chipsätzen zwischen ANC, Transparenz, Adaptiv und Aus; wähle auf TigerBuilder FlyCC-**ANC-Szenen (`Traffic / Indoor / Meditation`)** und Windempfindlichkeit; passe auf Huilian **ANC / Adaptiv / Wind** an; und stelle bei HR die **ANC- und Transparenz-Regler** sowie eine **4-Modi-ANC-Zyklusmaske** ein.
- **Huilian-Hörunterstützung und intelligentes Audio:** Schalte **3×3-Hörunterstützung + getrennte L/R-Regler**, **Konversationserkennung**, **Personalisierte Lautstärke** und **Reduzierung lauter Geräusche** über den nativen StarFun-LFSR-Handshake frei.
- **Raumklang, Sensoren und AirPods-Max-Steuerung:** Kalibriere/synchronisiere das Gyroskop für Raumklang, passe die **L/R-Regler für die In-Ear-Empfindlichkeit** an (mit Zurücksetzen auf 40 %), aktiviere **„Meine Ohrhörer suchen“** und konfiguriere auf TigerBuilder die **AirPods-Max-Steuerung** (Drehrichtung der Digital Crown, ANC-Tastenzyklus und Headset-Stil).
- **Neubelegung der Stiele, Anrufsteuerung und HR-Extras:** Passe auf TigerBuilder Druckempfindlichkeit und Timing sowie die **Anrufsteuerung (Anruf beenden)** an; belege auf Huilian die Stiele mit dem **kontextabhängigen Stiel-Neubeleger** neu; und schalte auf HR **Druckempfindlichkeit je Ohrhörer**, **Game Mode**, **Voice Wake**, **iOS-Pop-up**, **In-Ear**, **Konversationserkennung** und **Kopfgesten (Annehmen durch Nicken/Schütteln)** um.

### 4. Identitätsreparatur, Live-Laderinganzeigen, teilbare QC-Karten und Advanced Lab

Für jedes verbundene Paar stehen eine vollständige Hardwareübersicht und Wartungswerkzeuge zur Verfügung:

- **Chipsatz, Firmware und Case-Metadaten überprüfen:** Prüfe sofort das genaue Silizium, die Firmwareversion (einschließlich der expliziten ULTRA-Revisionskennzeichnungen `.v1.5.0`) sowie HR-Hardware-/Case-Metadaten — nützlich direkt nach der Lieferung, um zu kontrollieren, ob du genau das bestellte Modell erhalten hast.
- **Bluetooth-Namen und Seriennummern je Ohrhörer reparieren:** Behebe abweichende Bluetooth-Namen des linken und rechten Ohrhörers in allen gespeicherten Datensätzen beider Ohrhörer und prüfe oder schreibe die Seriennummern von Case, linkem und rechtem Ohrhörer bei TigerBuilder- und HR-Builds.
- **Live-Laderinganzeigen und Statusmeldungen:** Beobachte in Echtzeit die Ladestände des linken Ohrhörers, des rechten Ohrhörers und des Case sowie passive Statusmeldungen, ohne die Audiowiedergabe zu unterbrechen.
- **Teilbare QC-Karten:** Exportiere eine übersichtliche Hardware-Prüfkarte mit Chipsatz, Firmware und Status, die du auf Reddit oder Discord teilen kannst, wenn du um eine Qualitätskontrolle bittest.
- **Advanced Lab:** Power-User und Entwickler erhalten einen **NVKEY-Inspektor**, einen **Firmware-Dumper** und eine **Live-Paketkonsole** für tiefgreifende Diagnosen.

## So verbindest du deine Ohrhörer (Schritt für Schritt)

AirReps Studio erfordert **keine Softwareinstallation**. Befolge die Schritte für dein Gerät.

### Am Computer (Windows, Mac, Linux) {#on-a-computer-windows-mac-linux}

1. **Kopple deine Ohrhörer mit dem Computer** über die Systemeinstellungen von macOS, die Bluetooth-Einstellungen von Windows oder den Bluetooth-Manager deiner Linux-Distribution.
2. **Nimm beide Ohrhörer aus dem Ladecase**, damit sie verbunden und aktiv bleiben.
3. **Schließe alle Mobil-Begleit-Apps** (`FlyCC`, `StarFun` oder `BullSuper`) auf deinem Smartphone — Bluetooth-RFCOMM-Steuerkanäle können immer nur von einer App gleichzeitig verwendet werden.
4. Öffne **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** in **Google Chrome** oder **Microsoft Edge** (Desktop-Browser mit Unterstützung für Web Serial Bluetooth RFCOMM und Web Bluetooth).
5. Klicke auf **Ohrhörer verbinden**, wähle deine gekoppelten AirPods-Replikate im Bluetooth-Portdialog des Browsers aus und warte einige Sekunden, bis Studio deinen Chipsatz erkannt und deine Live-Einstellungen geladen hat. *(Wenn unter macOS bei einem Huilian- oder **AB1562AE**-Paar RFCOMM nicht aufgeführt ist, verwende **Über macOS Bridge verbinden** oder **Über BLE verbinden (Beta)**.)*

### Unter Android

1. Öffne **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** in **Chrome** auf deinem Smartphone.
2. Nimm beide Ohrhörer aus dem Case und schließe FlyCC oder StarFun.
3. Tippe auf **Über BLE verbinden (Beta)** und wähle deine Ohrhörer aus der Liste aus.

TigerBuilder-Ohrhörer unterstützen Live-Steuerung, ANC, EQ, die iOS-Pop-up-Umschaltung und Firmware-Updates über Bluetooth LE. Ein Firmware-Update über BLE dauert etwa 15–20 Minuten statt ungefähr 8 Minuten am Computer. Huilian über BLE ist ungetestet. Für HR-Ohrhörer (BullSuper) benötigst du einen Computer.

### Auf iPhone oder iPad {#on-iphone-or-ipad}

Studio funktioniert auf iPhone und iPad im kostenlosen Browser **[Bluefy](https://apps.apple.com/app/id1492822055)** über Bluetooth LE. Safari, Chrome und Firefox bieten unter iOS kein Web Bluetooth und können daher keine Verbindung herstellen.

1. Installiere **[Bluefy](https://apps.apple.com/app/id1492822055)** aus dem App Store.
2. Öffne **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** in Bluefy.
3. Nimm die Ohrhörer aus dem Case.
4. Tippe in den iOS-**Einstellungen → Bluetooth** neben ihnen auf **ⓘ** und wähle **Trennen**.
5. Lass echte AirPods in ihrem Case.
6. Tippe in Studio auf **Über BLE verbinden (Beta)** und wähle deine Ohrhörer aus der Liste aus. Ignoriere Lautsprecher (ein Sonos-Lautsprecher erscheint als „S24 … LE“) und andere Geräte.
7. Wenn nichts angezeigt wird, lege die Ohrhörer für 5 Sekunden zurück ins Case, nimm sie heraus und versuche es erneut.

Getestet mit AirPods Pro 3 V7 TB (TigerBuilder): Verbindung, EQ, ANC und Steuerung funktionieren. Huilian über Bluetooth auf dem iPhone ist ungetestet. Für HR-Ohrhörer (BullSuper) und zum Flashen von Firmware verwende einen Computer mit Chrome oder Edge.

::: tip Noch keine Ohrhörer zur Hand? Probiere die Offline-Werkzeuge und Simulatoren aus
Der **10-Band-Equalizer**, das **Acoustic Sound Check Lab** und der **Firmwarekatalog** funktionieren in jedem modernen Browser, ohne dass Hardware verbunden sein muss. Du kannst außerdem die gesamte Oberfläche sofort mit den integrierten Hardwaresimulatoren erkunden: [TigerBuilder-Demo](https://studio.airpodsreplicas.com/?demo=tb), [Huilian-Demo](https://studio.airpodsreplicas.com/?demo=huilian) oder [HR-Demo](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Verwandte Anleitungen

- Entdecke alle Begleitwerkzeuge für Mobilgeräte und Desktop unter [Nützliche Apps](/de/useful-apps).
- Du benötigst die Mobil-App für Airoha-Modelle? Lies unseren [FlyCC-App-Leitfaden](/de/articles/flycc-app-guide).
- Verwendest du ein Huilian-Paar unter Android oder iPhone? Lies unseren [StarFun-App-Leitfaden](/de/articles/starfun-app-guide).
- Lies die wichtigsten Regeln zur Vermeidung eines Defekts unter [So aktualisierst du die Firmware gefälschter AirPods sicher](/de/articles/how-to-update-fake-airpods-firmware).
- Möchtest du nur die iOS-Verbindungskarte oder die Seriennummer ändern? Siehe [Das iOS-AirPods-Pop-up ein- oder ausschalten](/de/articles/airpods-popup-toggle).

## Häufig gestellte Fragen

::: details Ist AirReps Studio kostenlos und quelloffen?
Ja. AirReps Studio ist zu 100 % kostenlos, steht unter der MIT-Lizenz und wird als quelloffene Software von der AirReps-Community auf [GitHub](https://github.com/airpodsreplicas/airreps-studio) gepflegt. Alles läuft lokal in deinem Browser — ohne Konten, Tracking oder das Hochladen von Firmwaredateien auf einen Server.
:::

::: details Funktioniert AirReps Studio unter Mac, Windows, Linux, Android und iPhone?
Ja. Unter **Windows, Mac und Linux** verwendest du **Chrome** oder **Edge**: Alles funktioniert, einschließlich Firmware-Flashen. Unter **Android** verwendest du **Chrome**: Die Verbindung erfolgt über Bluetooth LE für Einstellungen, EQ und Flashen. Auf **iPhone und iPad** verwendest du den kostenlosen Browser **[Bluefy](https://apps.apple.com/app/id1492822055)**: Verbinden, EQ, ANC und Steuerung funktionieren (getestet mit AirPods Pro 3 V7 TB). Safari, Chrome und Firefox unter iOS können keine Verbindung herstellen. HR-Ohrhörer (BullSuper) benötigen auf allen Plattformen einen Computer. Auf dem iPhone musst du Firmware ebenfalls am Computer flashen. Der EQ-Designer, das Sound Check Lab und der Firmwarekatalog funktionieren in jedem modernen Browser. Siehe [Funktioniert auf jeder Plattform](#works-on-every-platform).
:::

::: details Ersetzt AirReps Studio FlyCC, StarFun und BullSuper?
Auf dem Desktop: ja — AirReps Studio `v1.5.0` bietet in einer einheitlichen Browseroberfläche vollständige Funktionsgleichheit mit **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) und **BullSuper** (HR), ohne APKs per Sideloading zu installieren. Alle gespeicherten Einstellungen — einschließlich EQ-Kurven (4 Flash-Speicherplätze bei TB und Huilian SLEQ v2 Flash Save), Stiel-Neubelegungen, ANC-Szenen/-Regler, Firmware und Pop-up-Status — werden direkt im internen Speicher der Ohrhörer abgelegt und bleiben erhalten, wenn du sie mit iPhone, iPad, Android oder Mac verwendest.
:::

::: details Fügt AirReps Studio v1.5.0 TigerBuilder-Modellen eine echte Apple-iCloud-Verbindung hinzu?
Ja. Das Flashen der gebündelten Firmware **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) oder **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) in AirReps Studio `v1.5.0` aktiviert **echte Apple-iCloud-Verbindung (`MagicPairing CID 0x0030`)** mit AES-SIV-Verschlüsselung, AWS-Synchronisierung der linken/rechten Ohrhörer und BLE-RPA-Rotation — zusätzlich zur SHA-256-Verifizierung per `0x0431` direkt auf den Ohrhörern und um 15 % sanfteren, gepolsterten 48-kHz-AirPods-Pro-Klängen ohne abruptes Abschneiden. Auf Pro 3 V7 TB enthält `ULTRA v1.5.0` außerdem Live-Übersetzung (mit einem Apple-Intelligence-kompatiblen iPhone) und das wiederhergestellte iOS-Kopplungs-Pop-up.
:::

::: details Kann AirReps Studio das iOS-Pop-up auf AirPods Pro 3 V7 TB wiederherstellen?
Ja. Mit **AirPods Pro 3 V7 TB** (TigerBuilder) kannst du in AirReps Studio das iOS-Kopplungs-Pop-up wieder einschalten und deine Seriennummer mit einem Klick wiederherstellen oder die Community-Firmware **`V310.1.865.10.ULTRA.v1.5.0`** flashen. Sie enthält **echte Apple-iCloud-Verbindung**, **Live-Übersetzung** (auf einem Apple-Intelligence-kompatiblen iPhone), um 15 % sanftere 48-kHz-AirPods-Pro-Klänge, kein Rauschen im Leerlauf und das wiederhergestellte iOS-Pop-up — alles direkt in Chrome oder Edge, ganz ohne Android-Smartphone.
:::

::: details Ist das Flashen von Huilian-Firmware in AirReps Studio sicher?
Das Flashen von Huilian-`.up`-OTA-Firmware ist als **Experimentell (Vorsicht geboten)** gekennzeichnet, weil StarFuns Huilian-Protokoll die Ohrhörer nacheinander einzeln flasht und ein höheres Risiko eines irreparablen Defekts birgt als TigerBuilder-FOTA mit Synchronisierung beider Ohrhörer. AirReps Studio senkt das Risiko, indem es `CONFIG`, Partitionstabellen, CRC-16 und SHA-256 lokal überprüft und sicherstellt, dass beide Ohrhörer aus dem Case genommen wurden und mindestens 40 % Akkuladung haben, bevor die Flash-Schaltfläche freigeschaltet wird. Flashe dennoch nur verifizierte `.up`-Builds für dein exaktes Modell und trenne alle Multipoint-Verbindungen.
:::

::: details Warum erkennt AirReps Studio meine AirPods-Replikate nicht?
Verwende auf dem iPhone Bluefy und befolge [die Schritte fürs iPhone](#on-iphone-or-ipad). Prüfe am Computer zuerst, ob du **Chrome oder Edge** verwendest, deine Ohrhörer in den Bluetooth-Einstellungen des Computers **bereits gekoppelt** sind und **beide Ohrhörer aus dem Case genommen wurden**. Schließe außerdem **FlyCC, StarFun oder BullSuper** auf deinem Smartphone (nur eine App kann den Bluetooth-Steuerkanal gleichzeitig belegen). Probiere unter macOS mit einem **AB1562AE**-Paar den **BLE-GATT-Fallback (Beta)** aus. Wenn Studio weiterhin nicht mit den Ohrhörern kommunizieren kann, verwendet dein Paar wahrscheinlich einen günstigen Jieli- oder Bluetrum-Chip statt TigerBuilder-, Huilian- oder HR-Silizium.
:::
