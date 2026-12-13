---
title: 'AirReps Studio: Kostenlose Browser-App für AirPods-Repliken'
description: 'Nutze AirReps Studio v1.5.0 in Chrome oder Edge als kostenlose FlyCC-, StarFun- und BullSuper-Alternative auf PC und Mac – flashe ULTRA v1.5.0 für echtes Apple iCloud Connect auf Pro 3 V7 TB und Pro 2 V5.3 TB, 10-Band-EQ und ANC.'
category: Deine Reps verwenden
order: 1
---
# AirReps Studio: Die kostenlose Browser-Begleit-App für AirPods-Nachbauten

![AirReps Studio — Deine AirReps, vollständig freigeschaltet](/images/airreps-studio/banner.png)

::: tip AirReps Studio v1.5.0 starten — echte Apple-iCloud-Verbindung für TigerBuilder, kostenlos und ohne Installation
Kein Sideloading von APKs oder Wechseln zwischen separaten Smartphone-Apps mehr. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) verbindet sich direkt mit **TigerBuilder (Airoha)**-, **Huilian**- und **HR**-AirPods-Nachbauten in **Chrome oder Edge** auf dem Desktop — und bringt **echte Apple-iCloud-Verbindung (`MagicPairing CID 0x0030`)** auf **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) und **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), vollständig lokal in deinem Browser und mit Open-Source-Code auf **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">AirReps Studio öffnen →</a></p>

> **Kurzantwort:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) ist eine kostenlose Open-Source-Web-Begleit-App für **Mac, Windows und Linux** (Chrome oder Edge), die **den vollen Funktionsumfang** von **FlyCC** (TigerBuilder), **StarFun** (Huilian) und **BullSuper** (HR) bietet — ganz ohne Installation. In **`v1.5.0`** wird **echte Apple-iCloud-Verbindung (`MagicPairing CID 0x0030` mit AES-SIV, AWS-Synchronisierung der linken und rechten Ohrhörer sowie BLE-RPA-Rotation)** für **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) und **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **`0x0431`-SHA-256-Verifizierung direkt auf den Ohrhörern**, **15 % sanftere, gepolsterte 48-kHz-AirPods-Pro-Töne ohne Abschneiden**, explizite **`.v1.5.0`-Revisionskennzeichnungen** und eine **BLE-GATT-Ausweichoption (Beta)** für macOS AB1562AE eingeführt — zusätzlich zu dauerhaftem **10-Band-Live-EQ**, dem **Acoustic Sound Check Lab**, ANC-Szenen und -Reglern, 3×3-Hörunterstützung, AirPods-Max-Steuerung, Stielgesten-Belegung, Kopfgesten, Live-Laderingen und der Wiederherstellung von iOS-Popup und Seriennummer mit einem Klick.

Jahrelang bedeutete das Abstimmen von AirPods-Nachbauten, zwischen proprietären Mobil-Tools zu wechseln — FlyCC für TigerBuilder, StarFun für Huilian, BullSuper für HR — und für bestimmte Firmware-Anpassungen oder Popup-Reparaturen ein Android-Gerät zu benötigen. **AirReps Studio** vereint alle drei Chipsatz-Ökosysteme in einem schnellen, transparenten Desktop-Webstudio, das direkt über Web Serial Bluetooth RFCOMM mit deinen gekoppelten Ohrhörern kommuniziert (zuzüglich einer **BLE-GATT-Ausweichoption (Beta)** für macOS AB1562AE). Es wird nichts auf einen Server hochgeladen; jedes Protokoll-Frame, jede `0x0431`-SHA-256-Firmwareprüfung direkt auf den Ohrhörern und jeder Audiotest laufen lokal in deinem Browser.

<CommunityCta variant="apps" />

## Neu in AirReps Studio v1.5.0

- **Echte Apple-iCloud-Verbindung (`MagicPairing CID 0x0030`):** Sowohl **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) als auch **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) unterstützen jetzt authentisches Apple MagicPairing mit **AES-SIV-Verschlüsselung**, **AWS-Schlüsselsynchronisierung zwischen linkem und rechtem Ohrhörer** und **BLE-RPA-Rotation** — für nahtloses Umschalten der iCloud-Verbindung zwischen iPhone, iPad und Mac bei gleichzeitiger Bluetooth-Multipoint-Verbindung mit drei Geräten.
- **`0x0431`-SHA-256-Verifizierung direkt auf den Ohrhörern:** Überprüft die geschriebene Firmware-Partition direkt auf dem Silizium der Ohrhörer mittels RACE-`0x0431`-SHA-256, bevor der Neustart bestätigt wird.
- **15 % sanftere, gepolsterte 48-kHz-AirPods-Pro-Töne ohne Abschneiden:** Die mitgelieferte Firmware `ULTRA v1.5.0` nutzt um 15 % sanftere, gepolsterte 48-kHz-Töne ohne Abschneiden, damit Töne niemals verzerren oder abrupt abgeschnitten werden.
- **Explizite `.v1.5.0`-Revisionskennzeichnungen:** Mitgelieferte ULTRA-Builds haben eindeutige `.v1.5.0`-Versionssuffixe (`V310.1.865.10.ULTRA.v1.5.0` und `V310.1.705.59.ULTRA.v1.5.0`), damit du auf einen Blick erkennen kannst, welche Revision auf deinen Ohrhörern installiert ist.
- **BLE-GATT-Ausweichoption (Beta) für macOS AB1562AE:** Verbindet sich über Web Bluetooth BLE GATT mit Airoha-AB1562AE-Modellen (wie AirPods Pro 2 V5.2 TB oder AirPods Max V3 TB), wenn macOS RFCOMM Serial nicht bereitstellt.

## Unterstützte Chipsätze und ersetzte Begleit-Apps

AirReps Studio erkennt automatisch, welches Chipsatzprotokoll deine Ohrhörer verwenden. Damit ist es eine echte **FlyCC-Alternative für PC und Mac**, **StarFun-Web-Alternative** und ein **Ersatz für HR BullSuper**:

| Chipsatzfamilie | Ersetzte Mobil-App | Beispielmodelle der Nachbauten | Protokoll | Wichtige Funktionen von AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/de/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY über SPP (+ BLE-GATT-Ausweichoption Beta auf macOS AB1562AE) | Automatische Dual-Ohrhörer-FOTA mit `0x0431`-SHA-256-Verifizierung direkt auf den Ohrhörern, **`ULTRA v1.5.0`**-Firmware (**echte Apple-iCloud-Verbindung `MagicPairing CID 0x0030` für Pro 3 V7 TB und Pro 2 V5.3 TB**, Live-Übersetzung, Popup-Wiederherstellung und 15 % sanftere, gepolsterte 48-kHz-Töne), iOS-Popup- und Seriennummern-Wiederherstellung mit einem Klick, 10-Band-Live-PEQ (4 Flash-Speicherplätze), ANC und FlyCC-ANC-Szenen (`Traffic / Indoor / Meditation`), Windempfindlichkeit, Kalibrierung/Synchronisierung des Raumklang-Gyroskops, Anrufsteuerung (Anruf beenden), Links-/Rechts-Regler für die In-Ear-Empfindlichkeit (mit 40-%-Zurücksetzung), Druckempfindlichkeit und Timing, AirPods-Max-Steuerung (Digital Crown, ANC-Tastenzyklus, Headset-Stil), „Wo ist?“-Ohrhörersuche, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/de/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | LFSR-Handshake, ANC / Adaptive / Wind, Gesprächserkennung, personalisierte Lautstärke, Reduktion lauter Geräusche, Raumklang, 3×3-Hörunterstützung + getrennte Links-/Rechts-Regler, integrierter und 10-Band-Live-EQ + **SLEQ-v2-Flash-Speichern/-Lesen** (bleibt nach Neustarts erhalten), kontextabhängige Stielgesten-Belegung, Live-Laderinge und Statusmeldungen, experimentelles `.up`-OTA-Flashen *(mit Vorsicht verwenden)* |
| **HR** (BullSuper-Airoha-Builds) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, ältere HR-Geräte | BullSuper AT über SPP `0x1101` | Vollständige AT-über-SPP-Funktionsparität: ANC / Aus / Transparenz / Adaptiv, ANC- und Transparenz-Stärkeregler, integrierte EQ-Voreinstellungen, Stielgesten-Belegung + ANC-Zyklusmaske mit 4 Modi, Druckempfindlichkeit für jeden Ohrhörer, Spielemodus, Sprachaktivierung, iOS-Popup, In-Ear, Gesprächserkennung, Kopfgesten (Nicken/Schütteln zum Annehmen), Schreiben von Seriennummern für Case / Links / Rechts, Live-Laderinge, Export von Hardware-/Case-Metadaten und QC-Karten |

Wenn deine Ohrhörer nicht auf TigerBuilder-, Huilian- oder HR-Protokolle reagieren, verwenden sie wahrscheinlich einen günstigen Jieli- oder Bluetrum-Chip ohne Begleit-App-Protokoll.

![AirReps-Studio-Desktop-Oberfläche für TigerBuilder-, Huilian- und HR-Ohrhörer](/images/airreps-studio/studio-hero.png)

## Hauptfunktionen von AirReps Studio

### 1. Benutzerdefinierte Firmware installieren, echte iCloud-Verbindung und iOS-Popup wiederherstellen

Mit AirReps Studio kannst du **die Firmware von AirPods-Nachbauten direkt in deinem Browser aktualisieren**, ohne nicht vertrauenswürdige APKs per Sideloading zu installieren oder Terminalbefehle auszuführen:

- **Automatisch bestätigte, verifizierte TigerBuilder-/Airoha-FOTA für beide Ohrhörer:** Jeder mitgelieferte offizielle und Community-Build wird lokal per SHA-256-Prüfsumme überprüft, mit dem Zielchipsatz abgeglichen und nach dem Flashen mit **`0x0431`-SHA-256-Verifizierung direkt auf den Ohrhörern** bestätigt, bevor das Update übernommen wird — so bleiben linker und rechter Ohrhörer beim Neustart synchronisiert.
- **Mitgelieferte `ULTRA v1.5.0`-Firmware mit echter Apple-iCloud-Verbindung:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Bietet **echte Apple-iCloud-Verbindung (`MagicPairing CID 0x0030` mit AES-SIV, AWS-Synchronisierung zwischen linkem und rechtem Ohrhörer sowie BLE-RPA-Rotation)**, **Live-Übersetzung** (mit einem Apple-Intelligence-kompatiblen iPhone), **15 % sanftere, gepolsterte 48-kHz-AirPods-Pro-Töne ohne Abschneiden**, **kein Leerlaufrauschen** und das wiederhergestellte **native iOS-Kopplungs-Popup** — mit expliziter `.v1.5.0`-Revisionskennzeichnung.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Bringt dieselbe **echte Apple-iCloud-Verbindung (`MagicPairing CID 0x0030`)**, **15 % sanftere, gepolsterte 48-kHz-AirPods-Pro-Töne ohne Abschneiden** und die explizite `.v1.5.0`-Revisionskennzeichnung in den Flaggschiff-Build für Pro 2 TigerBuilder.
- **iOS-Popup mit einem Klick umschalten und Seriennummern verwalten:** Möchtest du die animierte iOS-Verbindungskarte auf einem Pro 3 V7 TB wiederherstellen oder deaktivieren, hast aber kein Android-Smartphone? Ändere das Popup-Flag und stelle deine Seriennummer mit einem Klick direkt in Studio wieder her (siehe auch unseren speziellen [Leitfaden zum iOS-Popup](/de/articles/airpods-popup-toggle)).
- **Experimentelles Huilian-`.up`-OTA-Flashen (mit Vorsicht verwenden):** Huilian-Besitzer können ein StarFun-`.up`-Firmwarepaket direkt im Firmware-Tab ablegen. AirReps Studio prüft lokal den `CONFIG`-Header, die `FIRM`-/`OTAP`-Partitionstabelle, CRC-16/CCITT und SHA-256 und erzwingt dann strenge Vorabprüfungen (beide Ohrhörer aus dem Case und verbunden, Akku **≥ 40 % und nicht am Laden** sowie bestätigte `C013`-OTA-Unterstützung), bevor es vor dem Flashen ausdrücklich auf die Risiken hinweist und eine Bestätigung verlangt.

![Experimenteller .up-OTA-Firmware-Flasher von AirReps Studio für Huilian StarFun mit Sicherheitsprüfungen vor dem Start](/images/airreps-studio/huilian-ota.png)

::: warning Huilian-OTA-Flashen ist riskanter als TigerBuilder-FOTA
Anders als bei synchronisierten TigerBuilder-Updates flasht StarFun Huilian-Ohrhörer **nacheinander, einen Ohrhörer nach dem anderen**: Nachdem der erste Ohrhörer fertig ist und neu gestartet wurde, verbindest du dich erneut und flashst den zweiten Ohrhörer mit exakt demselben `.up`-Image (sofern deine Firmware keine synchronisierten Updates unterstützt). Deaktiviere Multipoint auf anderen Smartphones, lasse beide Ohrhörer aus dem Case und flashe niemals eine ungeprüfte `.up`-Datei. Lies vor dem Flashen eines Chipsatzes [So aktualisierst du die Firmware gefälschter AirPods sicher](/de/articles/how-to-update-fake-airpods-firmware).
:::

### 2. Live-parametrischer 10-Band-EQ und Acoustic Sound Check Lab

Viele Nachbauten klingen standardmäßig basslastig oder in den oberen Mitten etwas scharf. AirReps Studio bietet dir einen **parametrischen 10-Band-EQ** in Echtzeit, der direkt auf den Hardware-DSP deiner Ohrhörer schreibt, sodass deine Abstimmung mit den Ohrhörern auf iPhone, iPad, Android und Mac erhalten bleibt:

- **Echtzeit-Kurve und ausgewählte Voreinstellungen:** Beginne mit **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** oder **Warm & Smooth** und ziehe dann während der Musikwiedergabe beliebige der 10 Bänder live.
- **Dauerhafter Hardware-EQ auf allen drei Chipsätzen:** Speichere bis zu **4 benutzerdefinierte PEQ-Flash-Speicherplätze** auf TigerBuilder-Ohrhörern, verwende integrierten und 10-Band-Live-EQ mit **SLEQ-v2-Flash-Speichern/-Lesen** (bleibt nach Neustarts erhalten) auf Huilian oder wechsle auf HR zwischen integrierten EQ-Voreinstellungen.
- **Einzeilige Discord-Freigabecodes:** Exportiere jede EQ-Kurve als einzelne Zeichenfolge `AIRREPS-EQ1:...`, um sie im AirReps-Discord zu teilen, oder füge den Code einer anderen Person ein, um sofort deren genaue 10 Bänder zu laden.

Direkt unter dem Equalizer befindet sich das **Acoustic Sound Check & Audition Lab** ohne Abhängigkeiten — ein Web-Audio-Studio zum Testen deines EQ und der Qualitätskontrolle deiner Hardware:

- **Stereo- und Balanceprüfung (`L`, `L+R`, `R`, `L → C → R`):** Hart nach links oder rechts gepannte Studio-Klänge prüfen die Ausrichtung links/rechts, die Zentrierung und ob beide Treiber gleich laut sind.
- **ANC- und Abdichtungs-Isolationsrauschgenerator:** Erzeuge **Kabinengrollen** (tiefpassgefiltertes braunes Rauschen mit einem Kabinensummen bei 95 Hz für ANC-Tests), **Café und Straße** (warmes rosa Rauschen, abgestimmt auf Umgebungsstimmen für Transparenztests) und **weißes Rauschen** (zur Prüfung von Ohrpassstück-Abdichtung und Rauschen).
- **20-Hz–20-kHz-Treiberdurchlauf und Frequenzanker:** Durchlaufe den gesamten hörbaren Frequenzbereich oder tippe auf schnelle Töne (**40 Hz** Subbass, **100 Hz** Druck, **1 kHz** Stimme, **4 kHz** Präsenz, **10 kHz** Luft), um Treiberrasseln oder Ungleichgewicht zu erkennen.
- **Live-EQ-Referenzschleife:** Höre **Bass**, **Mitten** und **Höhen** in einer Live-Schleife an; die optionale EQ-Vorschau im Browser wird automatisch ausgeschaltet, wenn Hardware verbunden ist, damit dein EQ nicht doppelt angewendet wird.

![10-Band-parametrische EQ-Voreinstellungen und Acoustic Sound Check Audition Lab von AirReps Studio](/images/airreps-studio/sound-check-lab.png)

### 3. Volle Unterstützung für ANC, Audio, Hörunterstützung, Gesten und AirPods Max

AirReps Studio `v1.5.0` bietet Zugriff auf alle Low-Level-Steuerungen der drei Begleit-App-Ökosysteme — einschließlich Einstellungen, die iOS bei Nachbauten ausblendet oder nicht synchronisiert:

- **Geräuschsteuerung, Szenen und Stärkeregler:** Wechsle auf allen drei Chipsätzen zwischen ANC, Transparenz, Adaptiv und Aus; wähle TigerBuilder-FlyCC-**ANC-Szenen (`Traffic / Indoor / Meditation`)** und Windempfindlichkeit, passe **ANC / Adaptive / Wind** auf Huilian an und stelle auf HR **ANC- und Transparenz-Stärkeregler** sowie eine **ANC-Zyklusmaske mit 4 Modi** ein.
- **Hörunterstützung und intelligentes Audio von Huilian:** Schalte über den nativen StarFun-LFSR-Handshake **3×3-Hörunterstützung + getrennte Links-/Rechts-Regler**, **Gesprächserkennung**, **personalisierte Lautstärke** und **Reduktion lauter Geräusche** frei.
- **Raumklang, Sensoren und AirPods-Max-Steuerung:** Kalibriere/synchronisiere das Raumklang-Gyroskop, passe die **Links-/Rechts-Regler für die In-Ear-Empfindlichkeit** an (mit 40-%-Zurücksetzung), aktiviere die **„Wo ist?“-Ohrhörersuche** und konfiguriere die **AirPods-Max-Steuerung** (Drehrichtung der Digital Crown, ANC-Tastenzyklus und Headset-Stil) auf TigerBuilder.
- **Stielgesten-Belegung, Anrufsteuerung und HR-Extras:** Passe auf TigerBuilder Druckempfindlichkeit und Timing sowie die **Anrufsteuerung (Anruf beenden)** an; belege auf Huilian Stielgesten mit dem **kontextabhängigen Stielgesten-Editor** neu; und schalte auf HR **Druckempfindlichkeit für jeden Ohrhörer**, **Spielemodus**, **Sprachaktivierung**, **iOS-Popup**, **In-Ear**, **Gesprächserkennung** und **Kopfgesten (Nicken/Schütteln zum Annehmen)** um.

### 4. Identitätsreparatur, Live-Laderinge, teilbare QC-Karten und Advanced Lab

Jedes verbundene Paar erhält eine vollständige Hardwareübersicht und ein Wartungs-Toolkit:

- **Chipsatz, Firmware und Case-Metadaten überprüfen:** Prüfe sofort das genaue Silizium, die Firmwareversion (einschließlich expliziter `.v1.5.0`-ULTRA-Revisionskennzeichnungen) und HR-Hardware-/Case-Metadaten — nützlich direkt nach der Lieferung, um sicherzustellen, dass du genau das bestellte Modell erhalten hast.
- **Bluetooth-Namen und Seriennummern je Ohrhörer reparieren:** Korrigiere abweichende linke/rechte Bluetooth-Namen in allen gespeicherten Datensätzen beider Ohrhörer und prüfe oder schreibe Case- sowie linke und rechte Seriennummern auf TigerBuilder- und HR-Builds.
- **Live-Laderinge und Statusmeldungen:** Beobachte in Echtzeit die Laderinge des linken und rechten Ohrhörers sowie des Case und passive Statusmeldungen, ohne die Audiowiedergabe zu unterbrechen.
- **Teilbare QC-Karten:** Exportiere eine übersichtliche Hardware-Prüfkarte mit Chipsatz, Firmware und Status, die du bei Fragen zu QC-Prüfungen auf Reddit oder Discord teilen kannst.
- **Advanced Lab:** Power-User und Entwickler erhalten einen **NVKEY-Inspektor**, einen **Firmware-Dumper** und eine **Live-Paketkonsole** für ausführliche Diagnosen.

## So verbindest du deine Ohrhörer (Schritt für Schritt)

AirReps Studio erfordert **keine Softwareinstallation** unter macOS, Windows oder Linux:

1. **Kopple deine Ohrhörer mit deinem Computer** in den Systemeinstellungen von macOS, den Bluetooth-Einstellungen von Windows oder deinem Linux-Bluetooth-Manager.
2. **Nimm beide Ohrhörer aus dem Ladecase**, damit der linke und rechte Ohrhörer verbunden und aktiv bleiben.
3. **Schließe alle Mobil-Begleit-Apps** (`FlyCC`, `StarFun` oder `BullSuper`) auf deinem Smartphone — Bluetooth-RFCOMM-Steuerkanäle können jeweils nur eine App-Verbindung zulassen.
4. Öffne **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** in **Google Chrome** oder **Microsoft Edge** (Desktopbrowser mit Unterstützung für Web Serial Bluetooth RFCOMM und Web Bluetooth).
5. Klicke auf **Ohrhörer verbinden**, wähle deinen gekoppelten AirPods-Nachbau im Bluetooth-Portdialog des Browsers aus und warte ein paar Sekunden, bis Studio den Chipsatz erkannt und deine aktuellen Einstellungen geladen hat. *(Wenn auf macOS bei einem Huilian- oder **AB1562AE**-Paar RFCOMM nicht angezeigt wird, verwende **Über macOS Bridge verbinden** oder **Über BLE verbinden (Beta)**.)*

### AirReps Studio auf Android oder iPhone verwenden (ohne Computer)

- **Android (Chrome, Edge oder Brave):** Öffne **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** direkt auf deinem Android-Smartphone, nimm beide Ohrhörer aus dem Case (schließe zuerst FlyCC / StarFun) und tippe auf **Über BLE verbinden (Beta)**. TigerBuilder-Ohrhörer unterstützen Live-Steuerung, ANC, 10-Band-EQ, Popup, Pro Live Tuning und BLE-Firmwareupdates *(über BLE etwa 15–20 Minuten gegenüber etwa 8 Minuten auf dem Desktop)*; Huilian unterstützt BLE-Steuerungen/Einstellungen.
- **iPhone / iPad (über Bluefy — experimentell):** Apple blockiert Web Bluetooth in Safari und allen standardmäßigen iOS-Browsern. Wenn du keinen Computer hast, installiere den kostenlosen **[Bluefy – Web-BLE-Browser](https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055)** aus dem App Store, öffne `studio.airpodsreplicas.com` in Bluefy und tippe auf **Über BLE verbinden (Beta)**. Lass den Bildschirm beim Flashen eingeschaltet; wenn verfügbar, ist Chrome/Edge auf dem Desktop nach wie vor am schnellsten und zuverlässigsten.

::: tip Noch keine Ohrhörer zur Hand? Probiere die Offline-Tools und Simulatoren aus
Der **10-Band-Equalizer**, das **Acoustic Sound Check Lab** und der **Firmwarekatalog** funktionieren in jedem modernen Browser, ohne dass Hardware verbunden sein muss. Du kannst die gesamte Oberfläche auch jetzt mit den integrierten Hardware-Simulatoren erkunden: [TigerBuilder-Demo](https://studio.airpodsreplicas.com/?demo=tb), [Huilian-Demo](https://studio.airpodsreplicas.com/?demo=huilian) oder [HR-Demo](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Verwandte Anleitungen

- Entdecke alle Mobil- und Desktop-Begleit-Tools unter [Nützliche Apps](/de/useful-apps).
- Brauchst du die Mobil-App für Airoha-Modelle? Lies unseren [FlyCC-App-Leitfaden](/de/articles/flycc-app-guide).
- Verwendest du ein Huilian-Paar mit Android oder iPhone? Lies unseren [StarFun-App-Leitfaden](/de/articles/starfun-app-guide).
- Lies die wichtigen Regeln zur Vermeidung eines Geräteausfalls in [So aktualisierst du die Firmware gefälschter AirPods sicher](/de/articles/how-to-update-fake-airpods-firmware).
- Möchtest du nur die iOS-Verbindungskarte oder die Seriennummer ändern? Siehe [Das iOS-AirPods-Popup ein- oder ausschalten](/de/articles/airpods-popup-toggle).

## FAQ

::: details Ist AirReps Studio kostenlos und Open Source?
Ja. AirReps Studio ist zu 100 % kostenlose, MIT-lizenzierte Open-Source-Software, die von der AirReps-Community auf [GitHub](https://github.com/airpodsreplicas/airreps-studio) gepflegt wird. Alles läuft lokal in deinem Browser — ohne Konten, Tracking oder Uploads von Firmwaredateien auf Server.
:::

::: details Funktioniert AirReps Studio auf Mac, Windows, Linux, Android und iPhone?
Ja. Unter **macOS, Windows und Linux** funktioniert AirReps Studio in **Google Chrome**, **Microsoft Edge** oder **Brave** auf dem Desktop (Web Serial Bluetooth RFCOMM + optionale macOS Bridge für Huilian / AB1562AE). Unter **Android** funktioniert es direkt in **Chrome, Edge oder Brave** über **Web Bluetooth (BLE)** für TigerBuilder und Huilian (einschließlich BLE-Firmwareflashen für TigerBuilder). Auf **iPhone / iPad** blockiert Apple Web Bluetooth in Safari, aber du kannst experimentell `studio.airpodsreplicas.com` im kostenlosen **[Bluefy – Web-BLE-Browser](https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055)** aus dem App Store öffnen, wenn du keinen Computer hast. Offline-Tools (EQ-Designer, Sound Check Lab und Firmwarekatalog) funktionieren in jedem modernen Browser.
:::

::: details Ersetzt AirReps Studio FlyCC, StarFun und BullSuper?
Auf dem Desktop: ja — AirReps Studio `v1.5.0` bietet in einer einheitlichen Browseroberfläche den vollen Funktionsumfang von **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) und **BullSuper** (HR), ohne APKs per Sideloading zu installieren. Alle Einstellungen, die du speicherst — einschließlich EQ-Kurven (4 TB-Flash-Speicherplätze und Huilian-SLEQ-v2-Flash-Speichern), Stielgesten-Neubelegungen, ANC-Szenen/Reglern, Firmware und Popup-Status — werden direkt im internen Speicher der Ohrhörer abgelegt und bleiben bei der Verwendung mit iPhone, iPad, Android und Mac erhalten.
:::

::: details Fügt AirReps Studio v1.5.0 TigerBuilder-Modellen echte Apple-iCloud-Verbindung hinzu?
Ja. Wenn du die mitgelieferte Firmware **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) oder **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) in AirReps Studio `v1.5.0` installierst, wird **echte Apple-iCloud-Verbindung (`MagicPairing CID 0x0030`)** mit AES-SIV-Verschlüsselung, AWS-Synchronisierung zwischen linkem und rechtem Ohrhörer sowie BLE-RPA-Rotation aktiviert — zusätzlich zu `0x0431`-SHA-256-Verifizierung direkt auf den Ohrhörern und 15 % sanfteren, gepolsterten 48-kHz-AirPods-Pro-Tönen ohne Abschneiden. Auf Pro 3 V7 TB enthält `ULTRA v1.5.0` außerdem Live-Übersetzung (mit einem Apple-Intelligence-kompatiblen iPhone) und das wiederhergestellte iOS-Kopplungs-Popup.
:::

::: details Kann AirReps Studio das iOS-Popup auf AirPods Pro 3 V7 TB wiederherstellen?
Ja. Bei **AirPods Pro 3 V7 TB** (TigerBuilder) kannst du mit AirReps Studio das iOS-Kopplungs-Popup wieder einschalten und deine Seriennummer mit einem Klick wiederherstellen oder die Community-Firmware **`V310.1.865.10.ULTRA.v1.5.0`** mit **echter Apple-iCloud-Verbindung**, **Live-Übersetzung** (auf einem Apple-Intelligence-kompatiblen iPhone), 15 % sanfteren, gepolsterten 48-kHz-AirPods-Pro-Tönen, ohne Leerlaufrauschen und mit wiederhergestelltem iOS-Popup installieren — direkt über Chrome oder Edge, ganz ohne Android-Smartphone.
:::

::: details Ist das Flashen von Huilian-Firmware in AirReps Studio sicher?
Huilian-`.up`-OTA-Flashen ist als **Experimentell (mit Vorsicht verwenden)** gekennzeichnet, da StarFuns Huilian-Protokoll jeweils nur einen Ohrhörer nach dem anderen flasht und ein höheres Risiko birgt, die Geräte unbrauchbar zu machen, als TigerBuilder-FOTA für beide Ohrhörer. AirReps Studio verringert das Risiko, indem es `CONFIG`, Partitionstabellen, CRC-16 und SHA-256 lokal überprüft und sicherstellt, dass beide Ohrhörer aus dem Case genommen wurden und mindestens 40 % Akkuladung haben, bevor die Flash-Schaltfläche freigeschaltet wird — du solltest jedoch nur verifizierte `.up`-Builds für dein exaktes Modell flashen und Multipoint trennen.
:::

::: details Warum erkennt AirReps Studio meine AirPods-Nachbauten nicht?
Vergewissere dich zuerst, dass du **Chrome oder Edge** auf dem Desktop verwendest, deine Ohrhörer **bereits** in den Bluetooth-Einstellungen deines Computers **gekoppelt** sind und **beide Ohrhörer aus dem Case genommen wurden**. Außerdem müssen **FlyCC, StarFun oder BullSuper auf deinem Smartphone geschlossen** sein (nur eine App kann den Bluetooth-Steuerkanal belegen). Wenn du unter macOS ein **AB1562AE**-Paar verwendest, probiere die **BLE-GATT-Ausweichoption (Beta)**. Wenn Studio weiterhin nicht mit den Ohrhörern kommunizieren kann, verwendet dein Paar wahrscheinlich einen günstigen Jieli- oder Bluetrum-Chip statt TigerBuilder-, Huilian- oder HR-Silizium.
:::
