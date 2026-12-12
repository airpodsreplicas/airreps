---
title: "AirReps Studio : App web gratuite pour répliques d'AirPods"
description: "Utilisez AirReps Studio dans Chrome ou Edge comme alternative gratuite à FlyCC, StarFun et BullSuper sur PC et Mac : firmware Ultra, popup iOS, EQ 10 bandes et ANC."
category: "Utiliser vos répliques"
order: 1
---

# AirReps Studio : L'application navigateur gratuite pour répliques d'AirPods

![AirReps Studio — Vos AirReps, totalement débloqués](/images/airreps-studio/banner.png)

::: tip Ouvrir AirReps Studio — Gratuit, open-source et sans installation
Fini le sideloading d'APK ou le jonglage entre plusieurs applications mobiles. **[AirReps Studio](https://studio.airpodsreplicas.com)** se connecte directement aux répliques d'AirPods **TigerBuilder (Airoha)**, **Huilian** et **HR** dans **Chrome ou Edge** sur ordinateur — 100 % en local dans votre navigateur avec code open-source sur **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Ouvrir AirReps Studio →</a></p>

> **Réponse rapide :** **AirReps Studio** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) est une application web gratuite et open-source pour **Mac, Windows et Linux** (Chrome ou Edge) qui remplace **FlyCC**, **StarFun** et **BullSuper** sans aucune installation. Mettez à jour le firmware de vos répliques d'AirPods dans le navigateur (y compris **`V310.1.865.10.ULTRA`** avec sons AirPods Pro 48 kHz et popup iOS restaurée), réglez un **égaliseur paramétrique 10 bandes en direct**, testez vos écouteurs dans l'**Acoustic Sound Check Lab** et configurez ANC, audio spatial, aide auditive, gestes et numéros de série.

Pendant des années, configurer des répliques d'AirPods imposait de jongler avec des applications mobiles propriétaires — FlyCC pour TigerBuilder, StarFun pour Huilian, BullSuper pour HR — et d'avoir un smartphone Android sous la main pour certains correctifs de firmware ou de popup. **AirReps Studio** réunit les trois écosystèmes de puces dans un studio web rapide qui dialogue directement avec vos écouteurs appairés via Web Serial Bluetooth RFCOMM. Rien n'est envoyé vers un serveur : chaque trame de protocole, vérification SHA-256 et test audio s'exécute localement dans votre navigateur.

<CommunityCta variant="apps" />

## Puces compatibles et applications remplacées

AirReps Studio détecte automatiquement le protocole utilisé par vos écouteurs, offrant une véritable **alternative à FlyCC sur PC et Mac**, une **alternative web à StarFun** et un **remplaçant de HR BullSuper** :

| Famille de puces | App mobile remplacée | Modèles compatibles (exemples) | Protocole | Fonctionnalités clés d'AirReps Studio |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/fr/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY sur SPP | Flash FOTA vérifié sur les deux écouteurs, firmware **`ULTRA`**, restauration popup iOS, EQ paramétrique 10 bandes en direct (4 emplacements DSP), filtres ANC et vent, synchronisation gyroscope spatial, gestes, réparation du nom, NVKEY Advanced Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/fr/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | ANC et audio spatial, aide auditive et transparence personnalisée, EQ 10 bandes intégré et personnalisé, infos appareil, flash OTA `.up` expérimental *(À vos risques)* |
| **HR** (builds BullSuper Airoha) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, anciens modèles HR | BullSuper AT sur SPP `0x1101` | Modes ANC, capteurs de port, batterie en direct, écriture des numéros de série boîtier / gauche / droit, carte QC vérifiée |

Si vos écouteurs ne répondent ni à TigerBuilder, ni à Huilian, ni à HR, ils embarquent probablement une puce d'entrée de gamme Jieli ou Bluetrum sans protocole compagnon.

![Interface de bureau AirReps Studio pour écouteurs TigerBuilder, Huilian et HR](/images/airreps-studio/studio-hero.png)

## Fonctionnalités clés d'AirReps Studio

### 1. Flash de firmware personnalisé et restauration de la popup iOS

AirReps Studio permet de **mettre à jour le firmware des répliques d'AirPods directement dans votre navigateur**, sans APK externe ni commande terminal :

- **FOTA vérifié sur les deux écouteurs (TigerBuilder / Airoha) :** Chaque firmware officiel ou communautaire inclus est vérifié localement par **somme SHA-256** et identifiant de puce avant l'effacement de tout secteur flash, gardant les deux écouteurs synchronisés.
- **Firmware communautaire `V310.1.865.10.ULTRA` intégré :** Pour les **AirPods Pro 3 V7 TB**, AirReps Studio inclut la version **Ultra** offrant des **sons AirPods Pro 48 kHz nets**, **aucun souffle au repos** et la **popup native iOS restaurée** — corrigeant le bug bien connu des mises à jour FlyCC standard.
- **Activation/désactivation de la popup iOS et numéro de série en un clic :** Besoin de restaurer ou masquer la fenêtre de connexion iOS sur un Pro 3 V7 TB sans téléphone Android ? Basculez l'option popup et rétablissez votre numéro de série directement dans Studio (voir aussi notre guide anglais sur [l'activation de la popup iOS](/articles/airpods-popup-toggle)).
- **Flash OTA `.up` Huilian expérimental (Discretion Advised) :** Les propriétaires de Huilian peuvent glisser un fichier `.up` StarFun dans l'onglet Firmware. AirReps Studio vérifie localement l'en-tête `CONFIG`, la table de partitions `FIRM`/`OTAP`, CRC-16/CCITT et SHA-256, puis impose des vérifications préalables strictes (les deux écouteurs hors du boîtier et connectés, batterie **≥ 40 % et non en charge**, support OTA `C013` confirmé) ainsi qu'une validation explicite **Discretion Advised**.

![Outil expérimental de flash OTA .up Huilian StarFun dans AirReps Studio avec vérifications de sécurité](/images/airreps-studio/huilian-ota.png)

::: warning Le flash OTA Huilian présente plus de risques que le FOTA TigerBuilder
Contrairement à la synchronisation double de TigerBuilder, StarFun flashe les écouteurs Huilian **un écouteur après l'autre** : une fois le premier terminé et redémarré, reconnectez-vous pour flasher le second avec exactement le même fichier `.up` (sauf si votre firmware gère la double synchronisation). Désactivez toujours le multipoint sur vos autres appareils, gardez les deux écouteurs hors du boîtier et lisez [Comment mettre à jour le firmware des faux AirPods en toute sécurité](/fr/articles/how-to-update-fake-airpods-firmware) avant de flasher.
:::

### 2. Égaliseur paramétrique 10 bandes en direct & Acoustic Sound Check Lab

En sortie de boîte, certaines séries ont des basses trop présentes ou des hauts-médiums agressifs. AirReps Studio intègre un **EQ paramétrique 10 bandes en temps réel** écrit directement dans le DSP matériel des écouteurs afin que votre réglage vous suive sur iPhone, iPad, Android et Mac :

- **Courbe en direct et préréglages soignés :** Partez de **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** ou **Warm & Smooth**, puis ajustez les 10 bandes en écoutant votre musique.
- **4 emplacements matériels & gestion EQ Huilian :** Enregistrez plusieurs profils sur les modèles TigerBuilder, ou gérez les profils intégrés et personnalisés 10 bandes sur Huilian.
- **Codes de partage Discord sur une ligne :** Exportez votre courbe sous la forme d'un code `AIRREPS-EQ1:...` à partager sur le Discord AirReps, ou collez celui d'un autre membre pour charger instantanément ses 10 bandes.

Juste sous l'égaliseur se trouve l'**Acoustic Sound Check & Audition Lab**, un studio Web Audio autonome pour ajuster votre son et contrôler la qualité matérielle (QC) :

- **Test stéréo et balance (`L`, `L+R`, `R`, `L → C → R`) :** Des sons de studio panoramiqués vérifient l'orientation gauche/droite, le centrage et l'équilibre de volume entre les deux haut-parleurs.
- **Générateur de bruit ANC et isolation :** Générez **Cabin Rumble** (bruit brun passe-bas avec bourdonnement de cabine 95 Hz pour l'ANC), **Cafe & Street** (bruit rose chaud centré sur la voix pour le mode Transparence) et **White Noise** (pour vérifier l'étanchéité des embouts et le souffle).
- **Balayage 20 Hz–20 kHz et fréquences repères :** Balayez tout le spectre audible ou testez des tonalités clés (**40 Hz** sub-basses, **100 Hz** impact, **1 kHz** voix, **4 kHz** présence, **10 kHz** air) pour déceler toute vibration anormale.
- **Boucle de référence EQ en direct :** Auditionnez **Bass**, **Mids** et **Air** en boucle ; l'aperçu EQ du navigateur se désactive automatiquement lorsque vos écouteurs sont connectés afin d'éviter une double égalisation.

![Préréglages EQ paramétrique 10 bandes et Acoustic Sound Check Audition Lab dans AirReps Studio](/images/airreps-studio/sound-check-lab.png)

### 3. ANC, audio spatial, aide auditive et gestes de la tige

AirReps Studio débloque les réglages bas niveau que les paramètres iOS masquent ou ne synchronisent pas :

- **Contrôle du bruit et filtre anti-vent :** Basculez entre Réduction active du bruit, Transparence, Mode adaptatif et Désactivé, réglez la sensibilité au vent et calibrez les filtres de micros ANC.
- **Aide auditive et transparence personnalisée Huilian :** Profitez d'une amplification centrée sur la voix et d'une transparence sur mesure sur les versions Huilian compatibles.
- **Audio spatial avec suivi de tête et calibrage gyroscopique :** Activez le suivi spatial et recalibrez le gyroscope interne en cas de dérive.
- **Gestes et gestion des appels :** Personnalisez la vitesse de pincement, la durée d'appui long, la détection au port (touch-when-worn) et les gestes de la tête (**hocher pour répondre / secouer pour refuser** un appel).

### 4. Réparation d'identité, batterie en direct, cartes QC et Advanced Lab

Chaque paire connectée bénéficie d'un diagnostic complet et d'outils de maintenance :

- **Vérification de la puce et du firmware :** Confirmez immédiatement le chipset et la version exacte du firmware — pratique dès réception pour vérifier le modèle reçu.
- **Réparation du nom Bluetooth et numéros de série :** Corrigez les noms Bluetooth désynchronisés entre écouteur gauche et droit dans tous les enregistrements, et gérez les numéros de série du boîtier, gauche et droit selon compatibilité.
- **Batterie en direct passive :** Suivez la charge en temps réel de l'écouteur gauche, droit et du boîtier sans couper le son.
- **Cartes QC partageables :** Exportez une carte matérielle propre à partager sur Reddit ou Discord.
- **Advanced Lab :** Les utilisateurs avancés disposent d'un **inspecteur NVKEY**, d'un **dumper de firmware** et d'une **console de paquets en direct**.

## Comment connecter vos écouteurs (étape par étape)

AirReps Studio ne demande **aucune installation** sur macOS, Windows ou Linux :

1. **Appairez vos écouteurs à votre ordinateur** dans les réglages Bluetooth de macOS, Windows ou Linux.
2. **Sortez les deux écouteurs du boîtier de charge** pour maintenir la liaison gauche/droite active.
3. **Fermez toute application mobile compagnon** (`FlyCC`, `StarFun` ou `BullSuper`) sur votre téléphone — le canal de contrôle Bluetooth RFCOMM n'accepte qu'une seule connexion à la fois.
4. Ouvrez **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** dans **Google Chrome** ou **Microsoft Edge** (navigateurs desktop compatibles Web Serial Bluetooth RFCOMM).
5. Cliquez sur **Connect earbuds**, sélectionnez votre réplique d'AirPods dans la fenêtre Bluetooth du navigateur et patientez quelques secondes le temps que Studio identifie la puce et charge vos réglages.

::: tip Pas d'écouteurs sous la main ? Testez les outils hors ligne et simulateurs
L'**égaliseur 10 bandes**, l'**Acoustic Sound Check Lab** et le **catalogue de firmwares** fonctionnent dans tout navigateur moderne sans matériel connecté. Vous pouvez aussi explorer l'interface complète dès maintenant via les simulateurs intégrés : [démo TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [démo Huilian](https://studio.airpodsreplicas.com/?demo=huilian) ou [démo HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Guides associés

- Consultez tous les outils mobiles et desktop dans [Applications utiles](/fr/useful-apps).
- Besoin de l'app mobile pour modèles Airoha ? Lisez notre [Guide de l'application FlyCC](/fr/articles/flycc-app-guide).
- Vous utilisez un modèle Huilian sur Android ou iPhone ? Consultez le [Guide de l'application StarFun](/fr/articles/starfun-app-guide).
- Consultez les règles anti-brick dans [Comment mettre à jour le firmware des faux AirPods](/fr/articles/how-to-update-fake-airpods-firmware).
- Besoin uniquement de basculer la popup iOS ou le numéro de série ? Voir [Turn the iOS AirPods Popup On or Off](/articles/airpods-popup-toggle) (en anglais).

## FAQ

::: details AirReps Studio est-il gratuit et open-source ?
Oui. AirReps Studio est un logiciel open-source 100 % gratuit sous licence MIT, maintenu par la communauté AirReps sur [GitHub](https://github.com/airpodsreplicas/airreps-studio). Tout fonctionne localement dans votre navigateur : aucun compte, aucun suivi, et aucun fichier firmware n'est envoyé sur un serveur.
:::

::: details AirReps Studio fonctionne-t-il sur Mac, Windows et Linux ?
Oui. AirReps Studio fonctionne sur **macOS, Windows et Linux** avec **Google Chrome** ou **Microsoft Edge** sur ordinateur (compatibles Web Serial sur Bluetooth RFCOMM). Safari, Firefox et les navigateurs mobiles ne prennent pas encore en charge Bluetooth RFCOMM, mais les outils hors ligne (EQ, Sound Check Lab, catalogue de firmwares) fonctionnent dans tout navigateur moderne.
:::

::: details AirReps Studio remplace-t-il FlyCC, StarFun et BullSuper ?
Sur ordinateur, oui — AirReps Studio remplace **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) et **BullSuper** (HR) dans une interface unifiée sans installation d'APK. Tous les réglages enregistrés — EQ, gestes, ANC, firmware et popup — sont stockés dans la mémoire interne des écouteurs et restent actifs sur iPhone, iPad, Android et Mac.
:::

::: details AirReps Studio peut-il restaurer la popup iOS sur les AirPods Pro 3 V7 TB ?
Oui. Sur les **AirPods Pro 3 V7 TB** (TigerBuilder), AirReps Studio permet de réactiver la popup iOS, de rétablir le numéro de série et de flasher le firmware communautaire **`V310.1.865.10.ULTRA`** avec sons AirPods Pro 48 kHz, sans souffle au repos et popup iOS restaurée — directement depuis Chrome ou Edge sans smartphone Android.
:::

::: details Le flash de firmware Huilian dans AirReps Studio est-il sûr ?
Le flash OTA `.up` Huilian est classé **Expérimental (À vos risques)** car le protocole StarFun de Huilian flashe un écouteur à la fois et présente plus de risques que le FOTA double écouteur de TigerBuilder. AirReps Studio réduit les risques en validant localement `CONFIG`, les partitions, CRC-16 et SHA-256 et en exigeant les deux écouteurs hors du boîtier avec au moins 40 % de batterie avant d'autoriser le flash — mais n'utilisez que des fichiers `.up` vérifiés pour votre modèle exact et coupez le multipoint.
:::

::: details Pourquoi AirReps Studio ne détecte-t-il pas mes répliques d'AirPods ?
Vérifiez d'abord que vous utilisez **Chrome ou Edge** sur ordinateur, que vos écouteurs sont **déjà appairés** dans les réglages Bluetooth du système avec **les deux écouteurs sortis du boîtier**, et que **FlyCC, StarFun ou BullSuper sont fermés** sur votre téléphone (une seule application peut utiliser le canal de contrôle Bluetooth à la fois). Si rien ne répond, vos écouteurs utilisent probablement une puce économique Jieli ou Bluetrum plutôt que TigerBuilder, Huilian ou HR.
:::
