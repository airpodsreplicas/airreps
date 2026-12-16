---
title: 'AirReps Studio: aplicación gratuita para navegador para réplicas de AirPods'
description: 'Usa AirReps Studio v1.5.0 en Chrome o Edge (Bluefy en iPhone) como alternativa gratuita a FlyCC, StarFun y BullSuper en PC, Mac, Android y iPhone: instala ULTRA v1.5.0 (desde un ordenador o Android) para disfrutar de Apple iCloud Connect real en Pro 3 V7 TB y Pro 2 V5.3 TB, ecualizador de 10 bandas y ANC.'
category: Usar tus réplicas
order: 1
---
# AirReps Studio: la aplicación gratuita de navegador para acompañar tus réplicas de AirPods

![AirReps Studio — Tus AirReps, totalmente desbloqueados](/images/airreps-studio/banner.png)

::: tip Lanza AirReps Studio v1.5.0 — Conexión real a Apple iCloud para TigerBuilder, gratis y sin instalaciones
Olvídate de instalar APK mediante sideloading o de cambiar entre aplicaciones distintas en el teléfono. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) se conecta directamente a réplicas de AirPods **TigerBuilder (Airoha)**, **Huilian** y **HR** en **Chrome o Edge** para Windows y Mac. En teléfonos, funciona en **Chrome** para Android y en el navegador gratuito **Bluefy** para iPhone y iPad con TigerBuilder (Huilian en teléfonos no se ha probado; los auriculares HR necesitan un ordenador). Así ofrece **conexión real a Apple iCloud (`MagicPairing CID 0x0030`)** para **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) y **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), todo localmente en tu navegador y con código de fuente abierta en **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Abrir AirReps Studio →</a></p>

> **Respuesta rápida:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) es una aplicación web complementaria, gratuita y de código abierto, para **Windows, Mac, Linux, Android y iPhone/iPad** (Chrome o Edge; Bluefy en iPhone) que, en un ordenador, ofrece **todas las funciones** de **FlyCC** (TigerBuilder), **StarFun** (Huilian) y **BullSuper** (HR), sin instalaciones. En **`v1.5.0`**, incorpora **conexión real a Apple iCloud (`MagicPairing CID 0x0030` con AES-SIV, sincronización AWS de los auriculares izquierdo y derecho y rotación BLE RPA)** para **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) y **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **verificación SHA-256 `0x0431` en los auriculares**, **tonos AirPods Pro de 48 kHz, con relleno y corte cero, un 15 % más suaves**, etiquetas de revisión explícitas **`.v1.5.0`** y una alternativa **BLE GATT (Beta)** para macOS AB1562AE; además, incluye ecualizador en vivo persistente de **10 bandas**, el **laboratorio de prueba acústica**, escenas ANC y controles deslizantes de intensidad, asistencia auditiva 3×3, controles de AirPods Max, reasignadores de controles en las varillas, gestos con la cabeza, anillos de carga en vivo y restauración del número de serie y la ventana emergente de iOS con un solo clic.

Durante años, ajustar réplicas de AirPods implicaba alternar entre utilidades móviles de código cerrado —FlyCC para TigerBuilder, StarFun para Huilian, BullSuper para HR— y necesitar un dispositivo Android para ciertos ajustes de firmware o para corregir las ventanas emergentes. **AirReps Studio** reúne los tres ecosistemas de chipsets en un único estudio web rápido y transparente que se comunica directamente con los auriculares emparejados mediante Web Serial Bluetooth RFCOMM (además de una alternativa **BLE GATT (Beta)** para macOS AB1562AE). No se sube nada a ningún servidor: cada trama del protocolo, comprobación SHA-256 `0x0431` del firmware en los auriculares y prueba de audio se ejecutan localmente en tu navegador.

<CommunityCta variant="apps" />

## Compatible con todas las plataformas {#works-on-every-platform}

AirReps Studio funciona en el navegador, así que no hay nada que instalar. Elige la fila correspondiente a tu dispositivo:

| Plataforma | Navegador | Funciones disponibles | Notas |
| :--- | :--- | :--- | :--- |
| **Windows** | Chrome o Edge | Todo: ajustes, ecualizador y actualización de firmware | La opción más fiable para actualizar el firmware. Linux funciona del mismo modo. |
| **Mac** | Chrome o Edge | Todo: ajustes, ecualizador y actualización de firmware | Se conecta desde el navegador mediante Web Serial o Bluetooth. Consulta [cómo conectarte desde un ordenador](#on-a-computer-windows-mac-linux). |
| **Android** | Chrome | Ajustes, ecualizador y actualización de firmware (TigerBuilder) | Se conecta mediante Bluetooth LE. La actualización tarda más que en un ordenador. Huilian mediante BLE no se ha probado. Para los auriculares HR (BullSuper), usa un ordenador. |
| **iPhone / iPad** | [Bluefy](https://apps.apple.com/app/id1492822055) (gratis) | Conexión, ecualizador, ANC y controles | Probado con AirPods Pro 3 V7 TB. Safari, Chrome y Firefox en iOS no pueden conectarse. Consulta [los pasos para iPhone](#on-iphone-or-ipad). |

::: tip ¿Vas a actualizar el firmware? Usa un ordenador
La actualización de firmware es más fiable en Chrome o Edge para Windows o Mac. En iPhone, usa Studio para los ajustes, el ecualizador y ANC, y actualiza el firmware desde un ordenador.
:::

::: info Aplicación nativa para iPhone
La comunidad está debatiendo la creación de una versión nativa para iOS, y se agradece ese trabajo. No tienes que esperar: Studio ya funciona en iPhone gracias a Bluefy.
:::

## Novedades de AirReps Studio v1.5.0

- **Conexión real a Apple iCloud (`MagicPairing CID 0x0030`):** Tanto **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) como **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) ahora admiten MagicPairing auténtico de Apple con **cifrado AES-SIV**, **sincronización de claves AWS de los auriculares izquierdo y derecho** y **rotación BLE RPA**. Esto permite cambiar sin interrupciones entre iPhone, iPad y Mac mediante iCloud Connect, sin perder la conexión Bluetooth multipunto de 3 dispositivos.
- **Verificación SHA-256 `0x0431` en los auriculares:** Verifica directamente en el silicio de los auriculares la partición de firmware escrita, mediante SHA-256 RACE `0x0431`, antes de confirmar el reinicio.
- **Tonos AirPods Pro de 48 kHz, con relleno y corte cero, un 15 % más suaves:** El firmware `ULTRA v1.5.0` incluido usa tonos de 48 kHz con relleno y corte cero, un 15 % más suaves, para que nunca se recorten ni terminen de forma abrupta.
- **Etiquetas de revisión explícitas `.v1.5.0`:** Las compilaciones ULTRA incluidas llevan sufijos de versión `.v1.5.0` claros (`V310.1.865.10.ULTRA.v1.5.0` y `V310.1.705.59.ULTRA.v1.5.0`), para que puedas confirmar de un vistazo qué revisión está instalada en tus auriculares.
- **Alternativa BLE GATT (Beta) para macOS AB1562AE:** Se conecta a modelos Airoha AB1562AE (como AirPods Pro 2 V5.2 TB o AirPods Max V3 TB) mediante Web Bluetooth BLE GATT cuando macOS no ofrece RFCOMM serial.

## Chipsets compatibles y aplicaciones complementarias sustituidas

AirReps Studio detecta automáticamente el protocolo de chipset que utilizan tus auriculares, por lo que es una auténtica **alternativa a FlyCC para PC y Mac**, una **alternativa web a StarFun** y un **sustituto de HR BullSuper**, todo en uno:

| Familia de chipsets | Aplicación móvil sustituida | Ejemplos de modelos de réplicas | Protocolo | Funciones clave de AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/es/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY sobre SPP (más alternativa BLE GATT Beta en macOS AB1562AE) | FOTA de ambos auriculares con confirmación automática y verificación SHA-256 `0x0431` en los auriculares; firmware **`ULTRA v1.5.0`** (**conexión real a Apple iCloud `MagicPairing CID 0x0030`** en Pro 3 V7 TB y Pro 2 V5.3 TB, traducción en vivo, restauración de ventanas emergentes y tonos de 48 kHz un 15 % más suaves y con relleno); restauración de la ventana emergente de iOS y del número de serie con un clic; PEQ en vivo de 10 bandas (4 espacios de guardado en memoria flash); ANC y escenas ANC de FlyCC (`Traffic / Indoor / Meditation`); sensibilidad al viento; calibración/sincronización del giroscopio espacial; control de llamadas (finalizar llamada); controles deslizantes de sensibilidad de uso L/R (con restablecimiento al 40 %); sensibilidad y duración de la pulsación; controles de AirPods Max (Digital Crown, ciclo del botón ANC y estilo de auriculares); Buscar mis auriculares; laboratorio NVKEY |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/es/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | LFSR StarFun `0xC0` + OTA `55 AA` | Negociación LFSR, ANC / adaptativo / viento, detección de conversaciones, volumen personalizado, reducción de sonidos fuertes, audio espacial, asistencia auditiva 3×3 + controles deslizantes L/R independientes, ecualizador integrado y ecualizador en vivo de 10 bandas + **guardado/lectura en memoria flash SLEQ v2** (se conserva tras reiniciar), reasignador de controles en las varillas según el contexto, anillos de carga en vivo y notificaciones de estado, actualización OTA experimental `.up` *(se recomienda actuar con criterio)* |
| **HR** (compilaciones Airoha de BullSuper) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, unidades HR antiguas | BullSuper AT sobre SPP `0x1101` | Compatibilidad total con AT sobre SPP: ANC / desactivado / transparencia / adaptativo, controles deslizantes de intensidad de ANC y transparencia, preajustes de ecualizador integrados, reasignador de controles en las varillas + máscara de ciclo ANC de 4 modos, sensibilidad de pulsación por auricular, modo de juego, activación por voz, ventana emergente de iOS, detección de uso, detección de conversaciones, gestos con la cabeza (asentir/negar para aceptar), escritura del número de serie del estuche y de los auriculares izquierdo/derecho, anillos de carga en vivo, exportación de metadatos del hardware/estuche y de la tarjeta de control de calidad |

Si tus auriculares no responden a los protocolos TigerBuilder, Huilian o HR, probablemente usen un chip económico Jieli o Bluetrum sin protocolo de aplicación complementaria.

![Interfaz de escritorio de AirReps Studio para auriculares TigerBuilder, Huilian y HR](/images/airreps-studio/studio-hero.png)

## Funciones clave de AirReps Studio

### 1. Actualización de firmware personalizado, conexión real a iCloud y restauración de ventanas emergentes de iOS

AirReps Studio te permite **actualizar el firmware de réplicas de AirPods directamente en el navegador**, sin instalar APK de fuentes no confiables ni ejecutar comandos en la terminal:

- **FOTA TigerBuilder / Airoha verificada, con confirmación automática para ambos auriculares:** Todas las compilaciones oficiales y comunitarias incluidas se verifican localmente mediante suma de comprobación SHA-256, se comprueba que coincidan con el chipset de destino y, después de la actualización, se confirman mediante **verificación SHA-256 `0x0431` en los auriculares** antes de confirmar el proceso. Así se mantienen sincronizados los auriculares izquierdo y derecho al reiniciarse.
- **Firmware `ULTRA v1.5.0` incluido con conexión real a Apple iCloud:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Añade **conexión real a Apple iCloud (`MagicPairing CID 0x0030` con AES-SIV, sincronización AWS de los auriculares izquierdo y derecho y rotación BLE RPA)**, **traducción en vivo** (con un iPhone compatible con Apple Intelligence), **tonos AirPods Pro de 48 kHz, con relleno y corte cero, un 15 % más suaves**, **sin siseo en reposo** y la **restauración de la ventana emergente nativa de emparejamiento de iOS**, con la etiqueta de revisión `.v1.5.0` explícita.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Incorpora la misma **conexión real a Apple iCloud (`MagicPairing CID 0x0030`)**, **tonos AirPods Pro de 48 kHz, con relleno y corte cero, un 15 % más suaves** y la etiqueta de revisión `.v1.5.0` explícita a la compilación TigerBuilder Pro 2 insignia.
- **Control de la ventana emergente de iOS y gestión del número de serie con un clic:** ¿Necesitas restaurar o desactivar la tarjeta animada de conexión de iOS en un Pro 3 V7 TB sin tener un teléfono Android? Activa o desactiva la opción de la ventana emergente y restaura el número de serie con un clic directamente en Studio (consulta también nuestra [guía dedicada a la ventana emergente de iOS](/es/articles/airpods-popup-toggle)).
- **Actualización OTA experimental `.up` de Huilian (se recomienda actuar con criterio):** Quienes tengan auriculares Huilian pueden arrastrar un paquete de firmware `.up` de StarFun directamente a la pestaña Firmware. AirReps Studio valida localmente la cabecera `CONFIG`, la tabla de particiones `FIRM`/`OTAP`, CRC-16/CCITT y SHA-256. Luego aplica comprobaciones previas estrictas (ambos auriculares deben estar fuera del estuche y conectados, batería de **≥ 40 % y sin cargar**, y compatibilidad con OTA `C013` confirmada), además de pedir una confirmación explícita de **Se recomienda actuar con criterio** antes de actualizar.

![Actualizador OTA .up experimental de StarFun Huilian en AirReps Studio, con comprobaciones de seguridad previas a la actualización](/images/airreps-studio/huilian-ota.png)

::: warning La actualización OTA de Huilian conlleva más riesgo que la FOTA de TigerBuilder
A diferencia de las actualizaciones TigerBuilder sincronizadas en ambos auriculares, StarFun actualiza los auriculares Huilian **uno por uno y de forma secuencial**: cuando el primero termina y se reinicia, hay que volver a conectarlo y actualizar el segundo con la misma imagen `.up` exacta (a menos que tu firmware admita sincronización de ambos auriculares). Desactiva siempre el multipunto en otros teléfonos, mantén ambos auriculares fuera del estuche y nunca instales un archivo `.up` sin verificar. Lee [Cómo actualizar el firmware de AirPods falsos de forma segura](/es/articles/how-to-update-fake-airpods-firmware) antes de actualizar cualquier chipset.
:::

### 2. Ecualizador paramétrico en vivo de 10 bandas y laboratorio de prueba acústica

De fábrica, muchas réplicas tienen demasiados graves o un sonido algo agudo en los medios altos. AirReps Studio ofrece un **ecualizador paramétrico en vivo de 10 bandas** que escribe directamente en el DSP de hardware de tus auriculares, para que los ajustes de sonido te acompañen al usarlos con iPhone, iPad, Android y Mac:

- **Curva en tiempo real y preajustes seleccionados:** Empieza con **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** o **Warm & Smooth** y luego arrastra cualquiera de las 10 bandas mientras suena la música.
- **Ecualizador de hardware persistente en los 3 chipsets:** Guarda hasta **4 espacios PEQ personalizados en memoria flash** en auriculares TigerBuilder, usa el ecualizador integrado y el ecualizador en vivo de 10 bandas con **guardado/lectura en memoria flash SLEQ v2** (se conserva tras reiniciar) en Huilian, o cambia entre los preajustes del ecualizador integrado en HR.
- **Códigos de ecualización para compartir en Discord en una sola línea:** Exporta cualquier curva de ecualización como una cadena `AIRREPS-EQ1:...` para compartirla en AirReps Discord, o pega el código de otra persona para cargar al instante sus 10 bandas exactas.

Justo debajo del ecualizador encontrarás el **laboratorio de prueba acústica y escucha**, que no requiere dependencias: un estudio Web Audio para probar tanto el ecualizador como el control de calidad del hardware:

- **Comprobación de estéreo y balance (`L`, `L+R`, `R`, `L → C → R`):** Los tonos de estudio con panoramización completa comprueban la orientación izquierda/derecha, el enfoque central y si ambos transductores tienen el mismo volumen.
- **Generador de ruido para aislamiento ANC y sellado:** Genera **rumor de cabina** (ruido marrón con filtro paso bajo y un zumbido de cabina de 95 Hz para probar ANC), **cafetería y calle** (ruido rosa cálido ajustado a las conversaciones del ambiente para probar la transparencia) y **ruido blanco** (para comprobar el sellado de las almohadillas y el siseo).
- **Barrido del transductor de 20 Hz a 20 kHz y frecuencias de referencia:** Recorre todo el rango audible o toca tonos rápidos (**40 Hz** subgraves, **100 Hz** pegada, **1 kHz** voces, **4 kHz** presencia, **10 kHz** aire) para detectar vibraciones o desequilibrios del transductor.
- **Bucle de referencia del ecualizador en vivo:** Escucha **graves**, **medios** y **aire** en un bucle en vivo; la vista previa opcional del ecualizador del navegador se desactiva automáticamente cuando el hardware está conectado para evitar aplicar el ecualizador dos veces.

![Preajustes del ecualizador paramétrico de 10 bandas y laboratorio de prueba acústica y escucha de AirReps Studio](/images/airreps-studio/sound-check-lab.png)

### 3. Compatibilidad total con ANC, audio, asistencia auditiva, gestos y AirPods Max

AirReps Studio `v1.5.0` ofrece todos los controles de bajo nivel de los tres ecosistemas de aplicaciones complementarias, incluidos ajustes que iOS oculta o no sincroniza correctamente en las réplicas:

- **Control de ruido, escenas y controles deslizantes de intensidad:** Alterna entre ANC, transparencia, adaptativo y desactivado en los tres chipsets; elige **escenas ANC de FlyCC (`Traffic / Indoor / Meditation`)** y sensibilidad al viento en TigerBuilder; ajusta **ANC / adaptativo / viento** en Huilian; y configura los **controles deslizantes de intensidad de ANC y transparencia** y la **máscara de ciclo ANC de 4 modos** en HR.
- **Asistencia auditiva y audio inteligente de Huilian:** Activa la **asistencia auditiva 3×3 + controles deslizantes L/R independientes**, la **detección de conversaciones**, el **volumen personalizado** y la **reducción de sonidos fuertes** mediante la negociación LFSR nativa de StarFun.
- **Audio espacial, sensores y controles de AirPods Max:** Calibra/sincroniza el giroscopio de audio espacial, ajusta los **controles deslizantes de sensibilidad de uso L/R** (con restablecimiento al 40 %), activa **Buscar mis auriculares** y configura los **controles de AirPods Max** (dirección de Digital Crown, ciclo del botón ANC y estilo de auriculares) en TigerBuilder.
- **Reasignadores de controles en las varillas, controles de llamadas y extras de HR:** Personaliza la sensibilidad y duración de la pulsación, además del **control de llamadas (finalizar llamada)** en TigerBuilder; reasigna los controles en las varillas mediante el **reasignador según el contexto** en Huilian; y activa o desactiva la **sensibilidad de pulsación por auricular**, el **modo de juego**, la **activación por voz**, la **ventana emergente de iOS**, la **detección de uso**, la **detección de conversaciones** y los **gestos con la cabeza (asentir/negar para aceptar)** en HR.

### 4. Reparación de identidad, anillos de carga en vivo, tarjetas de control de calidad para compartir y laboratorio avanzado

Cada pareja conectada incluye una lectura completa del hardware y un conjunto de herramientas de mantenimiento:

- **Verificación del chipset, el firmware y los metadatos del estuche:** Confirma el silicio exacto, la versión del firmware (incluidas las etiquetas de revisión explícitas `.v1.5.0` de ULTRA) y los metadatos del hardware/estuche HR; es útil justo después de la entrega para verificar que recibiste el modelo exacto que pediste.
- **Reparación del nombre Bluetooth y números de serie de cada auricular:** Corrige los nombres Bluetooth distintos entre el auricular izquierdo y el derecho en todos los registros almacenados en ambos, y revisa o escribe los números de serie del estuche y de los auriculares izquierdo y derecho en compilaciones TigerBuilder y HR.
- **Anillos de carga en vivo y notificaciones de estado:** Consulta en tiempo real los anillos de carga del auricular izquierdo, el derecho y el estuche, así como las notificaciones pasivas de estado, sin interrumpir el audio.
- **Tarjetas de control de calidad para compartir:** Exporta una tarjeta clara de verificación del hardware que resume el chipset, el firmware y el estado, para compartirla en Reddit o Discord cuando solicites una revisión de calidad.
- **Laboratorio avanzado:** Quienes tengan experiencia o desarrollen software disponen de un **inspector NVKEY**, un **volcador de firmware** y una **consola de paquetes en vivo** para diagnósticos detallados.

## Cómo conectar tus auriculares (paso a paso)

AirReps Studio **no requiere instalar ningún software**. Sigue los pasos correspondientes a tu dispositivo.

### En un ordenador (Windows, Mac, Linux) {#on-a-computer-windows-mac-linux}

1. **Empareja los auriculares con el ordenador** en Ajustes del Sistema de macOS, Configuración de Bluetooth de Windows o el administrador Bluetooth de Linux.
2. **Saca ambos auriculares del estuche de carga** para que el izquierdo y el derecho sigan vinculados y activos.
3. **Cierra cualquier aplicación móvil complementaria** (`FlyCC`, `StarFun` o `BullSuper`) en el teléfono: los canales de control Bluetooth RFCOMM solo permiten la conexión de una aplicación a la vez.
4. Abre **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** en **Google Chrome** o **Microsoft Edge** (navegadores de escritorio compatibles con Web Serial Bluetooth RFCOMM y Web Bluetooth).
5. Haz clic en **Conectar auriculares**, selecciona la réplica de AirPods emparejada en la ventana emergente del puerto Bluetooth del navegador y espera unos segundos a que Studio identifique el chipset y cargue los ajustes en vivo. *(En macOS, si usas Huilian o una pareja **AB1562AE** y no aparece RFCOMM, usa **Conectar mediante puente de macOS** o **Conectar mediante BLE (Beta)**.)*

### En Android

1. Abre **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** en **Chrome** en el teléfono.
2. Saca ambos auriculares del estuche y cierra FlyCC o StarFun.
3. Toca **Conectar mediante BLE (Beta)** y selecciona tus auriculares de la lista.

Los auriculares TigerBuilder ofrecen controles en vivo, ANC, ecualizador, la opción de la ventana emergente de iOS y actualizaciones de firmware mediante Bluetooth LE. Una actualización de firmware mediante BLE tarda unos 15–20 minutos, frente a unos 8 minutos en un ordenador. Huilian mediante BLE no se ha probado. Para los auriculares HR (BullSuper), usa un ordenador.

### En iPhone o iPad {#on-iphone-or-ipad}

Studio funciona en iPhone y iPad con el navegador gratuito **[Bluefy](https://apps.apple.com/app/id1492822055)** mediante Bluetooth LE. Safari, Chrome y Firefox en iOS no admiten Web Bluetooth, así que no pueden conectarse.

1. Instala **[Bluefy](https://apps.apple.com/app/id1492822055)** desde App Store.
2. Abre **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** en Bluefy.
3. Saca los auriculares del estuche.
4. En **Ajustes → Bluetooth** de iOS, toca **ⓘ** junto a los auriculares y elige **Desconectar**.
5. Deja cualquier AirPods auténtico dentro de su estuche.
6. En Studio, toca **Conectar mediante BLE (Beta)** y selecciona tus auriculares de la lista. Ignora los altavoces (un altavoz Sonos aparece como «S24 … LE») y otros dispositivos.
7. Si no aparece nada, vuelve a meter los auriculares en el estuche durante 5 segundos, sácalos e inténtalo de nuevo.

Probado con AirPods Pro 3 V7 TB (TigerBuilder): funcionan la conexión, el ecualizador, ANC y los controles. Huilian mediante Bluetooth en iPhone no se ha probado. Para los auriculares HR (BullSuper) y para actualizar el firmware, usa un ordenador con Chrome o Edge.

::: tip ¿Todavía no tienes auriculares a mano? Prueba las herramientas y los simuladores sin conexión
El **ecualizador de 10 bandas**, el **laboratorio de prueba acústica** y el **catálogo de firmware** funcionan en cualquier navegador moderno sin conectar ningún dispositivo. También puedes explorar la interfaz completa ahora mismo con los simuladores de hardware integrados: [demostración de TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [demostración de Huilian](https://studio.airpodsreplicas.com/?demo=huilian) o [demostración de HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Guías relacionadas

- Explora todas las herramientas complementarias para móviles y escritorio en [Aplicaciones útiles](/es/useful-apps).
- ¿Necesitas la aplicación móvil para modelos Airoha? Lee nuestra [guía de la aplicación FlyCC](/es/articles/flycc-app-guide).
- ¿Usas una pareja Huilian en Android o iPhone? Lee nuestra [guía de la aplicación StarFun](/es/articles/starfun-app-guide).
- Consulta las reglas esenciales para evitar dejar los auriculares inutilizables en [Cómo actualizar el firmware de AirPods falsos de forma segura](/es/articles/how-to-update-fake-airpods-firmware).
- ¿Solo necesitas activar o desactivar la tarjeta de conexión de iOS o el número de serie? Consulta [Activar o desactivar la ventana emergente de AirPods en iOS](/es/articles/airpods-popup-toggle).

## Preguntas frecuentes

::: details ¿AirReps Studio es gratuito y de código abierto?
Sí. AirReps Studio es un software 100 % gratuito, de código abierto con licencia MIT y mantenido por la comunidad AirReps en [GitHub](https://github.com/airpodsreplicas/airreps-studio). Todo se ejecuta localmente en el navegador: sin cuentas, sin seguimiento y sin subir archivos de firmware a ningún servidor.
:::

::: details ¿AirReps Studio funciona en Mac, Windows, Linux, Android y iPhone?
Sí. En **Windows, Mac y Linux**, usa **Chrome** o **Edge**: todo funciona, incluida la actualización del firmware. En **Android**, usa **Chrome**: se conecta mediante Bluetooth LE para ajustes, ecualizador y actualizaciones. En **iPhone y iPad**, usa el navegador gratuito **[Bluefy](https://apps.apple.com/app/id1492822055)**: funcionan la conexión, el ecualizador, ANC y los controles (probado con AirPods Pro 3 V7 TB). Safari, Chrome y Firefox en iOS no pueden conectarse. Los auriculares HR (BullSuper) necesitan un ordenador en cualquier plataforma; en iPhone también hay que actualizar el firmware desde un ordenador. El diseñador del ecualizador, el laboratorio de prueba acústica y el catálogo de firmware funcionan en cualquier navegador moderno. Consulta [Compatibilidad con todas las plataformas](#works-on-every-platform).
:::

::: details ¿AirReps Studio sustituye a FlyCC, StarFun y BullSuper?
En escritorio, sí: AirReps Studio `v1.5.0` ofrece compatibilidad total con **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) y **BullSuper** (HR) en una interfaz de navegador unificada, sin instalar APK mediante sideloading. Los ajustes que guardes —incluidas las curvas de ecualización (4 espacios en memoria flash de TB y guardado en memoria flash SLEQ v2 de Huilian), las reasignaciones de controles en las varillas, las escenas/controles deslizantes de ANC, el firmware y el estado de las ventanas emergentes— se guardan directamente en la memoria interna de los auriculares y se mantienen al usarlos con iPhone, iPad, Android y Mac.
:::

::: details ¿AirReps Studio v1.5.0 añade conexión real a Apple iCloud a los modelos TigerBuilder?
Sí. Al instalar el firmware incluido **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) o **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) con AirReps Studio `v1.5.0`, se activa la **conexión real a Apple iCloud (`MagicPairing CID 0x0030`)** con cifrado AES-SIV, sincronización AWS de los auriculares izquierdo y derecho y rotación BLE RPA; además, incluye verificación SHA-256 `0x0431` en los auriculares y tonos AirPods Pro de 48 kHz, con relleno y corte cero, un 15 % más suaves. En Pro 3 V7 TB, `ULTRA v1.5.0` también incluye traducción en vivo (con un iPhone compatible con Apple Intelligence) y restaura la ventana emergente de emparejamiento de iOS.
:::

::: details ¿AirReps Studio puede restaurar la ventana emergente de iOS en AirPods Pro 3 V7 TB?
Sí. En **AirPods Pro 3 V7 TB** (TigerBuilder), AirReps Studio te permite volver a activar la ventana emergente de emparejamiento de iOS y restaurar el número de serie con un solo clic, o instalar el firmware comunitario **`V310.1.865.10.ULTRA.v1.5.0`**, que incluye **conexión real a Apple iCloud**, **traducción en vivo** (en un iPhone compatible con Apple Intelligence), tonos AirPods Pro de 48 kHz un 15 % más suaves y con relleno, ausencia de siseo en reposo y la ventana emergente de iOS restaurada, todo directamente desde Chrome o Edge y sin necesitar un teléfono Android.
:::

::: details ¿Es segura la actualización de firmware Huilian con AirReps Studio?
La actualización OTA `.up` de Huilian está marcada como **Experimental (se recomienda actuar con criterio)** porque el protocolo Huilian de StarFun actualiza un auricular a la vez, de forma secuencial, y conlleva más riesgo de dejar los auriculares inutilizables que la FOTA TigerBuilder de ambos auriculares. AirReps Studio reduce el riesgo al verificar localmente `CONFIG`, las tablas de particiones, CRC-16 y SHA-256, y comprobar que ambos auriculares estén fuera del estuche y tengan al menos un 40 % de batería antes de habilitar el botón de actualización. Aun así, solo debes instalar compilaciones `.up` verificadas para tu modelo exacto y mantener desconectados los dispositivos multipunto.
:::

::: details ¿Por qué AirReps Studio no detecta mis réplicas de AirPods?
En iPhone, usa Bluefy y sigue [los pasos para iPhone](#on-iphone-or-ipad). En un ordenador, primero confirma que estás usando **Chrome o Edge**, que los auriculares **ya están emparejados** en los ajustes Bluetooth del ordenador con **ambos auriculares fuera del estuche**, y que **FlyCC, StarFun o BullSuper estén cerradas** en el teléfono (solo una aplicación puede usar el canal de control Bluetooth a la vez). En macOS con una pareja **AB1562AE**, prueba la alternativa **BLE GATT (Beta)**. Si Studio sigue sin poder comunicarse con los auriculares, es probable que usen un chip económico Jieli o Bluetrum en lugar de silicio TigerBuilder, Huilian o HR.
:::
