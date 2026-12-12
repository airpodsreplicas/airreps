---
title: "Activer ou désactiver la fenêtre pop-up iOS, ou changer le numéro de série"
description: "La fenêtre pop-up de jumelage iOS est un indicateur du firmware sur le Pro 3 V7 TB. Restaurez le pop-up et le numéro de série en un clic avec AirReps Studio (ou flashez le firmware ULTRA), ou utilisez FlyCC / l’outil CLI."
category: "Utiliser vos répliques"
order: 18
---

# Activer ou désactiver la fenêtre pop-up iOS (ou changer le numéro de série)

::: tip Option la plus simple : utilisez AirReps Studio dans Chrome ou Edge
Pas besoin de téléphone Android ni de commandes terminal : **[AirReps Studio](https://studio.airpodsreplicas.com)** restaure à la fois la fenêtre pop-up iOS et le numéro de série en un clic directement dans Chrome ou Edge sur ordinateur — et inclut le firmware communautaire **`V310.1.865.10.ULTRA`** (traduction en direct, sons AirPods Pro 48 kHz et pop-up restauré) ainsi que la parité complète `v1.1.0` avec FlyCC, StarFun et BullSuper. **[Ouvrir AirReps Studio →](https://studio.airpodsreplicas.com)**
:::

La fenêtre animée « AirPods connectés » sur iPhone fonctionne vraiment sur la plupart des répliques — mais elle ne plaît pas à tout le monde. Certains préfèrent la masquer (elle attire l’attention ou s’affiche sans cesse sur un appareil sur lequel ils ne la veulent pas). D’autres l’ont perdue après une mise à jour du firmware dans FlyCC, ont reçu une paire sans elle ou se retrouvent bloqués parce qu’un ancien propriétaire l’a désactivée. Bonne nouvelle : **ce n’est qu’un réglage du firmware que vous pouvez basculer**, et cela fonctionne dans les deux sens.

::: info Modèles concernés
Cette page concerne les **AirPods Pro 3 V7 TB** (firmware TigerBuilder / YFY). Le basculement du pop-up y est un indicateur de firmware. D’autres modèles de répliques exposent ce réglage différemment ou pas du tout — ne supposez pas que le même interrupteur ou le même outil fonctionne dessus.
:::

> **Réponse rapide :** La fenêtre pop-up est un indicateur stocké dans le firmware des écouteurs (réglage `id 3`), et non un paramètre du téléphone ou de l’application. La manière la plus rapide de la restaurer ou de la basculer — et de restaurer votre numéro de série — consiste à cliquer une fois dans **[AirReps Studio](https://studio.airpodsreplicas.com)** dans Chrome ou Edge (qui intègre également le firmware `V310.1.865.10.ULTRA` avec traduction en direct, pop-up restauré et sons AirPods Pro 48 kHz). Comme alternatives, utilisez l’interrupteur **« Popup Off »** dans [FlyCC](/fr/useful-apps#tigerbuilder) sur Android, ou l’outil CLI gratuit [airreps-popup](#no-android-a-free-mac-or-pc-tool) sur Mac ou Windows. Le réglage est enregistré dans les écouteurs et les suit sur tous les téléphones, y compris l’iPhone.

Comme l’indicateur est stocké sur les écouteurs, il suffit de le modifier une seule fois sur n’importe quel appareil, puis d’utiliser les écouteurs normalement sous iOS. Inutile de répéter l’opération sur chaque téléphone.

::: warning Ce réglage n’est pas permanent
Une mise à jour officielle du firmware dans FlyCC peut réinitialiser le réglage du pop-up (et le numéro de série) ; vous devrez donc le réappliquer après une mise à jour. Restaurez les deux en un clic dans **[AirReps Studio](https://studio.airpodsreplicas.com)** (ou flashez `V310.1.865.10.ULTRA` pour que le pop-up soit restauré d’office), ou réappliquez-le avec l’interrupteur **« Popup Off »** dans [FlyCC](/fr/useful-apps#tigerbuilder) sur Android / l’[outil CLI gratuit Mac/Windows](#no-android-a-free-mac-or-pc-tool) ci-dessous.
:::

## L’activer ou la désactiver dans FlyCC

FlyCC est l’application compagnon de TigerBuilder/Airoha ; sur ce chipset, elle expose directement l’interrupteur du pop-up. Récupérez l’APK Android sur [Applications utiles](/fr/useful-apps#tigerbuilder) si vous ne l’avez pas encore ; le [guide FlyCC](/fr/articles/flycc-app-guide) explique comment l’installer.

1. Ouvrez **FlyCC** et connectez vos écouteurs (hors du boîtier, couvercle ouvert).
2. Sur la page de l’appareil, faites défiler jusqu’en bas.
3. Trouvez **« Popup Off »**.
   - **Activez-le** pour masquer la fenêtre pop-up iOS.
   - **Désactivez-le** pour faire réapparaître la fenêtre pop-up.

C’est tout. Les écouteurs conservent le réglage après déconnexion.

> **Astuce :** Ne le confondez pas avec **« Flycc popup »** — cet interrupteur contrôle uniquement la *propre* fenêtre interne de FlyCC, pas la fenêtre pop-up iOS.

### « Je ne vois pas l’interrupteur Popup Off »

Trois causes possibles, par ordre :

- **Vous n’êtes pas connecté aux écouteurs.** La ligne reste masquée tant qu’aucun appareil n’est connecté dans FlyCC.
- **Vous regardez le mauvais interrupteur.** « Flycc popup » n’est pas le bon ; descendez encore jusqu’à « Popup Off ».
- **Votre version de FlyCC est ancienne.** Mettez à jour vers la version actuelle depuis la page [Applications utiles](/fr/useful-apps).

## Pas d’Android ? Un outil gratuit pour Mac ou PC {#no-android-a-free-mac-or-pc-tool}

L’interrupteur se trouve dans FlyCC sur Android, et tout le monde ne possède pas de smartphone Android. L’outil communautaire **airreps-popup** fait exactement la même chose depuis un **Mac ou un PC Windows** via Bluetooth :

- `off` — masque la fenêtre pop-up.
- `on` — la rétablit.
- `status` — lit l’état actuel sans rien modifier.

Il communique avec le même indicateur du firmware ; le résultat est donc identique à l’interrupteur FlyCC et s’applique également sur votre iPhone.

### L’exécuter

Jumelez d’abord les écouteurs à votre ordinateur, **hors du boîtier**. Collez ensuite la commande correspondant à votre système dans un terminal et choisissez dans le menu :

**macOS (Terminal) :**

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash
```

**Windows (PowerShell) :**

```powershell
irm https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.ps1 | iex
```

L’outil installe automatiquement tout ce dont il a besoin, y compris Python. Dans le menu, choisissez **1** pour masquer la fenêtre pop-up ou **2** pour la réactiver. Il affiche vos écouteurs jumelés afin que vous sélectionniez les vôtres.

Vous pouvez ignorer le menu en passant directement la commande :

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash -s -- off
```

Sous Windows, définissez d’abord la commande puis collez la ligne : `$env:AIRREPS_POPUP_CMD='off'`.

Le téléchargement et les instructions complètes sont disponibles sur le dépôt du projet : **[airreps-popup sur GitHub](https://github.com/airpodsreplicas/airreps-popup)**.

## Changer le numéro de série

Le numéro de série (celui affiché dans Réglages → Général → Informations et dans les réglages Bluetooth) est stocké de la même manière dans le firmware que le pop-up — et le même outil permet de le modifier. Comme le pop-up, une mise à jour du firmware l’efface et il faut le réajouter.

Afficher le numéro de série actuel :

```sh
airreps-popup serial
```

Définir un nouveau numéro de série (10 caractères ASCII pour le format habituel des AirPods, 30 max) :

```sh
airreps-popup serial QXNRHHYXP6
```

L’outil écrit sur les deux écouteurs puis vérifie la lecture. La nouvelle valeur apparaît après reconnexion ou nouveau jumelage. Notez que les numéros de série individuels gauche/droite sont gravés par unité et ne changent pas.

## Ce qu’il faut savoir

- **C’est réversible.** Si vous masquez le pop-up puis changez d’avis, lancez `on` (ou rebasculez l’interrupteur FlyCC). Ce n’est pas définitif.
- **Cela s’applique aux écouteurs, pas à un seul téléphone.** Une fois défini, le réglage reste valable sur iPhone, Mac et tout autre téléphone — jusqu’à ce qu’une mise à jour du firmware le réinitialise et que vous le réappliquiez.
- **Une seule application à la fois.** Le canal de contrôle est exclusif — déconnectez FlyCC avant d’utiliser l’outil PC, et inversement.
- **Tous les modèles ne sont pas concernés.** Il s’agit d’un indicateur propre aux **Pro 3 V7 TB** (firmware YFY). Les clones économiques Jieli ne l’exposent pas et d’autres puces Airoha utilisent une structure de réglages différente — l’outil PC vérifie et refuse d’écrire si l’appareil ne répond pas sur le canal YFY.

## FAQ

::: details Masquer la fenêtre pop-up empêche-t-il les écouteurs de fonctionner sur iPhone ?
Non. Cela supprime uniquement l’animation de connexion. Le jumelage, l’audio, l’ANC, les commandes et la batterie fonctionnent exactement de la même manière.
:::

::: details La fenêtre pop-up est-elle activée par défaut ?
Généralement oui. Cet outil s’adresse surtout aux personnes qui souhaitent la désactiver, ou qui ont récupéré une paire sur laquelle elle était désactivée.
:::

::: details Puis-je encore jumeler les écouteurs normalement après l’avoir désactivée ?
Oui. Jumelez-les depuis les réglages Bluetooth comme n’importe quel casque ; les écouteurs n’afficheront simplement plus la carte animée.
:::

::: details Une mise à jour du firmware la réinitialise-t-elle ?
Un flashage du firmware peut réinitialiser les réglages. Vérifiez avec `status` (ou dans FlyCC / AirReps Studio) après toute mise à jour et réappliquez le réglage si nécessaire.
:::
