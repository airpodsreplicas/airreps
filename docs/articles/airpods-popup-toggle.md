---
title: "Turn the iOS AirPods Popup On or Off (FlyCC & Mac/PC Tool)"
description: "The iOS pairing popup is a firmware flag, not an app feature. Here's how to remove it or get it back — with FlyCC, or with a free Mac/Windows tool if you don't have Android."
category: "Using your reps"
order: 18
---

# Turn the iOS AirPods Popup On or Off

The animated "AirPods connected" popup on iPhone is real on most replicas — but it's not to everyone's taste. Some people want it gone (it draws attention, or it keeps firing on a device they don't want it on), and others are stuck because a previous owner turned it off and they can't get it back. Good news: **it's just a firmware setting you can flip**, and it works in both directions.

::: info Which models this covers
This page is about the **AirPods Pro 3 V7 TB** (TigerBuilder / YFY firmware). The popup toggle there is a firmware flag. Other replica models expose it differently or not at all — don't assume the same switch or tool works on them.
:::

> **Quick Answer:** The popup is a flag stored in the earbuds' firmware (setting `id 3`), not a phone or app setting. Turn it **off** with the **"Popup Off"** switch in FlyCC, or with the free [airreps-popup](#no-android-a-free-mac-or-pc-tool) tool on a Mac or Windows PC. Turn it back **on** the same way. The change is saved on the buds and follows them to every phone, including iPhone.

Because the flag lives on the earbuds, you only change it once, on any device, then use the buds on iOS as normal. You don't need to toggle it per phone.

## Turn it off or on in FlyCC

FlyCC is the TigerBuilder/Airoha companion app; on this chipset it exposes the popup switch directly.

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

FlyCC is Android-only, and some people don't own an Android phone. The community tool **airreps-popup** does the same job from a **Mac or Windows PC** over Bluetooth:

- `off` — remove the popup.
- `on` — bring it back.
- `status` — read the current state without changing anything.

It talks to the same firmware flag, so the result is identical to the FlyCC switch and carries to your iPhone.

### Set it up

1. Pair the earbuds to your computer (Mac or Windows).
2. Install [Python 3.10+](https://www.python.org/downloads/).
3. In a terminal, from the tool folder:

   ```sh
   python3 -m venv .venv && source .venv/bin/activate
   pip install -e .
   ```

   On Windows PowerShell use `py -m venv .venv`, then `.venv\Scripts\activate`, then `pip install -e .`.

### Use it

On a Mac it lists your paired earbuds and lets you pick one:

```sh
airreps-popup off
airreps-popup on
airreps-popup status
```

You can also pass the address directly:

```sh
airreps-popup off --address 07:11:31:10:81:90
```

On Windows the tool finds the buds over Bluetooth LE; pass `--name "AirPods"` if several are nearby.

Download and full instructions live in the project: **[airreps-popup on GitHub](https://github.com/airpodsreplicas/airreps-popup)**.

## Things to know

- **It's reversible.** If you suppress the popup and change your mind, run `on` (or flip the FlyCC switch back). Nothing is permanent.
- **It follows the buds, not the phone.** Set it once; it applies on iPhone, Mac, another phone — everywhere.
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
