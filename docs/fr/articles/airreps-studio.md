---
title: 'AirReps Studio : application gratuite pour navigateur dédiée aux répliques d’AirPods'
description: 'Utilisez AirReps Studio v1.5.0 dans Chrome ou Edge comme alternative gratuite à FlyCC, StarFun et BullSuper sur PC et Mac — flashez ULTRA v1.5.0 pour bénéficier de la véritable connexion Apple iCloud sur Pro 3 V7 TB et Pro 2 V5.3 TB, avec égaliseur 10 bandes et ANC.'
category: Utilisation de vos répliques
order: 1
---
# AirReps Studio : l’application compagnon gratuite pour navigateur dédiée aux répliques d’AirPods

![AirReps Studio — vos AirReps, entièrement déverrouillés](/images/airreps-studio/banner.png)

::: tip Découvrez AirReps Studio v1.5.0 — véritable connexion Apple iCloud pour TigerBuilder, gratuite et sans installation
Oubliez le sideloading d’APK ou le passage d’une application mobile à l’autre. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) se connecte directement aux répliques d’AirPods **TigerBuilder (Airoha)**, **Huilian** et **HR** depuis **Chrome ou Edge** sur ordinateur — et apporte la **véritable connexion Apple iCloud (`MagicPairing CID 0x0030`)** aux **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) et **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), entièrement en local dans votre navigateur, avec un code open source sur **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Ouvrir AirReps Studio →</a></p>

> **Réponse rapide :** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) est une application web compagnon gratuite et open source pour **Mac, Windows et Linux** (Chrome ou Edge), qui offre une **parité complète des fonctionnalités** avec **FlyCC** (TigerBuilder), **StarFun** (Huilian) et **BullSuper** (HR), sans installation. Dans **`v1.5.0`**, elle introduit la **véritable connexion Apple iCloud (`MagicPairing CID 0x0030` avec AES-SIV, synchronisation AWS des écouteurs G/D et rotation BLE RPA)** pour les **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) et **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), la **vérification SHA-256 `0x0431` sur les écouteurs**, des **sons AirPods Pro à 48 kHz, rembourrés, à coupure nulle et 15 % plus doux**, des **balises de révision `.v1.5.0` explicites**, ainsi qu’une **solution de secours BLE GATT (Beta)** pour macOS AB1562AE — en plus de l’**égaliseur en direct persistant à 10 bandes**, du **laboratoire Acoustic Sound Check**, des scènes et curseurs d’intensité ANC, de l’assistance auditive 3×3, des commandes AirPods Max, des remappeurs de tiges, des gestes de tête, des anneaux de charge en direct et de la restauration en un clic de la fenêtre contextuelle iOS et du numéro de série.

Pendant des années, régler des répliques d’AirPods impliquait de jongler entre des utilitaires mobiles à code source fermé — FlyCC pour TigerBuilder, StarFun pour Huilian, BullSuper pour HR — et d’avoir besoin d’un appareil Android pour certains réglages de firmware ou correctifs de fenêtre contextuelle. **AirReps Studio** réunit les trois écosystèmes de chipsets dans un studio web pour ordinateur, rapide et transparent, qui communique directement avec vos écouteurs jumelés via Web Serial Bluetooth RFCOMM (avec une **solution de secours BLE GATT (Beta)** pour macOS AB1562AE). Rien n’est envoyé sur un serveur ; chaque trame de protocole, vérification SHA-256 du firmware `0x0431` sur les écouteurs et test audio s’exécute localement dans votre navigateur.

<CommunityCta variant="apps" />

## Nouveautés d’AirReps Studio v1.5.0

- **Véritable connexion Apple iCloud (`MagicPairing CID 0x0030`) :** Les **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) et les **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) prennent désormais en charge le véritable MagicPairing Apple avec **chiffrement AES-SIV**, **synchronisation de la clé AWS entre les écouteurs G/D** et **rotation BLE RPA** — pour passer facilement d’un iPhone, d’un iPad ou d’un Mac à l’autre via iCloud Connect, tout en conservant le multipoint Bluetooth à 3 appareils.
- **Vérification SHA-256 `0x0431` sur les écouteurs :** Vérifie directement sur la puce des écouteurs la partition du firmware écrite, au moyen du SHA-256 RACE `0x0431`, avant de valider le redémarrage.
- **Sons AirPods Pro à 48 kHz, rembourrés, à coupure nulle et 15 % plus doux :** Le firmware `ULTRA v1.5.0` inclus utilise des sons à 48 kHz plus doux de 15 %, rembourrés et à coupure nulle, afin que les tonalités ne soient jamais écrêtées ou tronquées brusquement.
- **Balises de révision `.v1.5.0` explicites :** Les versions ULTRA incluses portent des suffixes de version `.v1.5.0` bien visibles (`V310.1.865.10.ULTRA.v1.5.0` et `V310.1.705.59.ULTRA.v1.5.0`), pour vérifier d’un coup d’œil quelle révision est installée sur vos écouteurs.
- **Solution de secours BLE GATT (Beta) pour macOS AB1562AE :** Se connecte aux modèles Airoha AB1562AE (comme les AirPods Pro 2 V5.2 TB ou les AirPods Max V3 TB) via Web Bluetooth BLE GATT lorsque le port série RFCOMM n’est pas exposé par macOS.

## Chipsets pris en charge et applications compagnons remplacées

AirReps Studio détecte automatiquement le protocole utilisé par vos écouteurs, ce qui en fait une véritable **alternative à FlyCC sur PC et Mac**, une **alternative web à StarFun** et un **remplaçant de HR BullSuper** tout-en-un :

| Famille de chipsets | Application mobile remplacée | Exemples de modèles de répliques | Protocole | Principales fonctionnalités d’AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/fr/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY sur SPP (+ solution de secours BLE GATT Beta sur macOS AB1562AE) | FOTA automatique avec synchronisation des deux écouteurs et vérification SHA-256 `0x0431` sur les écouteurs, firmware **`ULTRA v1.5.0`** (**véritable connexion Apple iCloud `MagicPairing CID 0x0030`** sur Pro 3 V7 TB et Pro 2 V5.3 TB, Live Translation, restauration de la fenêtre contextuelle et sons à 48 kHz rembourrés et 15 % plus doux), restauration en un clic de la fenêtre contextuelle iOS et du numéro de série, PEQ en direct à 10 bandes (4 emplacements flash), ANC et scènes ANC FlyCC (`Traffic / Indoor / Meditation`), sensibilité au vent, calibrage/synchronisation du gyroscope spatial, commandes d’appel (raccrocher), curseurs de sensibilité intra-auriculaire G/D (avec réinitialisation à 40 %), sensibilité et temporisation de la pression, commandes AirPods Max (Digital Crown, cycle du bouton ANC, style casque), Find My Buds, laboratoire NVKEY |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/fr/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | LFSR StarFun `0xC0` + OTA `55 AA` | Établissement de liaison LFSR, ANC / Adaptive / Wind, Conversation Awareness, Personalized Volume, Loud Sound Reduction, Spatial Audio, assistance auditive 3×3 + curseurs séparés G/D, égaliseur intégré et égaliseur en direct à 10 bandes + **enregistrement/lecture flash SLEQ v2** (conservé après les redémarrages), remappeur de tiges contextuel, anneaux de charge en direct et notifications d’état, flash OTA `.up` expérimental *(prudence recommandée)* |
| **HR** (versions Airoha BullSuper) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, anciens modèles HR | BullSuper AT sur SPP `0x1101` | Parité complète AT sur SPP : ANC / Off / Transparency / Adaptive, curseurs d’intensité ANC et Transparency, préréglages d’égaliseur intégrés, remappeur de tiges + masque de cycle ANC à 4 modes, sensibilité à la pression par écouteur, Game Mode, Voice Wake, iOS Popup, In-Ear, Conversation Awareness, Head Gestures (acceptation par hochement/secouement de tête), écriture des numéros de série du boîtier, de l’écouteur gauche et de l’écouteur droit, anneaux de charge en direct, export des métadonnées matérielles/de boîtier et des cartes de contrôle qualité |

Si vos écouteurs ne répondent pas aux protocoles TigerBuilder, Huilian ou HR, ils utilisent probablement une puce Jieli ou Bluetrum d’entrée de gamme, qui ne dispose d’aucun protocole d’application compagnon.

![Interface de bureau d’AirReps Studio pour les écouteurs TigerBuilder, Huilian et HR](/images/airreps-studio/studio-hero.png)

## Fonctionnalités clés d’AirReps Studio

### 1. Flashage de firmware personnalisé, véritable connexion iCloud et restauration de la fenêtre contextuelle iOS

AirReps Studio vous permet de **mettre à jour le firmware de vos répliques d’AirPods directement dans votre navigateur**, sans installer d’APK non fiables ni exécuter de commandes dans un terminal :

- **FOTA TigerBuilder / Airoha vérifiée, avec validation automatique et synchronisation des deux écouteurs :** Chaque version officielle ou communautaire incluse est vérifiée localement par somme de contrôle SHA-256, contrôlée pour correspondre au chipset cible, puis confirmée après le flashage par une **vérification SHA-256 `0x0431` sur les écouteurs** avant validation — afin que les écouteurs gauche et droit restent synchronisés au redémarrage.
- **Firmware `ULTRA v1.5.0` inclus, avec véritable connexion Apple iCloud :**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`) :** Ajoute la **véritable connexion Apple iCloud (`MagicPairing CID 0x0030` avec AES-SIV, synchronisation AWS des écouteurs G/D et rotation BLE RPA)**, **Live Translation** (avec un iPhone compatible avec Apple Intelligence), des **sons AirPods Pro à 48 kHz, rembourrés, à coupure nulle et 15 % plus doux**, l’**absence totale de souffle au repos** et la **restauration de la fenêtre contextuelle native de jumelage iOS** — avec une balise de révision `.v1.5.0` explicite.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`) :** Apporte la même **véritable connexion Apple iCloud (`MagicPairing CID 0x0030`)**, les **sons AirPods Pro à 48 kHz, rembourrés, à coupure nulle et 15 % plus doux** et la balise de révision `.v1.5.0` explicite à la version TigerBuilder phare pour Pro 2.
- **Activation en un clic de la fenêtre contextuelle iOS et gestion des numéros de série :** Besoin de rétablir ou désactiver la carte de connexion animée iOS sur un Pro 3 V7 TB sans posséder de téléphone Android ? Activez ou désactivez la fenêtre contextuelle et restaurez votre numéro de série en un clic, directement dans Studio (voir aussi notre [guide dédié à la fenêtre contextuelle iOS](/fr/articles/airpods-popup-toggle)).
- **Flashage OTA `.up` Huilian expérimental (prudence recommandée) :** Les utilisateurs de Huilian peuvent déposer directement un paquet de firmware StarFun `.up` dans l’onglet Firmware. AirReps Studio valide localement l’en-tête `CONFIG`, la table des partitions `FIRM`/`OTAP`, le CRC-16/CCITT et le SHA-256, puis impose des vérifications préalables strictes (les deux écouteurs sortis du boîtier et connectés, batterie **≥ 40 % et sans charge**, prise en charge OTA `C013` confirmée) ainsi qu’une confirmation explicite de **prudence recommandée** avant le flashage.

![Outil expérimental de flashage OTA .up du firmware Huilian StarFun d’AirReps Studio, avec vérifications de sécurité préalables](/images/airreps-studio/huilian-ota.png)

::: warning Le flashage OTA Huilian comporte plus de risques que la FOTA TigerBuilder
Contrairement aux mises à jour TigerBuilder synchronisées sur les deux écouteurs, le flashage StarFun des écouteurs Huilian s’effectue **séquentiellement, un écouteur à la fois** : une fois le premier écouteur flashé et redémarré, reconnectez-le, puis flashez le second avec exactement la même image `.up` (sauf si votre firmware prend en charge la synchronisation des deux écouteurs). Désactivez toujours le multipoint sur les autres téléphones, gardez les deux écouteurs hors du boîtier et ne flashez jamais un fichier `.up` non vérifié. Lisez [Comment mettre à jour le firmware de fausses AirPods en toute sécurité](/fr/articles/how-to-update-fake-airpods-firmware) avant de flasher un chipset.
:::

### 2. Égaliseur paramétrique en direct à 10 bandes et laboratoire Acoustic Sound Check

Dès la sortie de la boîte, de nombreuses séries de répliques ont des basses trop prononcées ou des médiums aigus légèrement agressifs. AirReps Studio vous offre un véritable **égaliseur paramétrique à 10 bandes en temps réel**, qui écrit directement dans le DSP matériel de vos écouteurs afin que vos réglages les suivent sur iPhone, iPad, Android et Mac :

- **Courbe en temps réel et préréglages sélectionnés :** Commencez par **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** ou **Warm & Smooth**, puis faites glisser n’importe laquelle des 10 bandes en direct pendant la lecture de musique.
- **Égaliseur matériel persistant sur les 3 chipsets :** Enregistrez jusqu’à **4 emplacements flash PEQ personnalisés** sur les écouteurs TigerBuilder, utilisez l’égaliseur intégré et l’égaliseur en direct à 10 bandes avec **l’enregistrement/lecture flash SLEQ v2** (conservé après les redémarrages) sur Huilian, ou sélectionnez des préréglages d’égaliseur intégrés sur HR.
- **Codes de partage Discord sur une seule ligne :** Exportez n’importe quelle courbe d’égalisation sous la forme d’une chaîne `AIRREPS-EQ1:...` à partager sur le Discord AirReps, ou collez le code d’une autre personne pour charger instantanément ses 10 bandes.

Directement sous l’égaliseur se trouve le **laboratoire Acoustic Sound Check & Audition**, sans dépendance — un studio Web Audio permettant de tester votre égaliseur et le contrôle qualité matériel :

- **Vérification stéréo et balance (`L`, `L+R`, `R`, `L → C → R`) :** Des sons de studio fortement panoramisés vérifient l’orientation gauche/droite, la focalisation centrale et l’équilibre du volume des deux haut-parleurs.
- **Générateur de bruit d’isolation ANC et d’étanchéité :** Générez **Cabin Rumble** (bruit brun filtré passe-bas avec un grondement de cabine à 95 Hz pour tester l’ANC), **Cafe & Street** (bruit rose chaleureux modelé autour des voix ambiantes pour tester Transparency) et **White Noise** (pour vérifier l’étanchéité des embouts et détecter le souffle).
- **Balayage des haut-parleurs de 20 Hz à 20 kHz et repères fréquentiels :** Balayez toute la plage audible ou lancez des tonalités rapides (**40 Hz** infra-basses, **100 Hz** impact, **1 kHz** voix, **4 kHz** présence, **10 kHz** air) pour repérer les vibrations parasites ou les déséquilibres des haut-parleurs.
- **Boucle de référence avec égaliseur en direct :** Écoutez les **basses**, les **médiums** et les **aigus** sur une boucle en direct ; l’aperçu de l’égaliseur du navigateur se désactive automatiquement lorsqu’un appareil est connecté afin d’éviter d’appliquer deux fois votre égalisation.

![Préréglages de l’égaliseur paramétrique à 10 bandes d’AirReps Studio et laboratoire Acoustic Sound Check Audition](/images/airreps-studio/sound-check-lab.png)

### 3. Parité complète pour l’ANC, l’audio, l’assistance auditive, les gestes et les AirPods Max

AirReps Studio `v1.5.0` expose toutes les commandes de bas niveau des trois écosystèmes compagnons — y compris les réglages qu’iOS masque ou ne synchronise pas sur les répliques :

- **Contrôle du bruit, scènes et curseurs d’intensité :** Passez entre ANC, Transparency, Adaptive et Off sur les trois chipsets ; sélectionnez les **scènes ANC FlyCC (`Traffic / Indoor / Meditation`)** et réglez la sensibilité au vent sur TigerBuilder ; ajustez **ANC / Adaptive / Wind** sur Huilian ; et réglez les **curseurs d’intensité ANC et Transparency** ainsi que le **masque de cycle ANC à 4 modes** sur HR.
- **Assistance auditive et audio intelligent Huilian :** Déverrouillez l’**assistance auditive 3×3 avec curseurs G/D séparés**, **Conversation Awareness**, **Personalized Volume** et **Loud Sound Reduction** via la liaison LFSR native de StarFun.
- **Audio spatial, capteurs et commandes AirPods Max :** Calibrez/synchronisez le gyroscope audio spatial, réglez les **curseurs de sensibilité intra-auriculaire G/D** (avec réinitialisation à 40 %), déclenchez **Find My Buds** et configurez les **commandes AirPods Max** (sens de rotation de Digital Crown, cycle du bouton ANC et style du casque) sur TigerBuilder.
- **Remappeurs de tiges, commandes d’appel et fonctions supplémentaires HR :** Personnalisez la sensibilité et la temporisation de la pression ainsi que les **commandes d’appel (raccrocher)** sur TigerBuilder ; remappez les tiges à l’aide du **remappeur contextuel** sur Huilian ; et activez ou désactivez la **sensibilité à la pression par écouteur**, **Game Mode**, **Voice Wake**, **iOS Popup**, **In-Ear**, **Conversation Awareness** et **Head Gestures (acceptation par hochement/secouement de tête)** sur HR.

### 4. Réparation de l’identité, anneaux de charge en direct, fiches de contrôle qualité partageables et laboratoire avancé

Chaque paire connectée dispose d’un relevé matériel complet et d’une boîte à outils de maintenance :

- **Vérifier le chipset, le firmware et les métadonnées du boîtier :** Confirmez immédiatement la puce exacte, la version du firmware (y compris les balises de révision ULTRA `.v1.5.0` explicites) et les métadonnées matérielles/de boîtier HR — pratique juste après la livraison pour vérifier que vous avez reçu le modèle commandé.
- **Réparation du nom Bluetooth de chaque écouteur et numéros de série :** Corrigez les noms Bluetooth gauche/droite incohérents dans tous les enregistrements enregistrés sur les deux écouteurs, et consultez ou écrivez les numéros de série du boîtier, de l’écouteur gauche et de l’écouteur droit sur les versions TigerBuilder et HR.
- **Anneaux de charge en direct et notifications d’état :** Suivez en temps réel les anneaux de charge de l’écouteur gauche, de l’écouteur droit et du boîtier, ainsi que les notifications passives d’état, sans interrompre le son.
- **Fiches de contrôle qualité partageables :** Exportez une fiche claire de vérification matérielle récapitulant le chipset, le firmware et l’état, à partager sur Reddit ou Discord pour demander un contrôle qualité.
- **Laboratoire avancé :** Les utilisateurs avancés et les développeurs disposent d’un **inspecteur NVKEY**, d’un **outil d’extraction du firmware** et d’une **console de paquets en direct** pour effectuer des diagnostics approfondis.

## Comment connecter vos écouteurs (étape par étape)

AirReps Studio ne nécessite **aucune installation de logiciel** sur macOS, Windows ou Linux :

1. **Jumelez vos écouteurs à votre ordinateur** dans Réglages système sur macOS, Paramètres Bluetooth sous Windows ou le gestionnaire Bluetooth sous Linux.
2. **Sortez les deux écouteurs de leur boîtier de charge** afin que les écouteurs gauche et droit restent liés et actifs.
3. **Fermez toute application mobile compagnon** (`FlyCC`, `StarFun` ou `BullSuper`) sur votre téléphone — les canaux de contrôle Bluetooth RFCOMM n’autorisent qu’une connexion à la fois.
4. Ouvrez **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** dans **Google Chrome** ou **Microsoft Edge** (navigateurs pour ordinateur compatibles avec Web Serial Bluetooth RFCOMM et Web Bluetooth).
5. Cliquez sur **Connect earbuds**, sélectionnez votre réplique d’AirPods jumelée dans la fenêtre de sélection du port Bluetooth du navigateur, puis patientez quelques secondes le temps que Studio identifie votre chipset et charge vos réglages. *(Sur macOS avec une paire Huilian ou **AB1562AE** pour laquelle RFCOMM n’apparaît pas, utilisez **Connect via macOS Bridge** ou **Connect via BLE (Beta)**.)*

### Utiliser AirReps Studio sur Android ou iPhone (sans ordinateur)

- **Android (Chrome, Edge ou Brave) :** Ouvrez directement **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** sur votre téléphone Android, sortez les deux écouteurs du boîtier (fermez d’abord FlyCC / StarFun), puis touchez **Connect via BLE (Beta)**. Les écouteurs TigerBuilder prennent en charge les commandes en direct, l’ANC, l’égaliseur à 10 bandes, la fenêtre contextuelle, Pro Live Tuning et les mises à jour du firmware par BLE *(environ 15 à 20 min par BLE contre environ 8 min sur ordinateur)* ; Huilian prend en charge les commandes et réglages BLE.
- **iPhone / iPad (avec Bluefy — expérimental) :** Apple bloque Web Bluetooth dans Safari et dans tous les navigateurs iOS standard. Si vous n’avez pas d’ordinateur, installez gratuitement **[Bluefy – Web BLE Browser](https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055)** depuis l’App Store, ouvrez `studio.airpodsreplicas.com` dans Bluefy, puis touchez **Connect via BLE (Beta)**. Gardez l’écran allumé pendant le flashage ; Chrome/Edge sur ordinateur reste l’option la plus rapide et la plus fiable lorsqu’elle est disponible.

::: tip Vous n’avez pas encore vos écouteurs sous la main ? Essayez les outils hors ligne et les simulateurs
L’**égaliseur à 10 bandes**, le **laboratoire Acoustic Sound Check** et le **catalogue de firmware** fonctionnent dans tout navigateur moderne, sans connexion à un appareil. Vous pouvez aussi découvrir immédiatement l’interface complète grâce aux simulateurs matériels intégrés : [démo TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [démo Huilian](https://studio.airpodsreplicas.com/?demo=huilian) ou [démo HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Guides associés

- Retrouvez tous les outils compagnons mobiles et pour ordinateur dans [Applications utiles](/fr/useful-apps).
- Besoin de l’application mobile pour les modèles Airoha ? Consultez notre [guide de l’application FlyCC](/fr/articles/flycc-app-guide).
- Vous utilisez une paire Huilian sur Android ou iPhone ? Consultez notre [guide de l’application StarFun](/fr/articles/starfun-app-guide).
- Consultez les règles essentielles pour éviter de rendre votre appareil inutilisable dans [Comment mettre à jour le firmware de fausses AirPods en toute sécurité](/fr/articles/how-to-update-fake-airpods-firmware).
- Vous voulez seulement activer ou désactiver la carte de connexion iOS ou modifier le numéro de série ? Consultez [Activer ou désactiver la fenêtre contextuelle AirPods d’iOS](/fr/articles/airpods-popup-toggle).

## FAQ

::: details AirReps Studio est-il gratuit et open source ?
Oui. AirReps Studio est un logiciel open source sous licence MIT, entièrement gratuit et maintenu par la communauté AirReps sur [GitHub](https://github.com/airpodsreplicas/airreps-studio). Tout s’exécute localement dans votre navigateur — aucun compte, aucun suivi et aucun fichier de firmware n’est envoyé sur un serveur.
:::

::: details AirReps Studio fonctionne-t-il sur Mac, Windows, Linux, Android et iPhone ?
Oui. Sur **macOS, Windows et Linux**, AirReps Studio fonctionne dans les versions pour ordinateur de **Google Chrome**, **Microsoft Edge** ou **Brave** (Web Serial Bluetooth RFCOMM + solution macOS Bridge facultative pour Huilian / AB1562AE). Sur **Android**, l’application fonctionne directement dans **Chrome, Edge ou Brave** via **Web Bluetooth (BLE)** pour TigerBuilder et Huilian (y compris le flashage du firmware par BLE sur TigerBuilder). Sur **iPhone / iPad**, Apple bloque Web Bluetooth dans Safari, mais vous pouvez essayer d’ouvrir `studio.airpodsreplicas.com` dans l’application gratuite **[Bluefy – Web BLE Browser](https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055)** depuis l’App Store si vous n’avez pas d’ordinateur. Les outils hors ligne (conception d’égaliseur, laboratoire Sound Check et catalogue de firmware) fonctionnent dans tout navigateur moderne.
:::

::: details AirReps Studio remplace-t-il FlyCC, StarFun et BullSuper ?
Sur ordinateur, oui — AirReps Studio `v1.5.0` offre une parité complète avec **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) et **BullSuper** (HR) dans une interface de navigateur unifiée, sans installation d’APK. Tous les réglages enregistrés — y compris les courbes d’égalisation (4 emplacements flash TB et enregistrement flash SLEQ v2 Huilian), les remappages de tiges, les scènes/curseurs ANC, le firmware et l’état de la fenêtre contextuelle — sont stockés directement dans la mémoire interne des écouteurs et restent disponibles sur iPhone, iPad, Android et Mac.
:::

::: details AirReps Studio v1.5.0 ajoute-t-il la véritable connexion Apple iCloud aux modèles TigerBuilder ?
Oui. Le flashage du firmware inclus **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) ou **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) dans AirReps Studio `v1.5.0` active la **véritable connexion Apple iCloud (`MagicPairing CID 0x0030`)** avec chiffrement AES-SIV, synchronisation AWS des écouteurs G/D et rotation BLE RPA — ainsi que la vérification SHA-256 `0x0431` sur les écouteurs et des sons AirPods Pro à 48 kHz, rembourrés, à coupure nulle et 15 % plus doux. Sur les Pro 3 V7 TB, `ULTRA v1.5.0` inclut aussi Live Translation (avec un iPhone compatible avec Apple Intelligence) et la fenêtre contextuelle de jumelage iOS restaurée.
:::

::: details AirReps Studio peut-il restaurer la fenêtre contextuelle iOS sur les AirPods Pro 3 V7 TB ?
Oui. Avec les **AirPods Pro 3 V7 TB** (TigerBuilder), AirReps Studio vous permet de réactiver la fenêtre contextuelle de jumelage iOS et de restaurer votre numéro de série en un clic, ou de flasher le firmware communautaire **`V310.1.865.10.ULTRA.v1.5.0`**, qui comprend la **véritable connexion Apple iCloud**, **Live Translation** (sur un iPhone compatible avec Apple Intelligence), des sons AirPods Pro à 48 kHz, rembourrés et 15 % plus doux, l’absence totale de souffle au repos et la fenêtre contextuelle iOS restaurée — le tout directement depuis Chrome ou Edge, sans téléphone Android.
:::

::: details Le flashage du firmware Huilian dans AirReps Studio est-il sûr ?
Le flashage OTA `.up` Huilian est signalé comme **expérimental (prudence recommandée)**, car le protocole Huilian de StarFun flashe les écouteurs un à un, séquentiellement, et comporte un risque plus élevé de rendre les écouteurs inutilisables que la FOTA TigerBuilder sur les deux écouteurs. AirReps Studio réduit les risques en vérifiant localement `CONFIG`, les tables de partitions, le CRC-16 et le SHA-256, et en vérifiant que les deux écouteurs sont hors du boîtier et disposent d’au moins 40 % de batterie avant d’activer le bouton de flashage — mais vous ne devriez flasher que des versions `.up` vérifiées pour votre modèle exact et garder le multipoint déconnecté.
:::

::: details Pourquoi AirReps Studio ne détecte-t-il pas mes répliques d’AirPods ?
Vérifiez d’abord que vous utilisez **Chrome ou Edge sur ordinateur**, que vos écouteurs sont **déjà jumelés** dans les paramètres Bluetooth de votre ordinateur et que **les deux écouteurs sont sortis du boîtier**, et que **FlyCC, StarFun ou BullSuper sont fermés** sur votre téléphone (une seule application peut utiliser le canal de contrôle Bluetooth à la fois). Sur macOS avec une paire **AB1562AE**, essayez la solution de secours **BLE GATT (Beta)**. Si Studio ne parvient toujours pas à communiquer avec les écouteurs, votre paire utilise probablement une puce Jieli ou Bluetrum d’entrée de gamme plutôt qu’un chipset TigerBuilder, Huilian ou HR.
:::
