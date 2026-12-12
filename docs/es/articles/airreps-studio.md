---
title: "AirReps Studio: App web gratis para réplicas de AirPods"
description: "Usa AirReps Studio en Chrome o Edge como alternativa gratis a FlyCC, StarFun y BullSuper en PC y Mac: firmware Ultra, popup de iOS, EQ de 10 bandas y ANC."
category: "Usar tus réplicas"
order: 1
---

# AirReps Studio: La app de navegador gratuita para réplicas de AirPods

![AirReps Studio — Tus AirReps, totalmente desbloqueados](/images/airreps-studio/banner.png)

::: tip Abre AirReps Studio — Gratis, de código abierto y sin instalaciones
Olvídate de instalar APKs externos o saltar entre distintas apps en el móvil. **[AirReps Studio](https://studio.airpodsreplicas.com)** se conecta directamente a réplicas de AirPods **TigerBuilder (Airoha)**, **Huilian** y **HR** desde **Chrome o Edge** en tu ordenador — 100 % en local en tu navegador y de código abierto en **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Abrir AirReps Studio →</a></p>

> **Respuesta rápida:** **AirReps Studio** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) es una app web gratuita y de código abierto para **Mac, Windows y Linux** (Chrome o Edge) que sustituye a **FlyCC**, **StarFun** y **BullSuper** sin instalar nada. Permite actualizar el firmware de réplicas de AirPods desde el navegador (incluido **`V310.1.865.10.ULTRA`** con sonidos de AirPods Pro a 48 kHz y el popup de iOS restaurado), ajustar un **ecualizador paramétrico en vivo de 10 bandas**, probar los drivers en el **Acoustic Sound Check Lab** y configurar ANC, audio espacial, asistencia auditiva, gestos y números de serie.

Durante años, ajustar unas réplicas de AirPods implicaba usar varias apps cerradas en el móvil — FlyCC para TigerBuilder, StarFun para Huilian y BullSuper para HR — y depender de un teléfono Android para ciertos ajustes de firmware o restaurar el popup. **AirReps Studio** unifica los tres ecosistemas de chipsets en un único estudio web rápido para escritorio que se comunica directamente con tus auriculares emparejados mediante Web Serial Bluetooth RFCOMM. No se sube nada a ningún servidor: cada trama de protocolo, verificación SHA-256 y prueba de audio se ejecuta localmente en tu navegador.

<CommunityCta variant="apps" />

## Chipsets compatibles y apps que sustituye

AirReps Studio detecta automáticamente qué protocolo hablan tus auriculares, funcionando como una auténtica **alternativa a FlyCC para PC y Mac**, **alternativa web a StarFun** y **reemplazo de HR BullSuper**:

| Familia de chipset | App móvil que sustituye | Modelos de ejemplo | Protocolo | Funciones clave en AirReps Studio |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/es/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY sobre SPP | Flasheo FOTA verificado en ambos auriculares, firmware **`ULTRA`**, restauración del popup de iOS, EQ paramétrico de 10 bandas en vivo (4 ranuras DSP), filtros de ANC y viento, calibración giroscópica espacial, gestos, reparación de nombre, NVKEY Advanced Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/es/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | ANC y audio espacial, asistencia auditiva y transparencia personalizada, EQ de 10 bandas integrado y personalizado, info del dispositivo, flasheo OTA `.up` experimental *(Bajo tu responsabilidad)* |
| **HR** (compilaciones BullSuper Airoha) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, modelos HR anteriores | BullSuper AT sobre SPP `0x1101` | Modos de ANC, sensores de uso, batería en vivo, escritura de serie de estuche / izquierdo / derecho, tarjeta QC verificada |

Si tus auriculares no responden a los protocolos TigerBuilder, Huilian ni HR, es muy probable que usen un chip económico Jieli o Bluetrum sin protocolo de app complementaria.

![Interfaz de escritorio de AirReps Studio para auriculares TigerBuilder, Huilian y HR](/images/airreps-studio/studio-hero.png)

## Funciones principales de AirReps Studio

### 1. Flasheo de firmware personalizado y restauración del popup de iOS

AirReps Studio te permite **actualizar el firmware de réplicas de AirPods directamente desde el navegador**, sin instalar APKs de terceros ni escribir comandos en la terminal:

- **FOTA dual verificado para TigerBuilder / Airoha:** Cada firmware oficial o de la comunidad incluido se verifica localmente mediante **checksum SHA-256** e ID de chip antes de borrar ningún sector, manteniendo ambos auriculares sincronizados.
- **Firmware comunitario `V310.1.865.10.ULTRA` incluido:** Para los **AirPods Pro 3 V7 TB**, AirReps Studio incluye la compilación **Ultra** con **sonidos de AirPods Pro a 48 kHz**, **cero siseo en reposo** y el **popup nativo de iOS restaurado**, resolviendo el problema habitual tras actualizar con FlyCC.
- **Interruptor de popup de iOS y número de serie en un clic:** ¿Necesitas recuperar o desactivar la tarjeta animada de iOS en unos Pro 3 V7 TB sin tener un móvil Android? Activa el indicador del popup y restaura el número de serie directamente desde Studio (consulta también nuestra guía en inglés para [activar o desactivar el popup de iOS](/articles/airpods-popup-toggle)).
- **Flasheo OTA `.up` experimental para Huilian (Discretion Advised):** Los usuarios de Huilian pueden arrastrar un archivo `.up` de StarFun a la pestaña Firmware. AirReps Studio valida localmente la cabecera `CONFIG`, la tabla de particiones `FIRM`/`OTAP`, CRC-16/CCITT y SHA-256, y exige comprobaciones previas estrictas (ambos auriculares fuera del estuche y conectados, batería **≥ 40 % y sin cargar**, soporte OTA `C013` confirmado) además de una confirmación expresa de **Discretion Advised**.

![Flasheador OTA experimental .up de Huilian StarFun en AirReps Studio con comprobaciones de seguridad](/images/airreps-studio/huilian-ota.png)

::: warning El flasheo OTA en Huilian conlleva más riesgo que el FOTA de TigerBuilder
A diferencia de la sincronización dual de TigerBuilder, StarFun flashea los auriculares Huilian **uno por uno de forma secuencial**: cuando termina el primer auricular y se reinicia, debes volver a conectar y flashear el segundo con el mismo archivo `.up` (salvo que tu firmware admita sincronización dual). Desactiva siempre el multipunto en otros teléfonos, mantén ambos auriculares fuera del estuche y lee [Cómo actualizar el firmware de AirPods falsos de forma segura](/es/articles/how-to-update-fake-airpods-firmware) antes de empezar.
:::

### 2. Ecualizador paramétrico en vivo de 10 bandas y Acoustic Sound Check Lab

De fábrica, muchos lotes de réplicas tienen graves excesivos o agudos algo estridentes. AirReps Studio incorpora un **EQ paramétrico de 10 bandas en tiempo real** que se guarda directamente en el DSP de los auriculares para que tu perfil te acompañe en iPhone, iPad, Android y Mac:

- **Curva en vivo y preajustes seleccionados:** Empieza con **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** o **Warm & Smooth** y mueve cualquiera de las 10 bandas mientras suena la música.
- **4 ranuras de hardware y soporte de EQ Huilian:** Guarda varios perfiles directamente en auriculares TigerBuilder o gestiona los perfiles integrados y personalizados de 10 bandas en modelos Huilian.
- **Códigos de una línea para compartir en Discord:** Exporta tu curva como una sola línea `AIRREPS-EQ1:...` para compartirla en el Discord de AirReps, o pega el código de otra persona para cargar sus 10 bandas al instante.

Justo debajo del ecualizador está el **Acoustic Sound Check & Audition Lab**, un estudio Web Audio sin dependencias externas para afinar el sonido y hacer control de calidad (QC):

- **Prueba estéreo y de balance (`L`, `L+R`, `R`, `L → C → R`):** Tonos de estudio paneados verifican la orientación izquierda/derecha, el enfoque central y que ambos drivers tengan el mismo volumen.
- **Generador de ruido para ANC y sellado:** Reproduce **Cabin Rumble** (ruido marrón con zumbido de cabina de 95 Hz para probar el ANC), **Cafe & Street** (ruido rosa cálido en frecuencias de voz para el modo Transparencia) y **White Noise** (para comprobar el sellado de las almohadillas y posible siseo).
- **Barrido de drivers 20 Hz–20 kHz y tonos de referencia:** Barre todo el espectro audible o pulsa frecuencias rápidas (**40 Hz** subgraves, **100 Hz** pegada, **1 kHz** voces, **4 kHz** presencia, **10 kHz** aire) para detectar vibraciones o desequilibrios.
- **Bucle de referencia en vivo para EQ:** Evalúa **Bass**, **Mids** y **Air** en bucle; la vista previa de EQ en el navegador se desactiva automáticamente cuando los auriculares están conectados para no aplicar el EQ dos veces.

![Preajustes del EQ paramétrico de 10 bandas y Acoustic Sound Check Audition Lab en AirReps Studio](/images/airreps-studio/sound-check-lab.png)

### 3. ANC, audio espacial, asistencia auditiva y gestos del vástago

AirReps Studio desbloquea controles de bajo nivel del chipset que iOS oculta o no sincroniza correctamente en réplicas:

- **Control de ruido y filtro de viento:** Alterna entre Cancelación activa de ruido, Transparencia, Modo adaptativo y Desactivado, ajusta la sensibilidad al viento y calibra los filtros de micrófono ANC.
- **Asistencia auditiva y transparencia personalizada en Huilian:** Activa amplificación enfocada en la voz y transparencia a medida en modelos Huilian compatibles.
- **Audio espacial con seguimiento de cabeza y calibración del giroscopio:** Activa el seguimiento espacial y recalibra el giroscopio interno si notas deriva.
- **Gestos del vástago y control de llamadas:** Ajusta la velocidad de pulsación, duración al mantener pulsado, protección contra toques accidentales (touch-when-worn) y gestos de cabeza (**asentir para responder / negar para rechazar** llamadas).

### 4. Reparación de identidad, batería en vivo, tarjetas QC y Advanced Lab

Cada par conectado ofrece diagnóstico completo y herramientas de mantenimiento:

- **Verificar chipset y firmware:** Confirma al instante el chip exacto y la versión de firmware dentro de tus auriculares — muy útil al recibir un pedido nuevo.
- **Reparación de nombre Bluetooth y números de serie:** Corrige nombres Bluetooth distintos entre el auricular izquierdo y el derecho en todos los registros almacenados, y consulta o edita los números de serie del estuche, izquierdo y derecho cuando sea compatible.
- **Telemetría de batería en vivo:** Consulta los porcentajes en tiempo real de izquierdo, derecho y estuche sin cortar el audio.
- **Tarjetas QC para compartir:** Exporta una tarjeta limpia con el chipset, firmware y estado verificado para compartir en Reddit o Discord.
- **Advanced Lab:** Para usuarios avanzados y desarrolladores incluye **inspector NVKEY**, **extractor de firmware** y **consola de paquetes en vivo**.

## Cómo conectar tus auriculares paso a paso

AirReps Studio requiere **cero instalaciones** en macOS, Windows o Linux:

1. **Empareja tus auriculares con tu ordenador** en los ajustes Bluetooth de macOS, Windows o Linux.
2. **Saca ambos auriculares del estuche de carga** para que izquierdo y derecho permanezcan enlazados y activos.
3. **Cierra cualquier app móvil complementaria** (`FlyCC`, `StarFun` o `BullSuper`) en tu teléfono — el canal de control Bluetooth RFCOMM solo permite una conexión a la vez.
4. Abre **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** en **Google Chrome** o **Microsoft Edge** (navegadores de escritorio compatibles con Web Serial Bluetooth RFCOMM).
5. Haz clic en **Connect earbuds**, elige tu réplica de AirPods en el selector Bluetooth del navegador y espera un par de segundos mientras Studio identifica el chip y carga tus ajustes.

::: tip ¿Aún no tienes auriculares a mano? Prueba las herramientas sin conexión y simuladores
El **ecualizador de 10 bandas**, el **Acoustic Sound Check Lab** y el **catálogo de firmware** funcionan en cualquier navegador moderno sin hardware conectado. También puedes explorar toda la interfaz ahora mismo con los simuladores integrados: [demo TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [demo Huilian](https://studio.airpodsreplicas.com/?demo=huilian) o [demo HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Guías relacionadas

- Explora todas las herramientas móviles y de escritorio en [Apps útiles](/es/useful-apps).
- ¿Necesitas la app móvil para modelos Airoha? Lee nuestra [Guía de la app FlyCC](/es/articles/flycc-app-guide).
- ¿Usas un modelo Huilian en Android o iPhone? Consulta la [Guía de la app StarFun](/es/articles/starfun-app-guide).
- Revisa las reglas clave para evitar bloqueos en [Cómo actualizar el firmware de AirPods falsos](/es/articles/how-to-update-fake-airpods-firmware).
- ¿Solo necesitas cambiar el popup de iOS o el número de serie? Mira [Turn the iOS AirPods Popup On or Off](/articles/airpods-popup-toggle) (en inglés).

## Preguntas frecuentes

::: details ¿AirReps Studio es gratis y de código abierto?
Sí. AirReps Studio es 100 % gratuito y de código abierto bajo licencia MIT, mantenido por la comunidad de AirReps en [GitHub](https://github.com/airpodsreplicas/airreps-studio). Todo se ejecuta localmente en tu navegador: sin cuentas, sin rastreo y sin subir archivos de firmware a ningún servidor.
:::

::: details ¿AirReps Studio funciona en Mac, Windows y Linux?
Sí. AirReps Studio funciona en **macOS, Windows y Linux** usando **Google Chrome** o **Microsoft Edge** de escritorio (compatibles con Web Serial sobre Bluetooth RFCOMM). Safari, Firefox y los navegadores móviles todavía no pueden conectarse por Bluetooth RFCOMM, aunque las herramientas sin conexión como el diseñador de EQ, Sound Check Lab y el catálogo de firmware funcionan en cualquier navegador moderno.
:::

::: details ¿AirReps Studio sustituye a FlyCC, StarFun y BullSuper?
En ordenador, sí: AirReps Studio reemplaza a **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) y **BullSuper** (HR) en una sola interfaz sin instalar APKs. Todos los cambios que guardes — EQ, gestos, ANC, firmware y estado del popup — se almacenan en la memoria interna de los auriculares y se mantienen al usarlos en iPhone, iPad, Android o Mac.
:::

::: details ¿Puede AirReps Studio restaurar el popup de iOS en los AirPods Pro 3 V7 TB?
Sí. En los **AirPods Pro 3 V7 TB** (TigerBuilder), AirReps Studio permite volver a activar el popup de emparejamiento de iOS, restaurar el número de serie y flashear el firmware comunitario **`V310.1.865.10.ULTRA`** con sonidos de AirPods Pro a 48 kHz, sin siseo en reposo y con el popup de iOS restaurado — todo desde Chrome o Edge sin necesitar un teléfono Android.
:::

::: details ¿Es seguro flashear firmware de Huilian con AirReps Studio?
El flasheo OTA `.up` de Huilian está marcado como **Experimental (Bajo tu responsabilidad)** porque el protocolo StarFun de Huilian flashea un auricular a la vez y tiene mayor riesgo de brickeo que el FOTA dual de TigerBuilder. AirReps Studio reduce riesgos verificando localmente `CONFIG`, tablas de particiones, CRC-16 y SHA-256 y comprobando que ambos auriculares estén fuera del estuche con al menos 40 % de batería antes de habilitar el botón, pero debes usar solo archivos `.up` verificados para tu modelo exacto y desconectar el multipunto.
:::

::: details ¿Por qué AirReps Studio no detecta mis réplicas de AirPods?
Comprueba primero que usas **Chrome o Edge** en ordenador, que los auriculares **ya están emparejados** en los ajustes Bluetooth del sistema con **ambos auriculares fuera del estuche**, y que **FlyCC, StarFun o BullSuper están cerrados** en tu móvil (solo una app puede usar el canal de control Bluetooth a la vez). Si aun así no responde, probablemente tu par lleve un chip económico Jieli o Bluetrum en lugar de TigerBuilder, Huilian o HR.
:::
