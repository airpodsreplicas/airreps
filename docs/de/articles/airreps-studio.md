---
title: "AirReps Studio: Kostenlose Browser-App für AirPods-Replikate"
description: "AirReps Studio in Chrome oder Edge als kostenlose FlyCC-, StarFun- & BullSuper-Alternative für PC und Mac: Ultra-Firmware, iOS-Popup, 10-Band-EQ & ANC."
category: "Deine Replikate verwenden"
order: 1
---

# AirReps Studio: Die kostenlose Browser-Companion-App für AirPods-Replikate

![AirReps Studio — Deine AirReps, vollständig freigeschaltet](/images/airreps-studio/banner.png)

::: tip AirReps Studio starten — Kostenlos, Open-Source & ohne Installation
Kein Sideloading von APKs und kein ständiges Wechseln zwischen Smartphone-Apps mehr: **[AirReps Studio](https://studio.airpodsreplicas.com)** verbindet sich direkt im Desktop-**Chrome oder Edge** mit **TigerBuilder (Airoha)**-, **Huilian**- und **HR**-AirPods-Replikaten — 100 % lokal im Browser und vollständig Open-Source auf **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">AirReps Studio öffnen →</a></p>

> **Kurzantwort:** **AirReps Studio** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) ist eine kostenlose Open-Source-Web-App für **Mac, Windows und Linux** (Chrome oder Edge), die **FlyCC**, **StarFun** und **BullSuper** ohne Installation ersetzt. Aktualisiere AirPods-Replikat-Firmware direkt im Browser (inklusive **`V310.1.865.10.ULTRA`** mit 48-kHz-AirPods-Pro-Tönen und wiederhergestelltem iOS-Popup), stimme einen **parametrischen 10-Band-Live-EQ** ab, teste Treiber im **Acoustic Sound Check Lab** und konfiguriere ANC, 3D-Audio, Hörhilfe, Stiel-Gesten und Seriennummern.

Jahrelang musste man für AirPods-Replikate mehrere Closed-Source-Handy-Apps parallel nutzen — FlyCC für TigerBuilder, StarFun für Huilian, BullSuper für HR — und brauchte für manche Popup- oder Firmware-Korrekturen zwingend ein Android-Gerät. **AirReps Studio** vereint alle drei Chipsatz-Ökosysteme in einem schnellen Desktop-Webstudio über Web Serial Bluetooth RFCOMM. Es wird nichts auf externe Server hochgeladen: Jedes Protokollpaket, jede SHA-256-Prüfung und jeder Audiotest läuft vollständig lokal im Browser.

<CommunityCta variant="apps" />

## Unterstützte Chipsätze & ersetzte Companion-Apps

AirReps Studio erkennt automatisch das Protokoll deiner Kopfhörer und dient als universelle **FlyCC-Alternative für PC und Mac**, **StarFun-Web-Alternative** und **HR-BullSuper-Ersatz**:

| Chipsatz-Familie | Ersetzte Handy-App | Beispielmodelle | Protokoll | Wichtige Funktionen in AirReps Studio |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/de/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY über SPP | Dual-Bud-verifiziertes FOTA-Flashen, **`ULTRA`**-Custom-Firmware, iOS-Popup-Wiederherstellung, 10-Band-Live-PEQ (4 DSP-Slots), ANC- & Windfilter, 3D-Audio-Gyro-Sync, Gesten, Namensreparatur, NVKEY Advanced Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/de/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | ANC & 3D-Audio, Hörhilfe & individueller Transparenzmodus, integrierter & eigener 10-Band-EQ, Gerätedaten, experimentelles `.up`-OTA-Flashen *(Auf eigenes Risiko)* |
| **HR** (BullSuper Airoha-Builds) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, ältere HR-Modelle | BullSuper AT über SPP `0x1101` | ANC-Modi, Tragesensoren, Live-Akkustand, Case-/Links-/Rechts-Seriennummern schreiben, verifizierte QC-Karte |

Reagieren deine Kopfhörer auf keines dieser drei Protokolle, enthalten sie vermutlich einen günstigen Jieli- oder Bluetrum-Chip ohne App-Protokoll.

![AirReps Studio Desktop-Oberfläche für TigerBuilder-, Huilian- und HR-Kopfhörer](/images/airreps-studio/studio-hero.png)

## Hauptfunktionen von AirReps Studio

### 1. Custom-Firmware flashen & iOS-Popup wiederherstellen

Mit AirReps Studio kannst du **AirPods-Replikat-Firmware direkt im Browser aktualisieren**, ohne unbekannte APKs oder Terminal-Befehle zu verwenden:

- **Dual-Bud-verifiziertes TigerBuilder-/Airoha-FOTA:** Jede enthaltene offizielle und Community-Firmware wird lokal per **SHA-256-Prüfsumme** und Ziel-Chip-ID verifiziert, bevor Flash-Sektoren gelöscht werden — beide Hörer bleiben durchgängig synchron.
- **Integrierte `V310.1.865.10.ULTRA`-Community-Firmware:** Für die **AirPods Pro 3 V7 TB** enthält AirReps Studio die **Ultra**-Firmware mit klaren **48-kHz-AirPods-Pro-Systemtönen**, **ohne Grundrauschen im Leerlauf** und mit **wiederhergestelltem nativem iOS-Popup** — die Lösung für das bekannte Problem nach regulären FlyCC-Updates.
- **iOS-Popup-Schalter & Seriennummern-Verwaltung:** Möchtest du das animierte iOS-Verbindungs-Popup auf einem Pro 3 V7 TB ohne Android-Handy wieder aktivieren oder abschalten? Schalte das Popup-Flag um und trage deine Seriennummer direkt in Studio ein (siehe auch unseren englischen [iOS-Popup-Ratgeber](/articles/airpods-popup-toggle)).
- **Experimentelles Huilian `.up`-OTA-Flashen (Discretion Advised):** Huilian-Nutzer können eine StarFun-`.up`-Datei direkt in den Firmware-Tab ziehen. AirReps Studio prüft lokal `CONFIG`-Header, `FIRM`/`OTAP`-Partitionstabelle, CRC-16/CCITT und SHA-256 und erzwingt strenge Vorab-Checks (beide Hörer außerhalb des Cases verbunden, Akku **≥ 40 % und nicht ladend**, bestätigte `C013`-OTA-Unterstützung) sowie eine bewusste **Discretion Advised**-Bestätigung.

![AirReps Studio experimenteller Huilian-StarFun-.up-OTA-Flasher mit Sicherheitsprüfungen](/images/airreps-studio/huilian-ota.png)

::: warning Huilian-OTA-Flashen ist riskanter als TigerBuilder-FOTA
Anders als bei TigerBuilders Dual-Sync flasht StarFun Huilian-Kopfhörer **nacheinander pro Hörer**: Nachdem der erste Hörer fertig ist und neu startet, verbindest du erneut und flasht den zweiten Hörer mit exakt derselben `.up`-Datei (sofern deine Firmware kein Dual-Sync unterstützt). Trenne immer Multipoint von anderen Handys, lass beide Hörer außerhalb des Cases und lies vor jedem Update [Fake-AirPods-Firmware sicher aktualisieren](/de/articles/how-to-update-fake-airpods-firmware).
:::

### 2. Parametrischer 10-Band-Live-EQ & Acoustic Sound Check Lab

Viele Replikate klingen ab Werk etwas basslastig oder in den oberen Mitten zu spitz. AirReps Studio bietet einen **parametrischen 10-Band-Echtzeit-EQ**, der direkt in den Hardware-DSP deiner Kopfhörer geschrieben wird und so auf iPhone, iPad, Android und Mac aktiv bleibt:

- **Echtzeit-Kurve & kuratierte Presets:** Starte mit **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** oder **Warm & Smooth** und regle alle 10 Bänder live während Musik läuft.
- **4 Hardware-Slots & Huilian-EQ-Profile:** Speichere mehrere Profile direkt auf TigerBuilder-Hörern oder verwalte integrierte und eigene 10-Band-Kurven auf Huilian-Modellen.
- **Einzeilige Discord-Share-Codes:** Exportiere deine EQ-Kurve als einzelnen `AIRREPS-EQ1:...`-Code für den AirReps-Discord oder füge Codes aus der Community ein, um exakt dieselben 10 Bänder sofort zu laden.

Direkt unter dem Equalizer liegt das abhängigkeitsfreie **Acoustic Sound Check & Audition Lab** — ein Web-Audio-Studio für EQ-Abgleich und Hardware-QC:

- **Stereo- & Balance-Check (`L`, `L+R`, `R`, `L → C → R`):** Hart gepannte Studio-Töne prüfen Links/Rechts-Ausrichtung, Mittenfokus und Lautstärkegleichheit beider Treiber.
- **ANC- & Dichtungs-Rauschgenerator:** Erzeuge **Cabin Rumble** (Tiefpass-Braunrauschen mit 95-Hz-Kabinenbrummen für ANC-Tests), **Cafe & Street** (warmes Rosa-Rauschen im Sprachbereich für Transparenz-Tests) und **White Noise** (für Ohrstöpsel-Sitz und Grundrauschen).
- **20 Hz–20 kHz Treiber-Sweep & Frequenzanker:** Fahre den gesamten Hörbereich ab oder tippe auf feste Töne (**40 Hz** Sub-Bass, **100 Hz** Punch, **1 kHz** Stimme, **4 kHz** Präsenz, **10 kHz** Air), um Treiber-Rasseln oder Ungleichgewichte aufzudecken.
- **Live-EQ-Referenz-Loop:** Teste **Bass**, **Mids** und **Air** im Loop; die Browser-EQ-Vorschau schaltet sich bei verbundenen Hörern automatisch aus, damit dein Hardware-EQ nicht doppelt angewendet wird.

![AirReps Studio 10-Band-Parametrik-EQ und Acoustic Sound Check Audition Lab](/images/airreps-studio/sound-check-lab.png)

### 3. ANC, 3D-Audio, Hörhilfe & Stiel-Gesten

AirReps Studio macht hardwarenahe Optionen zugänglich, die iOS bei Replikaten versteckt oder nicht dauerhaft speichert:

- **Geräuschkontrolle & Windfilter:** Wechsle zwischen ANC, Transparenz, Adaptiv und Aus, justiere die Windgeräusch-Empfindlichkeit und kalibriere ANC-Mikrofonfilter.
- **Huilian-Hörhilfe & individuelle Transparenz:** Nutze sprachbetonte Transparenz-Verstärkung und fein abgestimmte Hörhilfe auf unterstützten Huilian-Modellen.
- **3D-Audio mit Head-Tracking & Gyro-Kalibrierung:** Aktiviere Head-Tracking und kalibriere das interne Gyroskop bei Drift neu.
- **Stiel-Gesten & Anrufsteuerung:** Passe Druckgeschwindigkeit, Haltedauer, Trage-Schutz gegen versehentliche Pausen sowie **Nicken zum Annehmen / Kopfschütteln zum Ablehnen** von Anrufen an.

### 4. Identitätsreparatur, Live-Akku, QC-Karten & Advanced Lab

Jedes verbundene Paar erhält eine vollständige Diagnose- und Wartungsansicht:

- **Chipsatz & Firmware prüfen:** Sieh sofort, welcher Chip und welche Firmware wirklich verbaut sind — ideal direkt nach dem Auspacken zur Kontrolle.
- **Bluetooth-Namen & Seriennummern reparieren:** Korrigiere abweichende Links-/Rechts-Bluetooth-Namen über alle gespeicherten Einträge beider Hörer und verwalte Case-, Links- und Rechts-Seriennummern.
- **Passives Live-Akku-Tracking:** Verfolge den Akkustand von linkem Hörer, rechtem Hörer und Case in Echtzeit ohne Audiounterbrechung.
- **Teilbare QC-Karten:** Exportiere eine übersichtliche Hardware-Verifizierungskarte für Reddit oder Discord.
- **Advanced Lab:** Für Power-User und Entwickler gibt es **NVKEY-Inspektor**, **Firmware-Dumper** und **Live-Paketkonsole**.

## So verbindest du deine Kopfhörer (Schritt für Schritt)

AirReps Studio benötigt **keine Installation** auf macOS, Windows oder Linux:

1. **Kopple deine Kopfhörer mit deinem Computer** in den Bluetooth-Einstellungen von macOS, Windows oder Linux.
2. **Nimm beide Hörer aus dem Ladecase**, damit linker und rechter Hörer gekoppelt und aktiv bleiben.
3. **Schließe alle Handy-Companion-Apps** (`FlyCC`, `StarFun` oder `BullSuper`) auf deinem Smartphone — der Bluetooth-RFCOMM-Steuerkanal erlaubt nur eine App gleichzeitig.
4. Öffne **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** in **Google Chrome** oder **Microsoft Edge** (Desktop-Browser mit Web-Serial-Bluetooth-RFCOMM-Unterstützung).
5. Klicke auf **Connect earbuds**, wähle deine gekoppelten AirPods-Replikate im Bluetooth-Auswahlfenster des Browsers und warte kurz, bis Studio Chipsatz und Live-Einstellungen lädt.

::: tip Gerade keine Kopfhörer zur Hand? Offline-Tools & Simulatoren testen
Der **10-Band-Equalizer**, das **Acoustic Sound Check Lab** und der **Firmware-Katalog** funktionieren in jedem modernen Browser auch ohne verbundene Hardware. Außerdem kannst du die komplette Oberfläche mit integrierten Simulatoren ausprobieren: [TigerBuilder-Demo](https://studio.airpodsreplicas.com/?demo=tb), [Huilian-Demo](https://studio.airpodsreplicas.com/?demo=huilian) oder [HR-Demo](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Passende Ratgeber

- Alle Handy- und Desktop-Tools findest du unter [Nützliche Apps](/de/useful-apps).
- Du suchst die Handy-App für Airoha-Modelle? Lies unseren [FlyCC App Guide](/de/articles/flycc-app-guide).
- Huilian-Modell auf Android oder iPhone? Lies unseren [StarFun App Guide](/de/articles/starfun-app-guide).
- Wichtige Sicherheitsregeln gegen Bricking findest du in [Fake-AirPods-Firmware sicher aktualisieren](/de/articles/how-to-update-fake-airpods-firmware).
- Du willst nur das iOS-Popup oder die Seriennummer ändern? Siehe [Turn the iOS AirPods Popup On or Off](/articles/airpods-popup-toggle) (Englisch).

## FAQ

::: details Ist AirReps Studio kostenlos und Open-Source?
Ja. AirReps Studio ist 100 % kostenlose, MIT-lizenzierte Open-Source-Software der AirReps-Community auf [GitHub](https://github.com/airpodsreplicas/airreps-studio). Alles läuft lokal in deinem Browser — ohne Konto, ohne Tracking und ohne Upload deiner Firmware-Dateien auf einen Server.
:::

::: details Funktioniert AirReps Studio auf Mac, Windows und Linux?
Ja. AirReps Studio läuft auf **macOS, Windows und Linux** im Desktop-**Google Chrome** oder **Microsoft Edge** (die Web Serial über Bluetooth RFCOMM unterstützen). Safari, Firefox und mobile Browser können noch keine RFCOMM-Verbindung zu Hörern aufbauen, aber Offline-Tools wie EQ, Sound Check Lab und Firmware-Katalog laufen in jedem modernen Browser.
:::

::: details Ersetzt AirReps Studio FlyCC, StarFun und BullSuper?
Am Desktop ja — AirReps Studio vereint **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) und **BullSuper** (HR) in einer Oberfläche ohne APK-Sideloading. Alle gespeicherten Einstellungen — EQ, Gesten, ANC, Firmware und Popup-Status — werden direkt im Speicher der Kopfhörer abgelegt und bleiben auf iPhone, iPad, Android und Mac erhalten.
:::

::: details Kann AirReps Studio das iOS-Popup auf AirPods Pro 3 V7 TB wiederherstellen?
Ja. Bei **AirPods Pro 3 V7 TB** (TigerBuilder) kannst du in AirReps Studio das iOS-Popup wieder einschalten, deine Seriennummer eintragen und die Community-Firmware **`V310.1.865.10.ULTRA`** mit 48-kHz-AirPods-Pro-Tönen, ohne Grundrauschen und mit wiederhergestelltem iOS-Popup direkt über Chrome oder Edge flashen — ganz ohne Android-Handy.
:::

::: details Ist das Flashen von Huilian-Firmware in AirReps Studio sicher?
Huilian-`.up`-OTA-Flashen ist als **Experimentell (Auf eigenes Risiko)** gekennzeichnet, da StarFuns Huilian-Protokoll jeden Hörer einzeln nacheinander flasht und ein höheres Risiko birgt als TigerBuilders Dual-Bud-FOTA. AirReps Studio minimiert das Risiko durch lokale Prüfung von `CONFIG`, Partitionstabellen, CRC-16 und SHA-256 sowie verpflichtende Vorab-Checks (beide Hörer außerhalb des Cases, mindestens 40 % Akku) — flashe dennoch nur verifizierte `.up`-Dateien für dein exaktes Modell und trenne Multipoint.
:::

::: details Warum erkennt AirReps Studio meine AirPods-Replikate nicht?
Prüfe zuerst, ob du Desktop-**Chrome oder Edge** nutzt, ob die Kopfhörer **bereits in den Bluetooth-Einstellungen deines Computers gekoppelt** sind, **beide Hörer außerhalb des Cases** liegen und **FlyCC, StarFun oder BullSuper auf deinem Smartphone geschlossen** sind (nur eine App darf den Bluetooth-Steuerkanal belegen). Wenn Studio weiterhin keine Verbindung findet, nutzt dein Paar wahrscheinlich einen günstigen Jieli- oder Bluetrum-Chip statt TigerBuilder, Huilian oder HR.
:::
