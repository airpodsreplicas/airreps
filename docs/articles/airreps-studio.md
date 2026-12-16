---
title: "AirReps Studio: Free Browser App for AirPods Replicas"
description: "Use AirReps Studio v1.5.0 in Chrome or Edge (Bluefy on iPhone) as a free FlyCC, StarFun & BullSuper alternative on PC, Mac, Android and iPhone — flash ULTRA v1.5.0 (from a computer or Android) for real Apple iCloud Connect on Pro 3 V7 TB & Pro 2 V5.3 TB, 10-band EQ & ANC."
category: "Using your reps"
order: 1
---

# AirReps Studio: The Free Browser Companion App for AirPods Replicas

![AirReps Studio — Your AirReps, fully unlocked](/images/airreps-studio/banner.png)

::: tip Launch AirReps Studio v1.5.0 — Real Apple iCloud Connect for TigerBuilder, Free & Zero Installs
Skip sideloading APKs or switching between separate phone apps. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) connects directly to **TigerBuilder (Airoha)**, **Huilian**, and **HR** AirPods replicas in **Chrome or Edge** on Windows and Mac. On phones, it runs in **Chrome** on Android and the free **Bluefy** browser on iPhone and iPad for TigerBuilder (Huilian on phones is untested; HR buds need a computer) — bringing **real Apple iCloud Connect (`MagicPairing CID 0x0030`)** to **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) and **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), 100% locally in your browser with open-source code on **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Open AirReps Studio →</a></p>

> **Quick Answer:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) is a free, open-source web companion app for **Windows, Mac, Linux, Android, and iPhone/iPad** (Chrome or Edge; Bluefy on iPhone) that delivers, on a computer, **full feature parity** with **FlyCC** (TigerBuilder), **StarFun** (Huilian), and **BullSuper** (HR) — with zero installs. In **`v1.5.0`**, it introduces **real Apple iCloud Connect (`MagicPairing CID 0x0030` with AES-SIV, L/R bud AWS sync, and BLE RPA rotation)** for **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) and **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **on-bud `0x0431` SHA-256 verification**, **15% gentler padded zero-cutoff 48 kHz AirPods Pro chimes**, explicit **`.v1.5.0` revision tags**, and a **BLE GATT (Beta) fallback** for macOS AB1562AE — alongside persistent **10-band live EQ**, the **Acoustic Sound Check Lab**, ANC scenes & strength sliders, 3×3 Hearing Assistance, AirPods Max controls, stem remappers, head gestures, live charging rings, and one-click iOS popup/serial restore.

For years, tuning AirPods replicas meant juggling closed-source mobile utilities — FlyCC for TigerBuilder, StarFun for Huilian, BullSuper for HR — and needing an Android device for certain firmware tweaks or popup fixes. **AirReps Studio** unifies all three chipset ecosystems into one fast, transparent web studio that talks directly to your paired earbuds over Web Serial Bluetooth RFCOMM (plus a **BLE GATT (Beta) fallback** for macOS AB1562AE). Nothing is uploaded to a server; every protocol frame, on-bud `0x0431` SHA-256 firmware check, and audio test runs locally in your browser.

<CommunityCta variant="apps" />

## Works on every platform {#works-on-every-platform}

AirReps Studio runs in the browser, so there is nothing to install. Pick the row for your device:

| Platform | Browser | What works | Notes |
| :--- | :--- | :--- | :--- |
| **Windows** | Chrome or Edge | Everything: settings, EQ, firmware flashing | The most reliable choice for flashing. Linux works the same way. |
| **Mac** | Chrome or Edge | Everything: settings, EQ, firmware flashing | Connects through the browser over Web Serial or Bluetooth. See [connect on a computer](#on-a-computer-windows-mac-linux). |
| **Android** | Chrome | Settings, EQ and firmware flashing (TigerBuilder) | Connects over Bluetooth LE. Flashing takes longer than on a computer. Huilian over BLE is untested. HR (BullSuper) buds: use a computer. |
| **iPhone / iPad** | [Bluefy](https://apps.apple.com/app/id1492822055) (free) | Connect, EQ, ANC and controls | Tested on AirPods Pro 3 V7 TB. Safari, Chrome and Firefox on iOS can't connect. See [the iPhone steps](#on-iphone-or-ipad). |

::: tip Flashing firmware? Use a computer
Firmware flashing is most reliable in Chrome or Edge on Windows or Mac. On iPhone, use Studio for settings, EQ and ANC, and flash from a computer.
:::

::: info Native iPhone app
The community is discussing a native iOS port, and that work is welcome. You don't need to wait for it: Studio already works on iPhone today through Bluefy.
:::

## What's new in AirReps Studio v1.5.0

- **Real Apple iCloud Connect (`MagicPairing CID 0x0030`):** Both **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) and **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) now support authentic Apple MagicPairing with **AES-SIV encryption**, **L/R bud AWS key sync**, and **BLE RPA rotation** — enabling seamless iCloud Connect switching across iPhone, iPad, and Mac while keeping 3-device Bluetooth multipoint.
- **On-bud `0x0431` SHA-256 verification:** Verifies the written firmware partition directly on the earbuds' silicon via RACE `0x0431` SHA-256 before committing the reboot.
- **15% gentler padded zero-cutoff 48 kHz AirPods Pro chimes:** Bundled `ULTRA v1.5.0` firmware uses 15% softer, zero-cutoff padded 48 kHz chimes so tones never clip or truncate abruptly.
- **Explicit `.v1.5.0` revision tags:** Bundled ULTRA builds carry clear `.v1.5.0` version suffixes (`V310.1.865.10.ULTRA.v1.5.0` and `V310.1.705.59.ULTRA.v1.5.0`) so you can confirm at a glance which revision is flashed on your buds.
- **BLE GATT (Beta) fallback for macOS AB1562AE:** Connects to Airoha AB1562AE models (such as AirPods Pro 2 V5.2 TB or AirPods Max V3 TB) over Web Bluetooth BLE GATT when macOS RFCOMM serial isn't exposed.

## Supported chipsets & companion apps replaced

AirReps Studio automatically detects which chipset protocol your earbuds speak, making it a true all-in-one **FlyCC alternative for PC and Mac**, **StarFun web alternative**, and **HR BullSuper replacement**:

| Chipset Family | Mobile App Replaced | Example Replica Models | Protocol | Key AirReps Studio v1.5.0 Features |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY over SPP (+ BLE GATT Beta fallback on macOS AB1562AE) | Auto-commit dual-bud FOTA with on-bud `0x0431` SHA-256 verification, **`ULTRA v1.5.0`** firmware (**real Apple iCloud Connect `MagicPairing CID 0x0030`** on Pro 3 V7 TB & Pro 2 V5.3 TB, Live Translation, popup restore & 15% gentler padded 48 kHz chimes), one-click iOS popup & serial restore, 10-band live PEQ (4 flash slots), ANC & FlyCC ANC scenes (`Traffic / Indoor / Meditation`), wind sensitivity, spatial gyro calibrate/sync, Call Control (End Call), In-Ear Sensitivity L/R sliders (with 40% reset), press sensitivity & timing, AirPods Max controls (Digital Crown, ANC button cycle, Headset Style), Find My Buds, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | LFSR handshake, ANC / Adaptive / Wind, Conversation Awareness, Personalized Volume, Loud Sound Reduction, Spatial Audio, 3×3 Hearing Assistance + Split L/R sliders, built-in & 10-band live EQ + **SLEQ v2 Flash Save/Read** (persists across reboots), context-aware stem remapper, live charging rings & status pushes, experimental `.up` OTA flashing *(Discretion Advised)* |
| **HR** (BullSuper Airoha builds) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, legacy HR units | BullSuper AT over SPP `0x1101` | Full AT-over-SPP parity: ANC / Off / Transparency / Adaptive, ANC & Transparency strength sliders, built-in EQ presets, stem remapper + 4-mode ANC cycle mask, per-bud press sensitivity, Game Mode, Voice Wake, iOS Popup, In-Ear, Conversation Awareness, Head Gestures (Nod/Shake accept), Case / Left / Right serial writes, live charging rings, hardware/case metadata & QC card export |

If your earbuds do not respond to TigerBuilder, Huilian, or HR protocols, they likely run a budget Jieli or Bluetrum chip that has no companion app protocol.

![AirReps Studio desktop interface for TigerBuilder, Huilian, and HR earbuds](/images/airreps-studio/studio-hero.png)

## Key features in AirReps Studio

### 1. Custom firmware flashing, real iCloud Connect & iOS popup restore

AirReps Studio lets you **update AirPods replica firmware directly in your browser** without sideloading untrusted APKs or running terminal commands:

- **Auto-commit dual-bud verified TigerBuilder / Airoha FOTA:** Every bundled official and community build is verified locally by SHA-256 checksum, checked against the target chipset, and confirmed after flashing with **on-bud `0x0431` SHA-256 verification** before committing — keeping left and right earbuds synchronized on reboot.
- **Bundled `ULTRA v1.5.0` firmware with real Apple iCloud Connect:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Adds **real Apple iCloud Connect (`MagicPairing CID 0x0030` with AES-SIV, L/R bud AWS sync, and BLE RPA rotation)**, **Live Translation** (with an Apple Intelligence-compatible iPhone), **15% gentler padded zero-cutoff 48 kHz AirPods Pro chimes**, **zero idle hiss**, and the **native iOS pairing popup restored** — with explicit `.v1.5.0` revision tagging.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Brings the same **real Apple iCloud Connect (`MagicPairing CID 0x0030`)**, **15% gentler padded zero-cutoff 48 kHz AirPods Pro chimes**, and explicit `.v1.5.0` revision tagging to the flagship Pro 2 TigerBuilder build.
- **One-click iOS popup toggle & serial management:** Need to restore or disable the animated iOS connect card on a Pro 3 V7 TB without owning an Android phone? Toggle the popup flag and restore your serial number in one click directly inside Studio (see also our dedicated [iOS popup guide](/articles/airpods-popup-toggle)).
- **Experimental Huilian `.up` OTA flashing (Discretion Advised):** Huilian owners can drop a StarFun `.up` firmware package directly into the Firmware tab. AirReps Studio validates the `CONFIG` header, `FIRM`/`OTAP` partition table, CRC-16/CCITT, and SHA-256 locally, then enforces strict pre-flight checks (both buds out of the case and connected, battery **≥ 40% and not charging**, and `C013` OTA support confirmed) plus an explicit **Discretion Advised** confirmation before flashing.

![AirReps Studio Huilian StarFun experimental .up OTA firmware flasher with pre-flight safety checks](/images/airreps-studio/huilian-ota.png)

::: warning Huilian OTA flashing carries higher risk than TigerBuilder FOTA
Unlike dual-sync TigerBuilder updates, StarFun flashes Huilian earbuds **one bud at a time sequentially**: after the first bud finishes and reboots, you reconnect and flash the second bud with the exact same `.up` image (unless your firmware supports dual-sync). Always disable multipoint on other phones, keep both buds out of the case, and never flash an unverified `.up` file. Read [How to Update Fake AirPods Firmware Safely](/articles/how-to-update-fake-airpods-firmware) before flashing any chipset.
:::

### 2. 10-band live parametric EQ & Acoustic Sound Check Lab

Out of the box, many replica batches lean bass-heavy or slightly sharp in the upper midrange. AirReps Studio gives you a real-time **10-band parametric EQ** that writes straight to your earbuds' hardware DSP so your tuning travels with the buds to iPhone, iPad, Android, and Mac:

- **Real-time curve & curated presets:** Start from **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V**, or **Warm & Smooth**, then drag any of the 10 bands live while music plays.
- **Persistent hardware EQ across all 3 chipsets:** Save up to **4 custom PEQ flash slots** on TigerBuilder earbuds, use built-in & 10-band live EQ with **SLEQ v2 Flash Save/Read** (persists across reboots) on Huilian, or switch built-in EQ presets on HR.
- **One-line Discord share codes:** Export any EQ curve as a single `AIRREPS-EQ1:...` string to share in the AirReps Discord, or paste someone else's code to load their exact 10 bands instantly.

Built directly underneath the equalizer is the zero-dependency **Acoustic Sound Check & Audition Lab** — a Web Audio studio for testing both your EQ and your hardware quality control:

- **Stereo & Balance Check (`L`, `L+R`, `R`, `L → C → R`):** Hard-panned studio chimes verify left/right orientation, center focus, and whether both drivers match in loudness.
- **ANC & Seal Isolation Noise Generator:** Generate **Cabin Rumble** (low-pass brown noise with a 95 Hz cabin hum for ANC testing), **Cafe & Street** (warm pink noise shaped around ambient speech for Transparency testing), and **White Noise** (for ear-tip seal and hiss checks).
- **20 Hz–20 kHz Driver Sweep & Frequency Anchors:** Sweep across the full audible range or tap quick tones (**40 Hz** Sub-bass, **100 Hz** Punch, **1 kHz** Vocal, **4 kHz** Presence, **10 kHz** Air) to spot driver rattle or imbalance.
- **Live EQ Reference Loop:** Audition **Bass**, **Mids**, and **Air** on a live loop; optional browser EQ preview turns off automatically while hardware is connected so your EQ isn't applied twice.

![AirReps Studio 10-band parametric EQ presets and Acoustic Sound Check Audition Lab](/images/airreps-studio/sound-check-lab.png)

### 3. Full ANC, audio, hearing assistance, gestures & AirPods Max parity

AirReps Studio `v1.5.0` exposes every low-level control across all three companion ecosystems — including settings iOS hides or fails to sync on replicas:

- **Noise Control, Scenes & Strength Sliders:** Switch between ANC, Transparency, Adaptive, and Off across all three chipsets; pick FlyCC **ANC scenes (`Traffic / Indoor / Meditation`)** and wind sensitivity on TigerBuilder; adjust **ANC / Adaptive / Wind** on Huilian; and dial in **ANC & Transparency strength sliders** plus a **4-mode ANC cycle mask** on HR.
- **Huilian Hearing Assistance & Smart Audio:** Unlock **3×3 Hearing Assistance + Split L/R sliders**, **Conversation Awareness**, **Personalized Volume**, and **Loud Sound Reduction** over the native StarFun LFSR handshake.
- **Spatial Audio, Sensors & AirPods Max Controls:** Calibrate/sync the spatial audio gyroscope, adjust **In-Ear Sensitivity L/R sliders** (with 40% reset), trigger **Find My Buds**, and configure **AirPods Max controls** (Digital Crown direction, ANC button cycle, and Headset Style) on TigerBuilder.
- **Stem Remappers, Call Controls & HR Extras:** Customize press sensitivity & timing plus **Call Control (End Call)** on TigerBuilder; remap stems with the **context-aware stem remapper** on Huilian; and toggle **per-bud press sensitivity**, **Game Mode**, **Voice Wake**, **iOS Popup**, **In-Ear**, **Conversation Awareness**, and **Head Gestures (Nod/Shake accept)** on HR.

### 4. Identity repair, live charging rings, shareable QC cards & Advanced Lab

Every connected pair gets a complete hardware readout and maintenance toolkit:

- **Verify chipset, firmware & case metadata:** Confirm exact silicon, firmware version (including explicit `.v1.5.0` ULTRA revision tags), and HR hardware/case metadata immediately — useful right after delivery to verify you received the exact model you ordered.
- **Per-bud Bluetooth name repair & serial numbers:** Fix mismatched left/right Bluetooth names across all stored records on both buds, and inspect or write Case, Left, and Right serial numbers on TigerBuilder and HR builds.
- **Live charging rings & status pushes:** Watch real-time Left bud, Right bud, and Case charge rings and passive status pushes without interrupting audio.
- **Shareable QC Cards:** Export a clean hardware verification card summarizing chipset, firmware, and status to share on Reddit or Discord when asking for QC checks.
- **Advanced Lab:** Power users and developers get an **NVKEY inspector**, **firmware dumper**, and **live packet console** for deep diagnostics.

## How to connect your earbuds (step by step)

AirReps Studio requires **zero software installation**. Follow the steps for your device.

### On a computer (Windows, Mac, Linux) {#on-a-computer-windows-mac-linux}

1. **Pair your earbuds with your computer** in macOS System Settings, Windows Bluetooth Settings, or your Linux Bluetooth manager.
2. **Take both earbuds out of the charging case** so left and right stay linked and active.
3. **Close any mobile companion app** (`FlyCC`, `StarFun`, or `BullSuper`) on your phone — Bluetooth RFCOMM control channels allow only one app connection at a time.
4. Open **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** in **Google Chrome** or **Microsoft Edge** (desktop browsers with Web Serial Bluetooth RFCOMM and Web Bluetooth support).
5. Click **Connect earbuds**, pick your paired AirPods replica from the browser's Bluetooth port prompt, and wait a couple of seconds for Studio to identify your chipset and load your live settings. *(On macOS with a Huilian or **AB1562AE** pair where RFCOMM isn't listed, use **Connect via macOS Bridge** or **Connect via BLE (Beta)**.)*

### On Android

1. Open **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** in **Chrome** on your phone.
2. Take both buds out of the case and close FlyCC or StarFun.
3. Tap **Connect via BLE (Beta)** and pick your buds from the list.

TigerBuilder buds get live controls, ANC, EQ, the iOS popup toggle and firmware updates over Bluetooth LE. A BLE firmware update takes about 15–20 minutes, against about 8 on a computer. Huilian over BLE is untested. For HR (BullSuper) buds, use a computer.

### On iPhone or iPad {#on-iphone-or-ipad}

Studio works on iPhone and iPad in the free **[Bluefy](https://apps.apple.com/app/id1492822055)** browser, over Bluetooth LE. Safari, Chrome and Firefox on iOS have no Web Bluetooth, so they can't connect.

1. Install **[Bluefy](https://apps.apple.com/app/id1492822055)** from the App Store.
2. Open **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** in Bluefy.
3. Take the buds out of the case.
4. In iOS **Settings → Bluetooth**, tap **ⓘ** next to them and choose **Disconnect**.
5. Keep any real AirPods in their case.
6. In Studio, tap **Connect via BLE (Beta)** and pick your buds from the list. Ignore speakers (a Sonos speaker shows up as "S24 … LE") and other devices.
7. If nothing shows up, put the buds back in the case for 5 seconds, take them out and try again.

Tested on AirPods Pro 3 V7 TB (TigerBuilder): connect, EQ, ANC and controls all work. Huilian over Bluetooth on iPhone is untested. For HR (BullSuper) buds and for firmware flashing, use a computer with Chrome or Edge.

::: tip No earbuds handy yet? Try the offline tools and simulators
The **10-band Equalizer**, **Acoustic Sound Check Lab**, and **Firmware catalog** work in any modern browser without connecting hardware. You can also explore the full interface right now using built-in hardware simulators: [TigerBuilder demo](https://studio.airpodsreplicas.com/?demo=tb), [Huilian demo](https://studio.airpodsreplicas.com/?demo=huilian), or [HR demo](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Related guides

- Browse all mobile and desktop companion tools in [Useful Apps](/useful-apps).
- Need the mobile app for Airoha models? Read our [FlyCC App Guide](/articles/flycc-app-guide).
- Using a Huilian pair on Android or iPhone? Read our [StarFun App Guide](/articles/starfun-app-guide).
- Read essential brick-prevention rules in [How to Update Fake AirPods Firmware Safely](/articles/how-to-update-fake-airpods-firmware).
- Only need to flip the iOS connect card or serial? See [Turn the iOS AirPods Popup On or Off](/articles/airpods-popup-toggle).

## FAQ

::: details Is AirReps Studio free and open-source?
Yes. AirReps Studio is 100% free, MIT-licensed open-source software maintained by the AirReps community on [GitHub](https://github.com/airpodsreplicas/airreps-studio). Everything runs locally inside your browser — no accounts, no tracking, and no firmware files are uploaded to any server.
:::

::: details Does AirReps Studio work on Mac, Windows, Linux, Android, and iPhone?
Yes. On **Windows, Mac and Linux**, use **Chrome** or **Edge**: everything works, including firmware flashing. On **Android**, use **Chrome**: it connects over Bluetooth LE for settings, EQ and flashing. On **iPhone and iPad**, use the free **[Bluefy](https://apps.apple.com/app/id1492822055)** browser: connect, EQ, ANC and controls work (tested on AirPods Pro 3 V7 TB). Safari, Chrome and Firefox on iOS can't connect. HR (BullSuper) buds need a computer on every platform, and on iPhone you flash firmware from a computer too. The EQ designer, Sound Check Lab and firmware catalog work in any modern browser. See [Works on every platform](#works-on-every-platform).
:::

::: details Does AirReps Studio replace FlyCC, StarFun, and BullSuper?
On desktop, yes — AirReps Studio `v1.5.0` achieves full parity with **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian), and **BullSuper** (HR) in one unified browser interface without sideloading APKs. Any settings you save — including EQ curves (TB 4 flash slots & Huilian SLEQ v2 flash save), stem remaps, ANC scenes/sliders, firmware, and popup state — are stored directly on the earbuds' internal memory and carry over to iPhone, iPad, Android, and Mac.
:::

::: details Does AirReps Studio v1.5.0 add real Apple iCloud Connect to TigerBuilder models?
Yes. Flashing the bundled **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) or **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) firmware in AirReps Studio `v1.5.0` enables **real Apple iCloud Connect (`MagicPairing CID 0x0030`)** with AES-SIV encryption, L/R bud AWS sync, and BLE RPA rotation — alongside on-bud `0x0431` SHA-256 verification and 15% gentler padded zero-cutoff 48 kHz AirPods Pro chimes. On Pro 3 V7 TB, `ULTRA v1.5.0` also includes Live Translation (with an Apple Intelligence-compatible iPhone) and the restored iOS pairing popup.
:::

::: details Can AirReps Studio restore the iOS popup on AirPods Pro 3 V7 TB?
Yes. On **AirPods Pro 3 V7 TB** (TigerBuilder), AirReps Studio lets you toggle the iOS pairing popup back on and restore your serial number in one click, or flash the community **`V310.1.865.10.ULTRA.v1.5.0`** firmware with **real Apple iCloud Connect**, **Live Translation** (on an Apple Intelligence-compatible iPhone), 15% gentler padded 48 kHz AirPods Pro chimes, zero idle hiss, and the iOS popup restored — all straight from Chrome or Edge with no Android phone required.
:::

::: details Is Huilian firmware flashing in AirReps Studio safe?
Huilian `.up` OTA flashing is labeled **Experimental (Discretion Advised)** because StarFun's Huilian protocol flashes one earbud at a time sequentially and carries higher bricking risk than dual-bud TigerBuilder FOTA. AirReps Studio reduces risk by verifying `CONFIG`, partition tables, CRC-16, and SHA-256 locally and checking that both buds are out of the case with at least 40% battery before unlocking the flash button — but you should only flash verified `.up` builds for your exact model and keep multipoint disconnected.
:::

::: details Why won't AirReps Studio detect my AirPods replicas?
On iPhone, use Bluefy and follow [the iPhone steps](#on-iphone-or-ipad). On a computer, first confirm you are using **Chrome or Edge**, that your earbuds are **already paired** in your computer's Bluetooth settings with **both buds out of the case**, and that **FlyCC, StarFun, or BullSuper are closed** on your phone (only one app can hold the Bluetooth control channel). On macOS with an **AB1562AE** pair, try the **BLE GATT (Beta)** fallback option. If Studio still cannot talk to the earbuds, your pair likely uses a budget Jieli or Bluetrum chip rather than TigerBuilder, Huilian, or HR silicon.
:::
