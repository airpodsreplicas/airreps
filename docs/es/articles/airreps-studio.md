---
title: "AirReps Studio: App web gratis para réplicas de AirPods"
description: "Usa AirReps Studio v1.5.0 en Chrome o Edge como alternativa gratis a FlyCC, StarFun y BullSuper en PC y Mac — flashea ULTRA v1.5.0 para iCloud Connect real de Apple en Pro 3 V7 TB y Pro 2 V5.3 TB, EQ de 10 bandas y ANC."
category: "Usar tus réplicas"
order: 1
---

# AirReps Studio: La app de navegador gratuita para réplicas de AirPods

![AirReps Studio — Tus AirReps, totalmente desbloqueados](/images/airreps-studio/banner.png)

::: tip Abre AirReps Studio v1.5.0 — iCloud Connect real de Apple para TigerBuilder, gratis y sin instalaciones
Olvídate de instalar APKs externos o saltar entre distintas apps en el móvil. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) se conecta directamente a réplicas de AirPods **TigerBuilder (Airoha)**, **Huilian** y **HR** desde **Chrome o Edge** en tu ordenador — llevando **iCloud Connect real de Apple (`MagicPairing CID 0x0030`)** a los **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) y **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), 100 % en local en tu navegador y de código abierto en **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Abrir AirReps Studio →</a></p>

> **Respuesta rápida:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) es una app web gratuita y de código abierto para **Mac, Windows y Linux** (Chrome o Edge) que ofrece **paridad total** con **FlyCC** (TigerBuilder), **StarFun** (Huilian) y **BullSuper** (HR) — sin instalar nada. En **`v1.5.0`**, introduce **iCloud Connect real de Apple (`MagicPairing CID 0x0030` con cifrado AES-SIV, sincronización AWS entre auriculares I/D y rotación BLE RPA)** para **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) y **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **verificación SHA-256 `0x0431` en el propio auricular**, **sonidos de AirPods Pro de 48 kHz con relleno sin cortes un 15 % más suaves**, etiquetas de revisión explícitas **`.v1.5.0`** y un **modo alternativo BLE GATT (Beta)** para AB1562AE en macOS — junto con **ecualizador en vivo de 10 bandas persistente**, el **Acoustic Sound Check Lab**, escenas ANC y controles de intensidad, asistencia auditiva 3×3, controles de AirPods Max, reasignación de vástagos, gestos con la cabeza, anillos de carga en vivo y restauración en un clic del popup/número de serie de iOS.

Durante años, ajustar unas réplicas de AirPods implicaba usar varias apps cerradas en el móvil — FlyCC para TigerBuilder, StarFun para Huilian y BullSuper para HR — y depender de un teléfono Android para ciertos ajustes de firmware o restaurar el popup. **AirReps Studio** unifica los tres ecosistemas de chipsets en un único estudio web rápido para escritorio que se comunica directamente con tus auriculares emparejados mediante Web Serial Bluetooth RFCOMM (además de un **modo alternativo BLE GATT (Beta)** para AB1562AE en macOS). No se sube nada a ningún servidor: cada trama de protocolo, verificación de firmware SHA-256 `0x0431` en el auricular y prueba de audio se ejecuta localmente en tu navegador.

<CommunityCta variant="apps" />

## Novedades en AirReps Studio v1.5.0

- **iCloud Connect real de Apple (`MagicPairing CID 0x0030`):** Tanto los **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) como los **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) admiten ahora Apple MagicPairing auténtico con **cifrado AES-SIV**, **sincronización de claves AWS entre auriculares I/D** y **rotación BLE RPA** — permitiendo el cambio fluido con iCloud Connect entre iPhone, iPad y Mac sin perder el multipunto Bluetooth de 3 dispositivos.
- **Verificación SHA-256 `0x0431` en el propio auricular:** Verifica la partición de firmware escrita directamente en el chip de los auriculares mediante RACE `0x0431` SHA-256 antes de confirmar el reinicio.
- **Sonidos de AirPods Pro de 48 kHz con relleno sin cortes un 15 % más suaves:** El firmware incluido `ULTRA v1.5.0` emplea sonidos de 48 kHz un 15 % más suaves y con relleno para que los tonos nunca saturen ni se corten bruscamente.
- **Etiquetas de revisión `.v1.5.0` explícitas:** Las compilaciones ULTRA incluidas llevan sufijos claros `.v1.5.0` (`V310.1.865.10.ULTRA.v1.5.0` y `V310.1.705.59.ULTRA.v1.5.0`) para confirmar de un vistazo qué revisión está flasheada en tus auriculares.
- **Modo alternativo BLE GATT (Beta) para AB1562AE en macOS:** Se conecta a modelos Airoha AB1562AE (como AirPods Pro 2 V5.2 TB o AirPods Max V3 TB) por Web Bluetooth BLE GATT cuando macOS no expone el puerto serie RFCOMM.

## Chipsets compatibles y apps que sustituye

AirReps Studio detecta automáticamente qué protocolo hablan tus auriculares, funcionando como una auténtica **alternativa a FlyCC para PC y Mac**, **alternativa web a StarFun** y **reemplazo de HR BullSuper**:

| Familia de chipset | App móvil que sustituye | Modelos de ejemplo | Protocolo | Funciones clave en AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/es/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY sobre SPP (+ modo alternativo BLE GATT Beta en macOS AB1562AE) | FOTA dual con confirmación automática y verificación SHA-256 `0x0431` en el propio auricular, firmware **`ULTRA v1.5.0`** (**iCloud Connect real de Apple `MagicPairing CID 0x0030`** en Pro 3 V7 TB y Pro 2 V5.3 TB, traducción en directo, restauración de popup y sonidos de 48 kHz con relleno un 15 % más suaves), restauración en un clic de popup de iOS y número de serie, EQ paramétrico de 10 bandas en vivo (4 ranuras flash), ANC y escenas ANC de FlyCC (`Tráfico / Interiores / Meditación`), sensibilidad al viento, calibración/sincronización del giroscopio espacial, control de llamadas (colgar), deslizadores de sensibilidad intrauditiva I/D (con reinicio al 40 %), sensibilidad y temporización de pulsación, controles de AirPods Max (Digital Crown, ciclo del botón ANC, Headset Style), Buscar mis auriculares, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/es/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | Handshake LFSR, ANC / Adaptativo / Viento, Detección de conversaciones, Volumen personalizado, Reducción de sonidos fuertes, Audio espacial, asistencia auditiva 3×3 + deslizadores I/D independientes, EQ integrado y de 10 bandas en vivo + **guardado/lectura SLEQ v2 en flash** (persiste tras reinicios), reasignación contextual de vástagos, anillos de carga en vivo y notificaciones de estado, flasheo OTA `.up` experimental *(Bajo tu responsabilidad)* |
| **HR** (compilaciones BullSuper Airoha) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, modelos HR anteriores | BullSuper AT sobre SPP `0x1101` | Paridad completa AT sobre SPP: ANC / Desactivado / Transparencia / Adaptativo, deslizadores de intensidad de ANC y Transparencia, preajustes de EQ integrados, reasignación de vástagos + máscara de ciclo ANC de 4 modos, sensibilidad de pulsación por auricular, Modo juego, Activación por voz, Popup de iOS, Detección intrauditiva, Detección de conversaciones, Gestos con la cabeza (asentir/negar para responder), escritura de serie de Estuche / Izquierdo / Derecho, anillos de carga en vivo, metadatos de hardware/estuche y exportación de tarjeta QC |

Si tus auriculares no responden a los protocolos TigerBuilder, Huilian ni HR, es muy probable que usen un chip económico Jieli o Bluetrum sin protocolo de app complementaria.

![Interfaz de escritorio de AirReps Studio para auriculares TigerBuilder, Huilian y HR](/images/airreps-studio/studio-hero.png)

## Funciones principales de AirReps Studio

### 1. Flasheo de firmware personalizado, iCloud Connect real y restauración del popup de iOS

AirReps Studio te permite **actualizar el firmware de réplicas de AirPods directamente desde el navegador**, sin instalar APKs de terceros ni escribir comandos en la terminal:

- **FOTA dual verificado con confirmación automática para TigerBuilder / Airoha:** Cada firmware oficial o de la comunidad incluido se verifica localmente mediante suma SHA-256, se comprueba frente al chipset de destino y se confirma tras el flasheo con **verificación SHA-256 `0x0431` en el propio auricular** antes de confirmar, manteniendo ambos auriculares sincronizados al reiniciar.
- **Firmware `ULTRA v1.5.0` incluido con iCloud Connect real de Apple:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Añade **iCloud Connect real de Apple (`MagicPairing CID 0x0030` con AES-SIV, sincronización AWS entre auriculares I/D y rotación BLE RPA)**, **traducción en directo** (con un iPhone compatible con Apple Intelligence), **sonidos de AirPods Pro de 48 kHz con relleno sin cortes un 15 % más suaves**, **cero siseo en reposo** y el **popup nativo de iOS restaurado** — con etiquetado de revisión `.v1.5.0` explícito.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Lleva el mismo **iCloud Connect real de Apple (`MagicPairing CID 0x0030`)**, **sonidos de AirPods Pro de 48 kHz con relleno sin cortes un 15 % más suaves** y etiquetado de revisión `.v1.5.0` explícito al modelo estrella Pro 2 de TigerBuilder.
- **Interruptor de popup de iOS y número de serie en un clic:** ¿Necesitas recuperar o desactivar la tarjeta animada de iOS en unos Pro 3 V7 TB sin tener un móvil Android? Activa el indicador del popup y restaura el número de serie en un clic directamente desde Studio (consulta también nuestra guía dedicada para [activar o desactivar el popup de iOS](/es/articles/airpods-popup-toggle)).
- **Flasheo OTA `.up` experimental para Huilian (Discretion Advised):** Los usuarios de Huilian pueden arrastrar un archivo `.up` de StarFun a la pestaña Firmware. AirReps Studio valida localmente la cabecera `CONFIG`, la tabla de particiones `FIRM`/`OTAP`, CRC-16/CCITT y SHA-256, y exige comprobaciones previas estrictas (ambos auriculares fuera del estuche y conectados, batería **≥ 40 % y sin cargar**, soporte OTA `C013` confirmado) además de una confirmación expresa de **Discretion Advised**.

![Flasheador OTA experimental .up de Huilian StarFun en AirReps Studio con comprobaciones de seguridad](/images/airreps-studio/huilian-ota.png)

::: warning El flasheo OTA en Huilian conlleva más riesgo que el FOTA de TigerBuilder
A diferencia de la sincronización dual de TigerBuilder, StarFun flashea los auriculares Huilian **uno por uno de forma secuencial**: cuando termina el primer auricular y se reinicia, debes volver a conectar y flashear el segundo con el mismo archivo `.up` (salvo que tu firmware admita sincronización dual). Desactiva siempre el multipunto en otros teléfonos, mantén ambos auriculares fuera del estuche y lee [Cómo actualizar el firmware de AirPods falsos de forma segura](/es/articles/how-to-update-fake-airpods-firmware) antes de empezar.
:::

### 2. Ecualizador paramétrico en vivo de 10 bandas y Acoustic Sound Check Lab

De fábrica, muchos lotes de réplicas tienen graves excesivos o agudos algo estridentes. AirReps Studio incorpora un **EQ paramétrico de 10 bandas en tiempo real** que se guarda directamente en el DSP de los auriculares para que tu perfil te acompañe en iPhone, iPad, Android y Mac:

- **Curva en vivo y preajustes seleccionados:** Empieza con **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** o **Warm & Smooth** y mueve cualquiera de las 10 bandas mientras suena la música.
- **EQ de hardware persistente en los 3 chipsets:** Guarda hasta **4 ranuras flash de PEQ personalizadas** en auriculares TigerBuilder, usa el EQ integrado y de 10 bandas en vivo con **guardado/lectura SLEQ v2 en flash** (persiste tras reinicios) en Huilian, o alterna preajustes de EQ integrados en HR.
- **Códigos de una línea para compartir en Discord:** Exporta tu curva como una sola línea `AIRREPS-EQ1:...` para compartirla en el Discord de AirReps, o pega el código de otra persona para cargar sus 10 bandas al instante.

Justo debajo del ecualizador está el **Acoustic Sound Check & Audition Lab**, un estudio Web Audio sin dependencias externas para afinar el sonido y hacer control de calidad (QC):

- **Prueba estéreo y de balance (`L`, `L+R`, `R`, `L → C → R`):** Tonos de estudio paneados verifican la orientación izquierda/derecha, el enfoque central y que ambos drivers tengan el mismo volumen.
- **Generador de ruido para ANC y sellado:** Reproduce **Cabin Rumble** (ruido marrón con zumbido de cabina de 95 Hz para probar el ANC), **Cafe & Street** (ruido rosa cálido en frecuencias de voz para el modo Transparencia) y **White Noise** (para comprobar el sellado de las almohadillas y posible siseo).
- **Barrido de drivers 20 Hz–20 kHz y tonos de referencia:** Barre todo el espectro audible o pulsa frecuencias rápidas (**40 Hz** subgraves, **100 Hz** pegada, **1 kHz** voces, **4 kHz** presencia, **10 kHz** aire) para detectar vibraciones o desequilibrios.
- **Bucle de referencia en vivo para EQ:** Evalúa **Bass**, **Mids** y **Air** en bucle; la vista previa de EQ en el navegador se desactiva automáticamente cuando los auriculares están conectados para no aplicar el EQ dos veces.

![Preajustes del EQ paramétrico de 10 bandas y Acoustic Sound Check Audition Lab en AirReps Studio](/images/airreps-studio/sound-check-lab.png)

### 3. Paridad total en ANC, audio, asistencia auditiva, gestos y controles de AirPods Max

AirReps Studio `v1.5.0` desbloquea todos los controles de bajo nivel en los tres ecosistemas de apps complementarias — incluidos ajustes que iOS oculta o no sincroniza en réplicas:

- **Control de ruido, escenas y deslizadores de intensidad:** Alterna entre ANC, Transparencia, Adaptativo y Desactivado en los tres chipsets; elige **escenas ANC de FlyCC (`Tráfico / Interiores / Meditación`)** y sensibilidad al viento en TigerBuilder; ajusta **ANC / Adaptativo / Viento** en Huilian; y regula **deslizadores de intensidad de ANC y Transparencia** junto a una **máscara de ciclo ANC de 4 modos** en HR.
- **Asistencia auditiva y audio inteligente en Huilian:** Desbloquea **asistencia auditiva 3×3 + deslizadores I/D independientes**, **Detección de conversaciones**, **Volumen personalizado** y **Reducción de sonidos fuertes** mediante el handshake LFSR nativo de StarFun.
- **Audio espacial, sensores y controles de AirPods Max:** Calibra/sincroniza el giroscopio de audio espacial, ajusta los **deslizadores de sensibilidad intrauditiva I/D** (con reinicio al 40 %), activa **Buscar mis auriculares** y configura los **controles de AirPods Max** (dirección de la Digital Crown, ciclo del botón ANC y Headset Style) en TigerBuilder.
- **Reasignación de vástagos, control de llamadas y extras de HR:** Personaliza la sensibilidad y temporización de pulsación junto al **control de llamadas (colgar)** en TigerBuilder; reasigna los vástagos con el **reasignador contextual de vástagos** en Huilian; y activa la **sensibilidad de pulsación por auricular**, **Modo juego**, **Activación por voz**, **Popup de iOS**, **Detección intrauditiva**, **Detección de conversaciones** y **Gestos con la cabeza (asentir/negar)** en HR.

### 4. Reparación de identidad, anillos de carga en vivo, tarjetas QC y Advanced Lab

Cada par conectado ofrece diagnóstico completo y herramientas de mantenimiento:

- **Verificar chipset, firmware y metadatos del estuche:** Confirma al instante el chip exacto, la versión de firmware (incluidas las etiquetas explícitas de revisión ULTRA `.v1.5.0`) y los metadatos de hardware/estuche de HR — muy útil al recibir un pedido nuevo para verificar que recibiste el modelo exacto.
- **Reparación de nombre Bluetooth y números de serie:** Corrige nombres Bluetooth distintos entre el auricular izquierdo y el derecho en todos los registros almacenados, y consulta o escribe los números de serie del estuche, izquierdo y derecho en compilaciones TigerBuilder y HR.
- **Anillos de carga en vivo y notificaciones de estado:** Observa en tiempo real los anillos de carga de izquierdo, derecho y estuche junto con notificaciones pasivas de estado sin cortar el audio.
- **Tarjetas QC para compartir:** Exporta una tarjeta limpia con el chipset, firmware y estado verificado para compartir en Reddit o Discord.
- **Advanced Lab:** Para usuarios avanzados y desarrolladores incluye **inspector NVKEY**, **extractor de firmware** y **consola de paquetes en vivo**.

## Cómo conectar tus auriculares paso a paso

AirReps Studio requiere **cero instalaciones** en macOS, Windows o Linux:

1. **Empareja tus auriculares con tu ordenador** en los ajustes Bluetooth de macOS, Windows o Linux.
2. **Saca ambos auriculares del estuche de carga** para que izquierdo y derecho permanezcan enlazados y activos.
3. **Cierra cualquier app móvil complementaria** (`FlyCC`, `StarFun` o `BullSuper`) en tu teléfono — el canal de control Bluetooth RFCOMM solo permite una conexión a la vez.
4. Abre **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** en **Google Chrome** o **Microsoft Edge** (navegadores de escritorio compatibles con Web Serial Bluetooth RFCOMM y Web Bluetooth).
5. Haz clic en **Connect earbuds**, elige tu réplica de AirPods en el selector Bluetooth del navegador y espera un par de segundos mientras Studio identifica el chip y carga tus ajustes. *(En macOS con un par **AB1562AE** donde no aparezca RFCOMM, usa la opción integrada **BLE GATT (Beta)**.)*

::: tip ¿Aún no tienes auriculares a mano? Prueba las herramientas sin conexión y simuladores
El **ecualizador de 10 bandas**, el **Acoustic Sound Check Lab** y el **catálogo de firmware** funcionan en cualquier navegador moderno sin hardware conectado. También puedes explorar toda la interfaz ahora mismo con los simuladores integrados: [demo TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [demo Huilian](https://studio.airpodsreplicas.com/?demo=huilian) o [demo HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Guías relacionadas

- Explora todas las herramientas móviles y de escritorio en [Apps útiles](/es/useful-apps).
- ¿Necesitas la app móvil para modelos Airoha? Lee nuestra [Guía de la app FlyCC](/es/articles/flycc-app-guide).
- ¿Usas un modelo Huilian en Android o iPhone? Consulta la [Guía de la app StarFun](/es/articles/starfun-app-guide).
- Revisa las reglas clave para evitar bloqueos en [Cómo actualizar el firmware de AirPods falsos](/es/articles/how-to-update-fake-airpods-firmware).
- ¿Solo necesitas cambiar el popup de iOS o el número de serie? Mira [Activar o desactivar la ventana emergente de iOS](/es/articles/airpods-popup-toggle).

## Preguntas frecuentes

::: details ¿AirReps Studio es gratis y de código abierto?
Sí. AirReps Studio es 100 % gratuito y de código abierto bajo licencia MIT, mantenido por la comunidad de AirReps en [GitHub](https://github.com/airpodsreplicas/airreps-studio). Todo se ejecuta localmente en tu navegador: sin cuentas, sin rastreo y sin subir archivos de firmware a ningún servidor.
:::

::: details ¿AirReps Studio funciona en Mac, Windows y Linux?
Sí. AirReps Studio funciona en **macOS, Windows y Linux** usando **Google Chrome** o **Microsoft Edge** de escritorio (compatibles con Web Serial sobre Bluetooth RFCOMM, además de un **modo alternativo BLE GATT (Beta)** para modelos AB1562AE en macOS). Safari, Firefox y los navegadores móviles todavía no pueden conectarse por Bluetooth RFCOMM, aunque las herramientas sin conexión como el diseñador de EQ, Sound Check Lab y el catálogo de firmware funcionan en cualquier navegador moderno.
:::

::: details ¿AirReps Studio sustituye a FlyCC, StarFun y BullSuper?
En ordenador, sí: AirReps Studio `v1.5.0` alcanza paridad total con **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) y **BullSuper** (HR) en una sola interfaz de navegador sin instalar APKs. Todos los cambios que guardes — curvas de EQ (4 ranuras flash en TB y guardado SLEQ v2 en flash en Huilian), reasignación de vástagos, escenas/deslizadores de ANC, firmware y estado del popup — se almacenan en la memoria interna de los auriculares y se mantienen al usarlos en iPhone, iPad, Android o Mac.
:::

::: details ¿AirReps Studio v1.5.0 añade iCloud Connect real de Apple a los modelos TigerBuilder?
Sí. Flashear el firmware incluido **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) o **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) en AirReps Studio `v1.5.0` activa **iCloud Connect real de Apple (`MagicPairing CID 0x0030`)** con cifrado AES-SIV, sincronización AWS entre auriculares I/D y rotación BLE RPA — junto con verificación SHA-256 `0x0431` en el propio auricular y sonidos de AirPods Pro de 48 kHz con relleno sin cortes un 15 % más suaves. En Pro 3 V7 TB, `ULTRA v1.5.0` también incluye traducción en directo (con un iPhone compatible con Apple Intelligence) y el popup de emparejamiento de iOS restaurado.
:::

::: details ¿Puede AirReps Studio restaurar el popup de iOS en los AirPods Pro 3 V7 TB?
Sí. En los **AirPods Pro 3 V7 TB** (TigerBuilder), AirReps Studio permite volver a activar el popup de emparejamiento de iOS y restaurar el número de serie en un clic, o flashear el firmware comunitario **`V310.1.865.10.ULTRA.v1.5.0`** con **iCloud Connect real de Apple**, **traducción en directo** (en un iPhone compatible con Apple Intelligence), sonidos de AirPods Pro de 48 kHz con relleno un 15 % más suaves, sin siseo en reposo y con el popup de iOS restaurado — todo desde Chrome o Edge sin necesitar un teléfono Android.
:::

::: details ¿Es seguro flashear firmware de Huilian con AirReps Studio?
El flasheo OTA `.up` de Huilian está marcado como **Experimental (Bajo tu responsabilidad)** porque el protocolo StarFun de Huilian flashea un auricular a la vez y tiene mayor riesgo de brickeo que el FOTA dual de TigerBuilder. AirReps Studio reduce riesgos verificando localmente `CONFIG`, tablas de particiones, CRC-16 y SHA-256 y comprobando que ambos auriculares estén fuera del estuche con al menos 40 % de batería antes de habilitar el botón, pero debes usar solo archivos `.up` verificados para tu modelo exacto y desconectar el multipunto.
:::

::: details ¿Por qué AirReps Studio no detecta mis réplicas de AirPods?
Comprueba primero que usas **Chrome o Edge** en ordenador, que los auriculares **ya están emparejados** en los ajustes Bluetooth del sistema con **ambos auriculares fuera del estuche**, y que **FlyCC, StarFun o BullSuper están cerrados** en tu móvil (solo una app puede usar el canal de control Bluetooth a la vez). En macOS con un par **AB1562AE**, prueba la opción alternativa **BLE GATT (Beta)**. Si aun así no responde, probablemente tu par lleve un chip económico Jieli o Bluetrum en lugar de TigerBuilder, Huilian o HR.
:::
