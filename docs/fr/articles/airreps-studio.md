---
title: 'AirReps Studio : application gratuite pour navigateur pour répliques d’AirPods'
description: 'Utilisez AirReps Studio v1.5.0 dans Chrome ou Edge (Bluefy sur iPhone) comme alternative gratuite à FlyCC, StarFun et BullSuper sur PC, Mac, Android et iPhone — flashez ULTRA v1.5.0 (depuis un ordinateur ou Android) pour profiter de la véritable connexion Apple iCloud sur Pro 3 V7 TB et Pro 2 V5.3 TB, d’un égaliseur 10 bandes et de l’ANC.'
category: Utiliser vos répliques
order: 1
---
# AirReps Studio : l’application compagnon gratuite dans le navigateur pour les répliques d’AirPods

![AirReps Studio — Vos AirReps, sans limites](/images/airreps-studio/banner.png)

::: tip Découvrez AirReps Studio v1.5.0 — véritable connexion Apple iCloud pour TigerBuilder, gratuite et sans installation
Plus besoin d’installer des APK ou de jongler entre plusieurs applications mobiles. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) se connecte directement aux répliques d’AirPods **TigerBuilder (Airoha)**, **Huilian** et **HR** dans **Chrome ou Edge** sur Windows et Mac. Sur téléphone, il fonctionne dans **Chrome** sur Android et dans le navigateur gratuit **Bluefy** sur iPhone et iPad pour TigerBuilder (Huilian sur téléphone n’a pas été testé ; les écouteurs HR nécessitent un ordinateur) — et apporte la **véritable connexion Apple iCloud (`MagicPairing CID 0x0030`)** aux **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) et **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), entièrement en local dans votre navigateur, avec du code open source sur **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Ouvrir AirReps Studio →</a></p>

> **Réponse rapide :** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) est une application Web compagnon gratuite et open source pour **Windows, Mac, Linux, Android et iPhone/iPad** (Chrome ou Edge ; Bluefy sur iPhone), qui offre sur ordinateur **toutes les fonctionnalités** de **FlyCC** (TigerBuilder), **StarFun** (Huilian) et **BullSuper** (HR) — sans installation. Dans **`v1.5.0`**, elle introduit la **véritable connexion Apple iCloud (`MagicPairing CID 0x0030` avec AES-SIV, synchronisation AWS des écouteurs gauche/droit et rotation BLE RPA)** pour les **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) et **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), la **vérification SHA-256 `0x0431` directement sur les écouteurs**, des **sons AirPods Pro 48 kHz avec atténuation progressive, padding et seuil de coupure à zéro, 15 % plus doux**, des **étiquettes de révision explicites `.v1.5.0`**, ainsi qu’une **solution de repli BLE GATT (bêta)** pour macOS AB1562AE — en plus de l’égaliseur dynamique persistant à **10 bandes**, du **laboratoire Acoustic Sound Check**, des scènes ANC et réglages de puissance, de l’assistance auditive 3×3, des commandes AirPods Max, des remappeurs de tiges, des gestes de tête, des anneaux de charge en direct et de la restauration en un clic de la fenêtre contextuelle iOS et du numéro de série.

Pendant des années, régler des répliques d’AirPods signifiait jongler entre des utilitaires mobiles à code source fermé — FlyCC pour TigerBuilder, StarFun pour Huilian, BullSuper pour HR — et avoir besoin d’un appareil Android pour certains réglages de micrologiciel ou corrections de fenêtres contextuelles. **AirReps Studio** réunit les trois écosystèmes de chipsets dans un studio Web rapide et transparent qui communique directement avec vos écouteurs jumelés via Web Serial Bluetooth RFCOMM (avec une **solution de repli BLE GATT (bêta)** pour macOS AB1562AE). Rien n’est envoyé à un serveur ; chaque trame de protocole, vérification SHA-256 du micrologiciel `0x0431` sur les écouteurs et test audio s’exécute localement dans votre navigateur.

<CommunityCta variant="apps" />

## Fonctionne sur toutes les plateformes {#works-on-every-platform}

AirReps Studio s’exécute dans le navigateur, sans rien à installer. Choisissez la ligne correspondant à votre appareil :

| Plateforme | Navigateur | Fonctionnalités disponibles | Remarques |
| :--- | :--- | :--- | :--- |
| **Windows** | Chrome ou Edge | Tout : réglages, égaliseur et flashage du micrologiciel | Le choix le plus fiable pour le flashage. Linux fonctionne de la même façon. |
| **Mac** | Chrome ou Edge | Tout : réglages, égaliseur et flashage du micrologiciel | Connexion via le navigateur avec Web Serial ou Bluetooth. Voir [se connecter sur ordinateur](#on-a-computer-windows-mac-linux). |
| **Android** | Chrome | Réglages, égaliseur et flashage du micrologiciel (TigerBuilder) | Connexion via Bluetooth LE. Le flashage prend plus de temps que sur ordinateur. Huilian via BLE n’a pas été testé. Pour les écouteurs HR (BullSuper), utilisez un ordinateur. |
| **iPhone / iPad** | [Bluefy](https://apps.apple.com/app/id1492822055) (gratuit) | Connexion, égaliseur, ANC et commandes | Testé sur AirPods Pro 3 V7 TB. Safari, Chrome et Firefox sur iOS ne peuvent pas se connecter. Voir [les étapes pour iPhone](#on-iphone-or-ipad). |

::: tip Vous souhaitez flasher un micrologiciel ? Utilisez un ordinateur
Le flashage du micrologiciel est plus fiable dans Chrome ou Edge sur Windows ou Mac. Sur iPhone, utilisez Studio pour les réglages, l’égaliseur et l’ANC, et effectuez le flashage depuis un ordinateur.
:::

::: info Application iPhone native
La communauté discute d’un portage natif pour iOS, et ce projet est le bienvenu. Mais vous n’avez pas besoin de l’attendre : Studio fonctionne déjà sur iPhone grâce à Bluefy.
:::

## Nouveautés d’AirReps Studio v1.5.0

- **Véritable connexion Apple iCloud (`MagicPairing CID 0x0030`) :** Les **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) et les **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) prennent désormais en charge le véritable MagicPairing Apple avec **chiffrement AES-SIV**, **synchronisation de la clé AWS entre les écouteurs gauche/droit** et **rotation BLE RPA** — permettant de passer facilement d’un iPhone, iPad ou Mac à l’autre via iCloud, tout en conservant le multipoint Bluetooth à 3 appareils.
- **Vérification SHA-256 `0x0431` sur les écouteurs :** Vérifie directement sur la puce des écouteurs la partition de micrologiciel écrite, par SHA-256 via RACE `0x0431`, avant de valider le redémarrage.
- **Sons AirPods Pro 48 kHz avec atténuation progressive, padding et seuil de coupure à zéro, 15 % plus doux :** Le micrologiciel `ULTRA v1.5.0` intégré utilise des sons 48 kHz avec padding, seuil de coupure à zéro et volume réduit de 15 %, pour éviter toute saturation ou coupure abrupte des tonalités.
- **Étiquettes de révision `.v1.5.0` explicites :** Les versions ULTRA intégrées comportent des suffixes de version `.v1.5.0` clairs (`V310.1.865.10.ULTRA.v1.5.0` et `V310.1.705.59.ULTRA.v1.5.0`), pour que vous puissiez vérifier en un coup d’œil la révision installée sur vos écouteurs.
- **Solution de repli BLE GATT (bêta) pour macOS AB1562AE :** Se connecte aux modèles Airoha AB1562AE (tels que les AirPods Pro 2 V5.2 TB ou les AirPods Max V3 TB) via Web Bluetooth BLE GATT lorsque macOS n’expose pas le port série RFCOMM.

## Chipsets pris en charge et applications compagnons remplacées

AirReps Studio détecte automatiquement le protocole utilisé par vos écouteurs, ce qui en fait une véritable **alternative à FlyCC sur PC et Mac**, une **alternative Web à StarFun** et un **remplaçant de HR BullSuper** tout-en-un :

| Famille de chipsets | Application mobile remplacée | Exemples de modèles de réplique | Protocole | Principales fonctionnalités d’AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/fr/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY sur SPP (+ solution de repli BLE GATT bêta sur macOS AB1562AE) | FOTA automatique des deux écouteurs avec validation et vérification SHA-256 `0x0431` sur les écouteurs, micrologiciel **`ULTRA v1.5.0`** (**véritable connexion Apple iCloud `MagicPairing CID 0x0030`** sur Pro 3 V7 TB et Pro 2 V5.3 TB, Live Translation, restauration de la fenêtre contextuelle et sons 48 kHz avec atténuation progressive 15 % plus doux), restauration en un clic de la fenêtre contextuelle iOS et du numéro de série, PEQ dynamique à 10 bandes (4 emplacements de mémoire flash), ANC et scènes ANC FlyCC (`Traffic / Indoor / Meditation`), sensibilité au vent, étalonnage/synchronisation du gyroscope spatial, commandes d’appel (fin d’appel), réglages de sensibilité intra-auriculaire gauche/droit (avec réinitialisation à 40 %), sensibilité et durée d’appui, commandes AirPods Max (Digital Crown, cycle du bouton ANC, style de casque), Find My Buds, laboratoire NVKEY |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/fr/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | LFSR StarFun `0xC0` + OTA `55 AA` | Négociation LFSR, ANC / Adaptatif / Vent, Conversation Awareness, volume personnalisé, réduction des sons forts, audio spatial, assistance auditive 3×3 + réglages séparés gauche/droit, égaliseur intégré et égaliseur dynamique à 10 bandes + **enregistrement/lecture flash SLEQ v2** (persiste après les redémarrages), remappeur de tiges contextuel, anneaux de charge en direct et mises à jour d’état, flashage OTA expérimental `.up` *(prudence recommandée)* |
| **HR** (versions Airoha BullSuper) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, anciens modèles HR | BullSuper AT sur SPP `0x1101` | Prise en charge complète d’AT sur SPP : ANC / désactivé / Transparence / Adaptatif, réglages de puissance ANC et Transparence, préréglages d’égaliseur intégrés, remappeur de tiges + masque de cycle ANC à 4 modes, sensibilité d’appui par écouteur, mode Jeu, activation vocale, fenêtre contextuelle iOS, détection intra-auriculaire, Conversation Awareness, gestes de tête (accepter en hochant/secouant la tête), écriture des numéros de série du boîtier, de l’écouteur gauche et de l’écouteur droit, anneaux de charge en direct, exportation des métadonnées du matériel/boîtier et d’une fiche de contrôle qualité |

Si vos écouteurs ne répondent pas aux protocoles TigerBuilder, Huilian ou HR, ils utilisent probablement une puce Jieli ou Bluetrum d’entrée de gamme, sans protocole d’application compagnon.

![Interface de bureau d’AirReps Studio pour les écouteurs TigerBuilder, Huilian et HR](/images/airreps-studio/studio-hero.png)

## Principales fonctionnalités d’AirReps Studio

### 1. Flashage de micrologiciel personnalisé, véritable connexion iCloud et restauration de la fenêtre contextuelle iOS

AirReps Studio vous permet de **mettre à jour directement dans votre navigateur le micrologiciel de vos répliques d’AirPods**, sans installer d’APK non fiable ni exécuter de commandes dans le terminal :

- **FOTA TigerBuilder / Airoha vérifiée des deux écouteurs avec validation automatique :** Chaque version officielle ou communautaire intégrée est vérifiée localement par somme de contrôle SHA-256, comparée au chipset cible, puis confirmée après le flashage par une **vérification SHA-256 `0x0431` sur les écouteurs** avant validation — pour que les écouteurs gauche et droit redémarrent de façon synchronisée.
- **Micrologiciel `ULTRA v1.5.0` intégré avec véritable connexion Apple iCloud :**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`) :** Ajoute la **véritable connexion Apple iCloud (`MagicPairing CID 0x0030` avec AES-SIV, synchronisation AWS des écouteurs gauche/droit et rotation BLE RPA)**, **Live Translation** (avec un iPhone compatible Apple Intelligence), des **sons AirPods Pro 48 kHz avec atténuation progressive, padding et seuil de coupure à zéro, 15 % plus doux**, **aucun souffle au repos**, ainsi que la **restauration de la fenêtre contextuelle native de jumelage iOS** — avec une étiquette de révision `.v1.5.0` explicite.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`) :** Ajoute la même **véritable connexion Apple iCloud (`MagicPairing CID 0x0030`)**, des **sons AirPods Pro 48 kHz avec atténuation progressive, padding et seuil de coupure à zéro, 15 % plus doux**, ainsi qu’une étiquette de révision `.v1.5.0` explicite à la version TigerBuilder phare des Pro 2.
- **Activation de la fenêtre contextuelle iOS et gestion du numéro de série en un clic :** Besoin de rétablir ou désactiver la carte de connexion animée iOS sur des Pro 3 V7 TB sans posséder de téléphone Android ? Activez le drapeau de la fenêtre contextuelle et restaurez votre numéro de série en un clic directement dans Studio (voir aussi notre [guide dédié à la fenêtre contextuelle iOS](/fr/articles/airpods-popup-toggle)).
- **Flashage OTA expérimental Huilian `.up` (prudence recommandée) :** Les propriétaires de Huilian peuvent déposer un paquet de micrologiciel StarFun `.up` directement dans l’onglet Firmware. AirReps Studio vérifie localement l’en-tête `CONFIG`, la table des partitions `FIRM`/`OTAP`, le CRC-16/CCITT et le SHA-256, puis applique des vérifications préalables strictes (les deux écouteurs hors du boîtier et connectés, batterie à **40 % minimum et sans charge**, prise en charge OTA `C013` confirmée), ainsi qu’une confirmation explicite de **prudence recommandée** avant le flashage.

![Outil expérimental de flashage OTA .up StarFun Huilian d’AirReps Studio avec vérifications préalables de sécurité](/images/airreps-studio/huilian-ota.png)

::: warning Le flashage OTA Huilian comporte plus de risques que le FOTA TigerBuilder
Contrairement aux mises à jour synchronisées des deux écouteurs TigerBuilder, StarFun flashe les écouteurs Huilian **l’un après l’autre** : une fois le premier terminé et redémarré, vous vous reconnectez et flashez le second avec exactement la même image `.up` (sauf si votre micrologiciel prend en charge la synchronisation des deux écouteurs). Désactivez toujours le multipoint sur les autres téléphones, gardez les deux écouteurs hors du boîtier et ne flashez jamais de fichier `.up` non vérifié. Lisez [Comment mettre à jour le micrologiciel de fausses AirPods en toute sécurité](/fr/articles/how-to-update-fake-airpods-firmware) avant de flasher n’importe quel chipset.
:::

### 2. Égaliseur paramétrique dynamique à 10 bandes et laboratoire Acoustic Sound Check

À leur sortie de boîte, de nombreuses séries de répliques ont des basses trop présentes ou des médiums aigus légèrement agressifs. AirReps Studio vous offre un **égaliseur paramétrique à 10 bandes** en temps réel, qui écrit directement dans le DSP matériel de vos écouteurs : vos réglages vous suivent sur iPhone, iPad, Android et Mac :

- **Courbe en temps réel et préréglages sélectionnés :** Commencez avec **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** ou **Warm & Smooth**, puis faites glisser les bandes parmi les 10 en direct pendant la lecture de musique.
- **Égaliseur matériel persistant sur les 3 chipsets :** Enregistrez jusqu’à **4 emplacements de mémoire flash PEQ personnalisés** sur les écouteurs TigerBuilder, utilisez l’égaliseur intégré et l’égaliseur dynamique à 10 bandes avec **enregistrement/lecture flash SLEQ v2** (persistant après redémarrage) sur Huilian, ou sélectionnez des préréglages d’égaliseur intégrés sur HR.
- **Codes de partage Discord sur une seule ligne :** Exportez n’importe quelle courbe d’égalisation sous la forme d’une chaîne unique `AIRREPS-EQ1:...` à partager sur le Discord AirReps, ou collez le code de quelqu’un d’autre pour charger instantanément ses 10 bandes exactes.

Directement sous l’égaliseur se trouve le **laboratoire Acoustic Sound Check & Audition**, sans dépendance — un studio Web Audio pour tester à la fois votre égaliseur et le contrôle qualité de votre matériel :

- **Vérification stéréo et de balance (`L`, `L+R`, `R`, `L → C → R`) :** Des sons de studio répartis entre les canaux vérifient l’orientation gauche/droite, la focalisation centrale et l’égalité du volume des deux haut-parleurs.
- **Générateur de bruit pour tester l’ANC et l’isolation des embouts :** Générez **Cabin Rumble** (bruit brun passe-bas avec un bourdonnement de cabine à 95 Hz pour tester l’ANC), **Cafe & Street** (bruit rose chaleureux façonné autour des conversations ambiantes pour tester le mode Transparence) et **White Noise** (pour vérifier l’étanchéité des embouts et le souffle).
- **Balayage des haut-parleurs de 20 Hz à 20 kHz et repères de fréquence :** Balayez toute la plage audible ou lancez des tonalités rapides (**40 Hz** sous-graves, **100 Hz** impact, **1 kHz** voix, **4 kHz** présence, **10 kHz** air) pour détecter les vibrations ou les déséquilibres des haut-parleurs.
- **Boucle de référence de l’égaliseur en direct :** Écoutez les **basses**, les **médiums** et les **aigus** sur une boucle en direct ; l’aperçu de l’égaliseur du navigateur se désactive automatiquement lorsque le matériel est connecté, afin d’éviter d’appliquer deux fois votre égalisation.

![Préréglages de l’égaliseur paramétrique 10 bandes d’AirReps Studio et laboratoire Acoustic Sound Check Audition](/images/airreps-studio/sound-check-lab.png)

### 3. Prise en charge complète de l’ANC, du son, de l’assistance auditive, des gestes et des AirPods Max

AirReps Studio `v1.5.0` donne accès à toutes les commandes de bas niveau des trois écosystèmes compagnons — y compris aux réglages qu’iOS masque ou ne synchronise pas avec les répliques :

- **Contrôle du bruit, scènes et réglages de puissance :** Passez entre ANC, Transparence, Adaptatif et Désactivé sur les trois chipsets ; choisissez les **scènes ANC FlyCC (`Traffic / Indoor / Meditation`)** et réglez la sensibilité au vent sur TigerBuilder ; ajustez **ANC / Adaptatif / Vent** sur Huilian ; et réglez les **curseurs de puissance ANC et Transparence** ainsi qu’un **masque de cycle ANC à 4 modes** sur HR.
- **Assistance auditive Huilian et audio intelligent :** Accédez à l’**assistance auditive 3×3 + aux réglages séparés gauche/droit**, à **Conversation Awareness**, au **volume personnalisé** et à la **réduction des sons forts** via la négociation LFSR native de StarFun.
- **Audio spatial, capteurs et commandes AirPods Max :** Étalonnez/synchronisez le gyroscope audio spatial, réglez les **curseurs de sensibilité intra-auriculaire gauche/droit** (avec réinitialisation à 40 %), déclenchez **Find My Buds** et configurez les **commandes AirPods Max** (sens de rotation de la Digital Crown, cycle du bouton ANC et style du casque) sur TigerBuilder.
- **Remappeurs de tiges, commandes d’appel et autres fonctions HR :** Personnalisez la sensibilité et la durée d’appui ainsi que les **commandes d’appel (fin d’appel)** sur TigerBuilder ; remappez les tiges avec le **remappeur contextuel** sur Huilian ; et activez ou désactivez la **sensibilité d’appui par écouteur**, le **mode Jeu**, l’**activation vocale**, la **fenêtre contextuelle iOS**, la **détection intra-auriculaire**, **Conversation Awareness** et les **gestes de tête (accepter en hochant/secouant la tête)** sur HR.

### 4. Réparation de l’identité, anneaux de charge en direct, fiches de contrôle qualité partageables et laboratoire avancé

Chaque paire connectée dispose d’une vue complète de son matériel et d’une trousse d’entretien :

- **Vérification du chipset, du micrologiciel et des métadonnées du boîtier :** Vérifiez immédiatement le modèle exact de puce, la version du micrologiciel (y compris les étiquettes de révision ULTRA `.v1.5.0`) et les métadonnées du matériel/boîtier HR — pratique dès la livraison pour confirmer que vous avez reçu le modèle commandé.
- **Réparation du nom Bluetooth de chaque écouteur et des numéros de série :** Corrigez les noms Bluetooth gauche/droite incohérents dans tous les enregistrements des deux écouteurs, et consultez ou écrivez les numéros de série du boîtier, de l’écouteur gauche et de l’écouteur droit sur les versions TigerBuilder et HR.
- **Anneaux de charge en direct et mises à jour d’état :** Suivez en temps réel la charge de l’écouteur gauche, de l’écouteur droit et du boîtier, ainsi que les mises à jour d’état passives, sans interrompre l’audio.
- **Fiches de contrôle qualité partageables :** Exportez une fiche de vérification matérielle claire résumant le chipset, le micrologiciel et l’état, à partager sur Reddit ou Discord pour demander un contrôle qualité.
- **Laboratoire avancé :** Les utilisateurs avancés et les développeurs disposent d’un **inspecteur NVKEY**, d’un **outil d’extraction du micrologiciel** et d’une **console de paquets en direct** pour réaliser des diagnostics approfondis.

## Comment connecter vos écouteurs (étape par étape)

AirReps Studio ne nécessite **aucune installation de logiciel**. Suivez les étapes correspondant à votre appareil.

### Sur un ordinateur (Windows, Mac, Linux) {#on-a-computer-windows-mac-linux}

1. **Jumelez vos écouteurs avec votre ordinateur** dans Réglages Système de macOS, Paramètres Bluetooth de Windows ou le gestionnaire Bluetooth de Linux.
2. **Sortez les deux écouteurs du boîtier de charge** pour qu’ils restent liés l’un à l’autre et actifs.
3. **Fermez toute application compagnon mobile** (`FlyCC`, `StarFun` ou `BullSuper`) sur votre téléphone — les canaux de contrôle Bluetooth RFCOMM n’autorisent qu’une seule connexion d’application à la fois.
4. Ouvrez **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** dans **Google Chrome** ou **Microsoft Edge** (navigateurs de bureau compatibles avec Web Serial Bluetooth RFCOMM et Web Bluetooth).
5. Cliquez sur **Connecter les écouteurs**, sélectionnez votre réplique d’AirPods jumelée dans la fenêtre Bluetooth du navigateur, puis patientez quelques secondes pendant que Studio identifie votre chipset et charge vos réglages actifs. *(Sur macOS avec une paire Huilian ou **AB1562AE** pour laquelle RFCOMM n’apparaît pas, utilisez **Se connecter via macOS Bridge** ou **Se connecter via BLE (bêta)**.)*

### Sur Android

1. Ouvrez **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** dans **Chrome** sur votre téléphone.
2. Sortez les deux écouteurs du boîtier et fermez FlyCC ou StarFun.
3. Appuyez sur **Se connecter via BLE (bêta)** et sélectionnez vos écouteurs dans la liste.

Les écouteurs TigerBuilder offrent des commandes en direct, l’ANC, l’égaliseur, le bouton de la fenêtre contextuelle iOS et les mises à jour du micrologiciel via Bluetooth LE. Une mise à jour du micrologiciel via BLE prend environ 15 à 20 minutes, contre environ 8 minutes sur ordinateur. Huilian via BLE n’a pas été testé. Pour les écouteurs HR (BullSuper), utilisez un ordinateur.

### Sur iPhone ou iPad {#on-iphone-or-ipad}

Studio fonctionne sur iPhone et iPad dans le navigateur gratuit **[Bluefy](https://apps.apple.com/app/id1492822055)** via Bluetooth LE. Safari, Chrome et Firefox sur iOS ne prennent pas en charge Web Bluetooth et ne peuvent donc pas se connecter.

1. Installez **[Bluefy](https://apps.apple.com/app/id1492822055)** depuis l’App Store.
2. Ouvrez **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** dans Bluefy.
3. Sortez les écouteurs du boîtier.
4. Dans **Réglages → Bluetooth** d’iOS, appuyez sur **ⓘ** à côté des écouteurs, puis choisissez **Déconnecter**.
5. Gardez les vrais AirPods dans leur boîtier.
6. Dans Studio, appuyez sur **Se connecter via BLE (bêta)** et sélectionnez vos écouteurs dans la liste. Ignorez les haut-parleurs (un haut-parleur Sonos apparaît sous le nom « S24 … LE ») et les autres appareils.
7. Si aucun appareil n’apparaît, remettez les écouteurs dans le boîtier pendant 5 secondes, ressortez-les et réessayez.

Testé sur AirPods Pro 3 V7 TB (TigerBuilder) : la connexion, l’égaliseur, l’ANC et les commandes fonctionnent. Huilian via Bluetooth sur iPhone n’a pas été testé. Pour les écouteurs HR (BullSuper) et le flashage du micrologiciel, utilisez un ordinateur avec Chrome ou Edge.

::: tip Vous n’avez pas encore d’écouteurs sous la main ? Essayez les outils et simulateurs hors ligne
L’**égaliseur 10 bandes**, le **laboratoire Acoustic Sound Check** et le **catalogue de micrologiciels** fonctionnent dans tout navigateur moderne sans connexion au matériel. Vous pouvez aussi explorer dès maintenant toute l’interface grâce aux simulateurs matériels intégrés : [démo TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [démo Huilian](https://studio.airpodsreplicas.com/?demo=huilian) ou [démo HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Guides associés

- Découvrez tous les outils compagnons mobiles et de bureau dans [Applications utiles](/fr/useful-apps).
- Vous cherchez l’application mobile pour les modèles Airoha ? Consultez notre [guide de l’application FlyCC](/fr/articles/flycc-app-guide).
- Vous utilisez une paire Huilian sur Android ou iPhone ? Consultez notre [guide de l’application StarFun](/fr/articles/starfun-app-guide).
- Consultez les règles essentielles pour éviter de rendre vos écouteurs inutilisables dans [Comment mettre à jour le micrologiciel de fausses AirPods en toute sécurité](/fr/articles/how-to-update-fake-airpods-firmware).
- Vous souhaitez seulement activer ou désactiver la carte de connexion iOS, ou modifier le numéro de série ? Consultez [Activer ou désactiver la fenêtre contextuelle des AirPods sur iOS](/fr/articles/airpods-popup-toggle).

## FAQ

::: details AirReps Studio est-il gratuit et open source ?
Oui. AirReps Studio est un logiciel open source sous licence MIT, entièrement gratuit, maintenu par la communauté AirReps sur [GitHub](https://github.com/airpodsreplicas/airreps-studio). Tout s’exécute localement dans votre navigateur : aucun compte, aucun suivi, et aucun fichier de micrologiciel n’est envoyé à un serveur.
:::

::: details AirReps Studio fonctionne-t-il sur Mac, Windows, Linux, Android et iPhone ?
Oui. Sur **Windows, Mac et Linux**, utilisez **Chrome** ou **Edge** : tout fonctionne, y compris le flashage du micrologiciel. Sur **Android**, utilisez **Chrome** : la connexion Bluetooth LE permet d’accéder aux réglages, à l’égaliseur et au flashage. Sur **iPhone et iPad**, utilisez le navigateur gratuit **[Bluefy](https://apps.apple.com/app/id1492822055)** : la connexion, l’égaliseur, l’ANC et les commandes fonctionnent (testé sur AirPods Pro 3 V7 TB). Safari, Chrome et Firefox sur iOS ne peuvent pas se connecter. Les écouteurs HR (BullSuper) nécessitent un ordinateur sur toutes les plateformes, et sur iPhone, le micrologiciel doit également être flashé depuis un ordinateur. Le concepteur d’égaliseur, le laboratoire Sound Check et le catalogue de micrologiciels fonctionnent dans tout navigateur moderne. Voir [Fonctionne sur toutes les plateformes](#works-on-every-platform).
:::

::: details AirReps Studio remplace-t-il FlyCC, StarFun et BullSuper ?
Sur ordinateur, oui — AirReps Studio `v1.5.0` offre toutes les fonctionnalités de **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) et **BullSuper** (HR) dans une interface de navigateur unifiée, sans installation d’APK. Tous les réglages enregistrés — y compris les courbes d’égalisation (4 emplacements mémoire flash TB et enregistrement flash Huilian SLEQ v2), les remappages de tiges, les scènes et réglages de puissance ANC, le micrologiciel et l’état de la fenêtre contextuelle — sont stockés directement dans la mémoire interne des écouteurs et sont conservés sur iPhone, iPad, Android et Mac.
:::

::: details AirReps Studio v1.5.0 ajoute-t-il la véritable connexion Apple iCloud aux modèles TigerBuilder ?
Oui. Le flashage du micrologiciel intégré **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) ou **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) dans AirReps Studio `v1.5.0` active la **véritable connexion Apple iCloud (`MagicPairing CID 0x0030`)**, avec chiffrement AES-SIV, synchronisation AWS des écouteurs gauche/droit et rotation BLE RPA — ainsi que la vérification SHA-256 `0x0431` sur les écouteurs et des sons AirPods Pro 48 kHz avec atténuation progressive, padding et seuil de coupure à zéro, 15 % plus doux. Sur les Pro 3 V7 TB, `ULTRA v1.5.0` inclut également Live Translation (avec un iPhone compatible Apple Intelligence) et restaure la fenêtre contextuelle de jumelage iOS.
:::

::: details AirReps Studio peut-il restaurer la fenêtre contextuelle iOS sur les AirPods Pro 3 V7 TB ?
Oui. Sur les **AirPods Pro 3 V7 TB** (TigerBuilder), AirReps Studio vous permet de réactiver la fenêtre contextuelle de jumelage iOS et de restaurer votre numéro de série en un clic, ou de flasher le micrologiciel communautaire **`V310.1.865.10.ULTRA.v1.5.0`**, avec la **véritable connexion Apple iCloud**, **Live Translation** (sur un iPhone compatible Apple Intelligence), des sons AirPods Pro 48 kHz avec atténuation progressive, 15 % plus doux, aucun souffle au repos et la fenêtre contextuelle iOS restaurée — directement depuis Chrome ou Edge, sans téléphone Android.
:::

::: details Le flashage du micrologiciel Huilian dans AirReps Studio est-il sûr ?
Le flashage OTA Huilian `.up` est indiqué comme **expérimental (prudence recommandée)**, car le protocole Huilian de StarFun flashe les écouteurs l’un après l’autre et présente un risque accru de rendre les écouteurs inutilisables par rapport au FOTA TigerBuilder des deux écouteurs. AirReps Studio limite les risques en vérifiant localement `CONFIG`, les tables de partitions, CRC-16 et SHA-256, et en s’assurant que les deux écouteurs sont hors du boîtier et disposent d’au moins 40 % de batterie avant d’activer le bouton de flashage — mais vous ne devriez flasher que des versions `.up` vérifiées pour votre modèle exact, et garder le multipoint déconnecté.
:::

::: details Pourquoi AirReps Studio ne détecte-t-il pas mes répliques d’AirPods ?
Sur iPhone, utilisez Bluefy et suivez [les étapes pour iPhone](#on-iphone-or-ipad). Sur ordinateur, vérifiez d’abord que vous utilisez **Chrome ou Edge**, que vos écouteurs sont **déjà jumelés** dans les paramètres Bluetooth de l’ordinateur et que **les deux écouteurs sont hors du boîtier**, et que **FlyCC, StarFun ou BullSuper sont fermés** sur votre téléphone (une seule application peut utiliser le canal de contrôle Bluetooth à la fois). Sur macOS avec une paire **AB1562AE**, essayez la solution de repli **BLE GATT (bêta)**. Si Studio ne parvient toujours pas à communiquer avec les écouteurs, votre paire utilise probablement une puce Jieli ou Bluetrum d’entrée de gamme plutôt qu’un chipset TigerBuilder, Huilian ou HR.
:::
