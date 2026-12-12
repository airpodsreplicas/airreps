---
title: "iOS AirPods-Pop-up ein- oder ausschalten (oder Seriennummer ändern)"
description: "Das iOS-Kopplungs-Pop-up ist ein Firmware-Flag auf der Pro 3 V7 TB. Stelle Pop-up & Seriennummer mit einem Klick in AirReps Studio wieder her (oder flashe ULTRA-Firmware), oder nutze FlyCC / das CLI-Tool."
category: "Deine Replikate verwenden"
order: 18
---

# iOS AirPods-Pop-up ein- oder ausschalten (oder die Seriennummer ändern)

::: tip Einfachste Option: AirReps Studio in Chrome oder Edge nutzen
Kein Android-Handy und keine Terminal-Befehle nötig: **[AirReps Studio](https://studio.airpodsreplicas.com)** stellt sowohl das iOS-Pop-up als auch die Seriennummer mit einem Klick direkt in Chrome oder Edge am Desktop wieder her — und enthält die Community-Firmware **`V310.1.865.10.ULTRA`** (Live Translation, 48 kHz AirPods Pro-Töne & wiederhergestelltes Pop-up) plus volle `v1.1.0`-Parität für FlyCC, StarFun & BullSuper. **[AirReps Studio öffnen →](https://studio.airpodsreplicas.com)**
:::

Das animierte „AirPods verbunden“-Pop-up auf dem iPhone funktioniert bei den meisten Repliken — ist aber nicht jedermanns Geschmack. Manche möchten es loswerden (es fällt auf oder erscheint ständig auf einem Gerät, auf dem es stört). Andere haben es nach einem FlyCC-Firmware-Update verloren, ein Paar ohne Pop-up erhalten oder können es nicht zurückholen, weil ein Vorbesitzer es deaktiviert hat. Die gute Nachricht: **Es ist einfach eine Firmware-Einstellung, die sich umschalten lässt** — und das in beide Richtungen.

::: info Für welche Modelle das gilt
Diese Seite bezieht sich auf die **AirPods Pro 3 V7 TB** (TigerBuilder / YFY-Firmware). Der Pop-up-Schalter ist dort ein Firmware-Flag. Andere Replik-Modelle stellen ihn anders oder gar nicht bereit — geh nicht davon aus, dass derselbe Schalter oder dasselbe Tool bei ihnen funktioniert.
:::

> **Kurzantwort:** Das Pop-up ist ein in der Firmware der Ohrhörer gespeichertes Flag (Einstellung `id 3`), keine Smartphone- oder App-Einstellung. Der schnellste Weg, es wiederherzustellen oder umzuschalten — und deine Seriennummer wiederherzustellen — ist ein Klick in **[AirReps Studio](https://studio.airpodsreplicas.com)** in Chrome oder Edge (wo auch die Firmware `V310.1.865.10.ULTRA` mit Live Translation, wiederhergestelltem Pop-up & 48 kHz AirPods Pro-Tönen enthalten ist). Alternativ kannst du den Schalter **„Popup Off“** in [FlyCC](/de/useful-apps#tigerbuilder) unter Android oder das kostenlose CLI-Tool [airreps-popup](#no-android-a-free-mac-or-pc-tool) auf Mac oder Windows verwenden. Die Änderung wird auf den Ohrhörern gespeichert und bleibt auf jedem Smartphone erhalten, auch auf dem iPhone.

Da das Flag direkt auf den Ohrhörern gespeichert ist, änderst du es nur einmal auf einem beliebigen Gerät und nutzt die Ohrhörer danach wie gewohnt unter iOS. Du musst es nicht pro Smartphone umstellen.

::: warning Dies ist nicht dauerhaft
Ein reguläres FlyCC-Firmware-Update kann die Pop-up-Einstellung (und die Seriennummer) zurücksetzen, sodass du sie danach erneut anwenden musst. Stelle beides mit einem Klick in **[AirReps Studio](https://studio.airpodsreplicas.com)** wieder her (oder flashe dort `V310.1.865.10.ULTRA`, damit das Pop-up direkt aktiv ist), oder stelle es erneut über den Schalter **„Popup Off“** in [FlyCC](/de/useful-apps#tigerbuilder) unter Android / das kostenlose [Mac/Windows-CLI-Tool](#no-android-a-free-mac-or-pc-tool) unten ein.
:::

## In FlyCC aus- oder einschalten

FlyCC ist die Begleit-App für TigerBuilder/Airoha; bei diesem Chipsatz zeigt sie den Pop-up-Schalter direkt an. Hol dir die Android-APK unter [Nützliche Apps](/de/useful-apps#tigerbuilder), falls du sie noch nicht hast; die [FlyCC-Anleitung](/de/articles/flycc-app-guide) erklärt die Installation.

1. Öffne **FlyCC** und verbinde deine Ohrhörer (außerhalb des Cases, Deckel offen).
2. Scrolle auf der Geräteseite ganz nach unten.
3. Suche nach **„Popup Off“**.
   - Schalte ihn **ein**, um das iOS-Pop-up zu entfernen.
   - Schalte ihn **aus**, um das Pop-up zurückzuholen.

Das war’s. Die Ohrhörer behalten die Einstellung auch nach dem Trennen.

> **Tipp:** Verwechsle ihn nicht mit **„Flycc popup“** — dieser Schalter steuert nur die *eigene* In-App-Karte von FlyCC, nicht das iOS-Pop-up.

### „Ich sehe den Schalter Popup Off nicht“

Drei Gründe, in dieser Reihenfolge:

- **Du bist nicht mit den Ohrhörern verbunden.** Die Zeile bleibt verborgen, bis in FlyCC ein Gerät verbunden ist.
- **Du schaust auf den falschen Schalter.** „Flycc popup“ ist es nicht; scrolle weiter bis „Popup Off“.
- **Dein FlyCC ist veraltet.** Aktualisiere auf die aktuelle Version auf der Seite [Nützliche Apps](/de/useful-apps).

## Kein Android? Ein kostenloses Mac- oder PC-Tool {#no-android-a-free-mac-or-pc-tool}

Den Pop-up-Schalter gibt es in FlyCC für Android, und nicht jeder besitzt ein Android-Handy. Das Community-Tool **airreps-popup** erledigt dieselbe Aufgabe über Bluetooth auf einem **Mac oder Windows-PC**:

- `off` — Pop-up entfernen.
- `on` — Pop-up wieder aktivieren.
- `status` — aktuellen Zustand auslesen, ohne etwas zu ändern.

Es spricht dasselbe Firmware-Flag an, das Ergebnis ist also identisch mit dem FlyCC-Schalter und wird auf dein iPhone übernommen.

### Ausführen

Kopple die Ohrhörer zuerst mit deinem Computer, während sie **außerhalb des Cases** sind. Füge dann den Einzeiler für dein Betriebssystem in ein Terminal ein und wähle im Menü:

**macOS (Terminal):**

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash
```

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.ps1 | iex
```

Es installiert alles Notwendige, einschließlich Python, selbstständig. Wähle im Menü **1**, um das Pop-up zu entfernen, oder **2**, um es wiederherzustellen. Es listet deine gekoppelten Ohrhörer auf und du wählst deine aus.

Du kannst das Menü mit einem Befehl überspringen:

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash -s -- off
```

Unter Windows setzt du zuerst den Befehl und fügst dann die Zeile ein: `$env:AIRREPS_POPUP_CMD='off'`.

Download und vollständige Anleitung findest du im Projekt: **[airreps-popup auf GitHub](https://github.com/airpodsreplicas/airreps-popup)**.

## Die Seriennummer ändern

Die Seriennummer (die unter Einstellungen → Allgemein → Info und in den Bluetooth-Einstellungen erscheint) ist dieselbe Art von Firmware-Daten wie das Pop-up — und dasselbe Tool ändert sie. Wie das Pop-up wird sie bei einem Firmware-Update gelöscht und muss erneut eingetragen werden.

Aktuelle Seriennummer anzeigen:

```sh
airreps-popup serial
```

Eine neue setzen (10 ASCII-Zeichen sind das übliche AirPods-Format, maximal 30):

```sh
airreps-popup serial QXNRHHYXP6
```

Es schreibt auf beide Ohrhörer und liest den Wert zurück. Der neue Wert erscheint, sobald du neu verbindest oder neu koppelst. Beachte, dass die einzelnen Links-/Rechts-Seriennummern fest im jeweiligen Hörer hinterlegt sind und sich nicht ändern.

## Wissenswertes

- **Es ist umkehrbar.** Wenn du das Pop-up abschaltest und deine Meinung änderst, führe `on` aus (oder lege den FlyCC-Schalter wieder um). Es bleibt nicht dauerhaft gesperrt.
- **Es gilt für die Ohrhörer, nicht nur für ein Smartphone.** Einmal eingestellt, gilt es auf iPhone, Mac und jedem anderen Gerät — bis ein Firmware-Update es zurücksetzt und du es erneut einstellst.
- **Immer nur eine App gleichzeitig.** Der Steuerkanal ist exklusiv — trenne FlyCC, bevor du das PC-Tool verwendest, und umgekehrt.
- **Nicht jedes Modell unterstützt es.** Es ist ein Flag der **Pro 3 V7 TB** (YFY-Firmware). Günstige Jieli-Klone bieten es nicht, und andere Airoha-Chipsätze verwenden ein anderes Layout — das PC-Tool prüft dies und verweigert das Schreiben, wenn das Gerät nicht über den YFY-Kanal antwortet.

## Häufig gestellte Fragen

::: details Funktionieren die Ohrhörer ohne Pop-up noch auf dem iPhone?
Ja. Es entfernt lediglich die Verbindungsanimation. Kopplung, Audio, ANC, Steuerung und Akkuanzeige funktionieren exakt gleich.
:::

::: details Ist das Pop-up standardmäßig eingeschaltet?
In der Regel ja. Diese Anleitung ist vor allem für Nutzer gedacht, die es abschalten möchten oder ein Paar erhalten haben, bei dem es deaktiviert war.
:::

::: details Kann ich nach dem Abschalten noch normal koppeln?
Ja. Kopple sie wie jedes andere Headset über die Bluetooth-Einstellungen; es erscheint lediglich keine animierte Karte mehr.
:::

::: details Setzt ein Firmware-Update die Einstellung zurück?
Ein Firmware-Flash kann Einstellungen zurücksetzen. Prüfe nach einem Update mit `status` (oder in FlyCC / AirReps Studio) und stelle es bei Bedarf erneut ein.
:::
