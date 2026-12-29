---
title: 'StarFun-App-Leitfaden: Huilian-AirPods-Replikate'
description: 'Lade StarFun für Android und iOS herunter: unterstützte Huilian-AirPods-Replikate (V7, V6, V5.4, V5.3, AirPods 4 V2, AirPods 5.1), benutzerdefinierter EQ, sichere Firmware-Updates und Fehlerbehebungen.'
category: Deine Repliken verwenden
order: 20
---
# StarFun-APK-Anleitung: EQ und Firmware für Huilian-AirPods-Repliken

::: tip Probiere AirReps Studio — direkt im Browser ohne Installation
Konfiguriere deine **Huilian**-Repliken direkt in **Chrome oder Edge** am Desktop mit **[AirReps Studio](https://studio.airpodsreplicas.com)** — volle StarFun-Parität über LFSR-Handshake inkl. 10-Band-Live-EQ + **SLEQ v2 Flash-Speicher/Lesezugriff** (bleibt nach Neustarts erhalten), 3×3-Hörhilfe + getrennte L/R-Regler, Personalisierte Lautstärke, Reduzierung lauter Geräusche, kontextabhängiger Stiel-Remapper, Live-Laderinge, Sound Check Lab und **experimentelles `.up`-OTA-Flashen für Huilian** (sowie volle TigerBuilder- & HR-Parität) ganz ohne App-Installation. **[AirReps Studio öffnen →](https://studio.airpodsreplicas.com)**
:::

StarFun ist die Begleit-App für AirPods-Repliken mit **Huilian**-Chipsätzen (247, 277, 377 und 377H3). Für Huilian-Modelle bietet sie dieselben Funktionen wie [FlyCC](/de/articles/flycc-app-guide) für Airoha- und TigerBuilder-Modelle: Mit ihr kannst du den EQ anpassen und die Firmware aktualisieren. Wenn du eine Huilian-Replik wie die AirPods Pro 3 V7 Huilian oder die Pro 2 V5.4 besitzt, solltest du StarFun installieren.

> **Kurzantwort:** StarFun ist die App für AirPods-Repliken mit Huilian-Chipsatz: die AirPods Pro 3 V7 Huilian und V6 Huilian, die AirPods Pro 2 V5.4 und V5.3 Huilian sowie die AirPods 4 V2 Huilian und AirPods 5.1 Huilian. Du bekommst sie als Android-APK oder über den iOS App Store unter [Nützliche Apps](/de/useful-apps#huilian). Verwende sie, um den EQ anzupassen und die Firmware nur dann zu aktualisieren, wenn etwas nicht funktioniert. TigerBuilder-Modelle verwenden stattdessen FlyCC. Wenn sich keine App mit deinen Ohrhörern verbindet, handelt es sich wahrscheinlich um einen Jieli-Klon der unteren Preisklasse.

## Welche Repliken StarFun verwenden

Bei diesen Versionen wird StarFun in den Versionstabellen der Anleitung als App für EQ und Einstellungen aufgeführt:

| Modell | Version | Chipsatz | iCloud Connect |
| :--- | :--- | :--- | :--- |
| AirPods Pro 3 | V7 Huilian | Huilian 377H3 | ✅ |
| AirPods Pro 3 | V6 Huilian | Huilian 247 | ✅ |
| AirPods Pro 2 | V5.4 Huilian | Huilian 377 | ✅ |
| AirPods Pro 2 | V5.3 Huilian | Huilian 277 Pro Max | ✅ |
| AirPods 4 | V2 Huilian | Huilian 247 | ✅ |
| AirPods 5 | 5.1 Huilian | Huilian 247 | ✅ |

In der AirPods-3-Tabelle wird StarFun auch für die V1.2 (Huilian A10) aufgeführt, aber die vertrauenswürdigen Verkäufer bieten derzeit keine AirPods 3 an.

Diese sechs Modelle sind außerdem die Modelle der Anleitung mit iCloud Connect ab Werk. Wenn du also ein Paar gekauft hast, um zwischen deinen Apple-Geräten zu wechseln, ist StarFun die richtige App für dich. Bei TigerBuilder erhalten Pro 3 V7 TB und Pro 2 V5.3 TB iCloud Connect stattdessen über die `ULTRA`-Firmware in [AirReps Studio](https://studio.airpodsreplicas.com). Vergleiche die Versionen auf den Versionsseiten für [Pro](/de/version-info/pro) und [AirPods](/de/version-info/airpods).

## StarFun für Android oder iOS herunterladen

StarFun ist in zwei Versionen erhältlich, die beide auf [Nützliche Apps](/de/useful-apps#huilian) verlinkt sind:

- **Android:** [StarFun-APK](https://airreps.link/starfun)
- **iPhone:** [StarFun im App Store](https://airreps.link/istarfun)

Die Android-Version ist eine APK und kein Download aus Google Play. Wenn Android die Installation blockiert, aktiviere für deinen Browser oder Dateimanager die Option **Installation aus unbekannten Quellen zulassen** (auch **Unbekannte Apps installieren** genannt). Du findest sie normalerweise unter „Sicherheit“ oder „Bedienungshilfen“ in den Einstellungen. Öffne dann die heruntergeladene `.apk`-Datei und tippe auf **Installieren**.

Bevor du StarFun öffnest, verbinde die Ohrhörer über die normalen Bluetooth-Einstellungen mit deinem Smartphone.

## Den EQ anpassen

Der EQ kann je nach Verkäufer variieren. Deshalb kann dieselbe Version von Charge zu Charge unterschiedlich klingen. StarFun ist die App, die in der Anleitung zum Anpassen des EQ auf Huilian-Geräten empfohlen wird, genauso wie FlyCC für TigerBuilder und BullSuper für HR. Bei den AirPods 4 V2 Huilian werden benutzerdefinierte StarFun-EQ-Profile direkt mit iOS synchronisiert.

Du möchtest nicht ganz von vorn anfangen? Community-Mitglieder teilen ihre EQ-Einstellungen auf Discord (siehe Ende dieser Anleitung). Wie Repliken direkt nach dem Auspacken klingen, erfährst du unter [Klangqualität](/de/introduction/sound-quality).

## Die Firmware mit StarFun aktualisieren

Beginne mit der wichtigsten Regel der Community: **Wenn es funktioniert, lass es in Ruhe.** Firmware-Updates werden hauptsächlich veröffentlicht, um Probleme zu beheben, die durch größere iOS-Updates oder schwerwiegende Hardwarefehler verursacht wurden. Wenn sich deine Ohrhörer problemlos verbinden und richtig klingen, birgt ein Update nur das Risiko, sie unbrauchbar zu machen.

Wenn du ein Update benötigst, arbeite zuerst die Sicherheitscheckliste durch:

1. Lade beide Ohrhörer und das Ladecase auf über 80 % auf.
2. Lass das Ladecase während des Updates an die Stromversorgung angeschlossen.
3. Lass beide Ohrhörer bei geöffnetem Deckel im Case.
4. Lass den Bildschirm deines Smartphones eingeschaltet, damit die Übertragung nicht abbricht.

Aktualisiere die Firmware anschließend in StarFun:

1. Vergewissere dich, dass die Ohrhörer mit deinem Smartphone verbunden und der Deckel geöffnet ist.
2. Öffne **StarFun** und tippe auf das Symbol **Einstellungen / Firmware**.
3. Vergleiche die aktuelle Firmware-Version mit der neuesten Cloud-Version.
4. Tippe auf **Upgrade**. Die App schreibt die Konfigurationsblöcke nacheinander.
5. Sobald die Ohrhörer neu gestartet sind, entferne sie im Bluetooth-Menü deines Smartphones und führe einen Soft-Reset durch.

Verwende StarFun nur mit Huilian-Ohrhörern. Firmware für einen anderen Chipsatz kann die Ohrhörer unbrauchbar machen. Firmware für einen Airoha-Chip macht eine Huilian-Platine sofort unbrauchbar.

Wenn das Update länger als 5 Minuten bei einem Prozentwert stehen bleibt, schließe den Deckel nicht und nimm die Ohrhörer nicht heraus. Versuche es erneut oder starte die App neu, während die Ohrhörer weiterhin im Case liegen. Wenn die Ohrhörer überhaupt nicht mehr reagieren, führe den Hard-Reset unter [So setzt du gefälschte AirPods zurück](/de/articles/how-to-reset-fake-airpods) durch und öffne StarFun erneut. In den meisten Fällen kann das Update erneut ab 0 % installiert werden. Die [Anleitung zum Firmware-Update](/de/articles/how-to-update-fake-airpods-firmware) behandelt alle Chipsätze.

## StarFun findet deine Ohrhörer nicht?

Gehe die folgenden Punkte der Reihe nach durch:

- **Kopple sie zuerst über die Bluetooth-Einstellungen.** StarFun benötigt eine bestehende Verbindung zwischen den Ohrhörern und deinem Smartphone.
- **Überprüfe den Chip.** StarFun ist für Huilian-Modelle. TigerBuilder-Modelle (Airoha) verwenden FlyCC, HR-Modelle verwenden BullSuper. Am einfachsten findest du heraus, welchen Chip du hast, indem du die Apps unter [Nützliche Apps](/de/useful-apps) nacheinander ausprobierst und prüfst, welche sich verbindet.
- **Keine App verbindet sich?** Dann handelt es sich bei deinem Paar wahrscheinlich um einen Klon der untersten Preisklasse mit Jieli-Chipsatz, der von keiner Community-App unterstützt wird. Auch echte Apple AirPods reagieren nicht auf diese Apps.
- **Die Verbindung bricht immer wieder ab?** Lösche den Kopplungscache mit einem Controller-Reset gemäß der [Reset-Anleitung](/de/articles/how-to-reset-fake-airpods). Allgemeine Informationen zu Kopplungsproblemen findest du unter [Gefälschte AirPods verbinden sich nicht](/de/articles/fake-airpods-wont-connect).

::: tip Du möchtest ein Paar, das mit StarFun funktioniert?
Diese Huilian-Versionen nutzen StarFun und haben iCloud Connect ab Werk:

<span class="pick-buy">Pro 3 V7 Huilian ($67–68) bei [Earhive](https://airreps.link/eprov7hl) [HiCity](https://airreps.link/hcprov7hl) [Jenny](https://airreps.link/jprov7hl)</span> <span class="pick-buy">AirPods 5.1 Huilian ($42–43) bei [Earhive](https://airreps.link/e51hl) [HiCity](https://airreps.link/hc51hl) [Jenny](https://airreps.link/j51hl)</span>
:::

## Weiterführende Informationen

- Du besitzt ein TigerBuilder-Modell? Lies die [FlyCC-APK-Anleitung](/de/articles/flycc-app-guide).
- Du schwankst zwischen den beiden V7-Versionen? Vergleiche [AirPods Pro 3 V7 Huilian und V7 TB](/de/articles/airpods-pro-3-v7-huilian-vs-v7-tb).
- Du verwendest deine Repliken mit einem Mac? Die Anleitung empfiehlt Huilian-Modelle; siehe [Funktionieren gefälschte AirPods mit einem Mac?](/de/articles/fake-airpods-on-mac)
- Alle App-Downloads an einem Ort: [Nützliche Apps](/de/useful-apps).
- Du möchtest eine Huilian-Replik kaufen? Mach das [1-Minuten-Quiz](/de/quiz) oder sieh dir die [Verkäuferlinks für AirPods Pro](/de/links/pro) an.

## Frag die Community

Du möchtest mit einer EQ-Einstellung starten, statt bei null anzufangen? Community-Mitglieder teilen ihre EQ-Einstellungen auf dem [AirReps-Discord](https://airreps.link/dghelp). Die meisten Presets sind in **#help-and-advice** angepinnt. Gib bei deiner Frage an, welche Huilian-Version du besitzt.

## Häufig gestellte Fragen

::: details Ist StarFun für iPhone verfügbar?
Ja. StarFun ist sowohl im iOS App Store als auch als Android-APK erhältlich. Beides ist unter [Nützliche Apps](/de/useful-apps#huilian) verlinkt.
:::

::: details Welche AirPods-Repliken funktionieren mit StarFun?
Repliken mit Huilian-Chipsatz: die AirPods Pro 3 V7 Huilian und V6 Huilian, die AirPods Pro 2 V5.4 und V5.3 Huilian sowie die AirPods 4 V2 Huilian und AirPods 5.1 Huilian. In der Firmware-Anleitung werden die Huilian-Chipsätze 247, 277, 377 und 377H3 für StarFun aufgeführt.
:::

::: details Welche App verwenden TigerBuilder-Repliken?
FlyCC. TigerBuilder-Modelle, einschließlich der AirPods Pro 3 V7 TB, verwenden FlyCC. StarFun ist für Huilian-Chipsätze gedacht. Firmware für einen anderen Chipsatz kann die Ohrhörer unbrauchbar machen. Verwende deshalb immer die zum Chip passende App.
:::

::: details Wo kann ich die StarFun-APK herunterladen?
Über den [StarFun-Downloadlink](https://airreps.link/starfun) auf unserer Seite [Nützliche Apps](/de/useful-apps#huilian). Wenn Android die Installation blockiert, aktiviere in den Einstellungen die Option „Installation aus unbekannten Quellen zulassen“.
:::
