---
title: "Turn the iOS AirPods Popup On or Off, or Change the Serial"
description: "The iOS pairing popup is a firmware flag, not an app feature. Here's how to remove it or get it back — with FlyCC, or with a free Mac/Windows tool if you don't have Android."
category: "Using your reps"
order: 18
---

# Turn the iOS AirPods Popup On or Off (or Change the Serial)

::: tip Easiest Option: Use AirReps Studio in Chrome or Edge
No Android phone or terminal commands needed: **[AirReps Studio](https://studio.airpodsreplicas.com)** lets you manage the iOS popup and flash **Ultra** custom firmware (with AirPods Pro chimes & popup fix) straight in Chrome or Edge on desktop — plus 10-band parametric EQ, Sound Check Lab, and ANC/gestures/hearing assistance for TigerBuilder, Huilian & HR. **[Open AirReps Studio →](https://studio.airpodsreplicas.com)**
:::

The animated "AirPods connected" popup on iPhone is real on most replicas — but it's not to everyone's taste. Some people want it gone (it draws attention, or it keeps firing on a device they don't want it on). Others lost it after a FlyCC firmware update, got a pair without it, or are stuck because a previous owner turned it off and they can't get it back. Good news: **it's just a firmware setting you can flip**, and it works in both directions.

::: info Which models this covers
This page is about the **AirPods Pro 3 V7 TB** (TigerBuilder / YFY firmware). The popup toggle there is a firmware flag. Other replica models expose it differently or not at all — don't assume the same switch or tool works on them.
:::

> **Quick Answer:** The popup is a flag stored in the earbuds' firmware (setting `id 3`), not a phone or app setting. Turn it **off** with the **"Popup Off"** switch in [FlyCC](/useful-apps#tigerbuilder) on Android, or with the free [airreps-popup](#no-android-a-free-mac-or-pc-tool) tool on a Mac or Windows PC. Turn it back **on** the same way. The change is saved on the buds and follows them to every phone, including iPhone.

Because the flag lives on the earbuds, you only change it once, on any device, then use the buds on iOS as normal. You don't need to toggle it per phone.

::: warning This is not permanent
A firmware update can reset the popup setting (and the serial), so a pair you set up won't stay that way forever — you'll need to re-apply it after any update. Apply it again the same way you first did: the **"Popup Off"** switch in the [FlyCC app](/useful-apps#tigerbuilder), or with the free [Mac/Windows tool](#no-android-a-free-mac-or-pc-tool) below.
:::

## Turn it off or on in FlyCC

FlyCC is the TigerBuilder/Airoha companion app; on this chipset it exposes the popup switch directly. Get the Android APK from [Useful Apps](/useful-apps#tigerbuilder) if you don't have it yet; the [FlyCC guide](/articles/flycc-app-guide) covers installing it.

1. Open **FlyCC** and connect your earbuds (out of the case, lid open).
2. On the device page, scroll to the bottom.
3. Find **"Popup Off"**.
   - Switch it **on** to remove the iOS popup.
   - Switch it **off** to bring the popup back.

That's it. The buds keep the setting after you disconnect.

> **Tip:** Don't confuse it with **"Flycc popup"** — that switch only controls FlyCC's *own* in-app card, not the iOS popup.

### "I don't see the Popup Off switch"

Three reasons, in order:

- **You're not connected to the buds.** The row is hidden until a device is connected in FlyCC.
- **You're looking at the wrong switch.** "Flycc popup" is not it; scroll further to "Popup Off".
- **Your FlyCC is old.** Update to the current build from the [Useful Apps page](/useful-apps).

## No Android? A free Mac or PC tool

The popup switch is in FlyCC on Android, and some people don't own an Android phone. The community tool **airreps-popup** does the same job from a **Mac or Windows PC** over Bluetooth:

- `off` — remove the popup.
- `on` — bring it back.
- `status` — read the current state without changing anything.

It talks to the same firmware flag, so the result is identical to the FlyCC switch and carries to your iPhone.

### Run it

Pair the earbuds to your computer first, with them **out of the case**. Then paste the one-liner for your OS into a terminal and pick from the menu:

**macOS (Terminal):**

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash
```

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.ps1 | iex
```

It installs everything it needs, including Python, on its own. In the menu choose **1** to remove the popup or **2** to bring it back. It lists your paired earbuds and you pick yours.

You can skip the menu with a command:

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash -s -- off
```

On Windows, set the command first, then paste the line: `$env:AIRREPS_POPUP_CMD='off'`.

Download and full instructions live in the project: **[airreps-popup on GitHub](https://github.com/airpodsreplicas/airreps-popup)**.

## Change the serial number

The serial number (the one in Settings → General → About and in Bluetooth settings) is the same kind of firmware data as the popup — and the same tool changes it. Like the popup, a firmware update wipes it and you re-add it.

Show the current serial:

```sh
airreps-popup serial
```

Set a new one (10 ASCII characters is the usual AirPods format, max 30):

```sh
airreps-popup serial QXNRHHYXP6
```

It writes to both earbuds and reads back. The new value shows once you reconnect or re-pair. Note the left/right per-bud serials are baked per unit and don't change.

## Things to know

- **It's reversible.** If you suppress the popup and change your mind, run `on` (or flip the FlyCC switch back). It doesn't stick for good.
- **It applies to the buds, not one phone.** Once set it holds on iPhone, Mac and any other phone — until a firmware update resets it and you re-apply.
- **One app at a time.** The control channel is exclusive — disconnect FlyCC before using the PC tool, and vice-versa.
- **Not every model has it.** It's a flag on the **Pro 3 V7 TB** (YFY firmware). Budget Jieli clones don't expose it, and other Airoha chipsets use a different settings layout — the PC tool checks and refuses to write if the unit doesn't answer the YFY channel.

## FAQ

::: details Does removing the popup stop the buds working on iPhone?
No. It only removes the connect animation. Pairing, audio, ANC, controls, and battery all behave exactly the same.
:::

::: details Is the popup on by default?
Usually yes. This is mostly for people who want it gone, or who inherited a pair with it switched off.
:::

::: details Can I still pair normally after turning it off?
Yes. Pair from Bluetooth settings like any headset; the buds just no longer show the animated card.
:::

::: details Will a firmware update reset it?
A firmware flash can reset settings. Check with `status` (or FlyCC) after any update and set it again if needed.
:::
