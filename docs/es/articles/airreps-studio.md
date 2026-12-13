---
title: 'AirReps Studio: aplicación gratuita para navegador para réplicas de AirPods'
description: 'Usa AirReps Studio v1.5.0 en Chrome o Edge como alternativa gratuita a FlyCC, StarFun y BullSuper en PC y Mac — instala ULTRA v1.5.0 para obtener Apple iCloud Connect real en Pro 3 V7 TB y Pro 2 V5.3 TB, ecualizador de 10 bandas y ANC.'
category: Usar tus réplicas
order: 1
---
# AirReps Studio: la aplicación gratuita de navegador complementaria para réplicas de AirPods

![AirReps Studio — Tus AirReps, totalmente desbloqueados](/images/airreps-studio/banner.png)

::: tip Presentamos AirReps Studio v1.5.0 — Conexión real a Apple iCloud para TigerBuilder, gratis y sin instalaciones
Olvídate de instalar APK de forma externa o de alternar entre distintas aplicaciones para el teléfono. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) se conecta directamente a réplicas de AirPods **TigerBuilder (Airoha)**, **Huilian** y **HR** desde **Chrome o Edge** para escritorio, y ofrece **conexión real a Apple iCloud (`MagicPairing CID 0x0030`)** para **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) y **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), todo localmente en tu navegador y con código abierto en **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Abrir AirReps Studio →</a></p>

> **Respuesta rápida:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) es una aplicación web complementaria gratuita y de código abierto para **Mac, Windows y Linux** (Chrome o Edge) que ofrece **todas las funciones** de **FlyCC** (TigerBuilder), **StarFun** (Huilian) y **BullSuper** (HR), sin necesidad de instalar nada. En **`v1.5.0`**, incorpora **conexión real a Apple iCloud (`MagicPairing CID 0x0030` con AES-SIV, sincronización AWS de los auriculares izquierdo y derecho y rotación BLE RPA)** para **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) y **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **verificación SHA-256 `0x0431` en los auriculares**, **tonos de AirPods Pro a 48 kHz con relleno, corte cero y un 15 % más suaves**, **etiquetas de revisión explícitas `.v1.5.0`** y una opción de respaldo **BLE GATT (Beta)** para macOS AB1562AE. También ofrece **ecualizador en vivo persistente de 10 bandas**, el **laboratorio de prueba acústica**, escenas y controles deslizantes de intensidad ANC, asistencia auditiva 3×3, controles de AirPods Max, reasignación de controles del bastón, gestos con la cabeza, anillos de carga en vivo y restauración de la ventana emergente de iOS y del número de serie con un solo clic.

Durante años, ajustar réplicas de AirPods implicaba alternar entre utilidades móviles de código cerrado —FlyCC para TigerBuilder, StarFun para Huilian, BullSuper para HR— y necesitar un dispositivo Android para ciertos ajustes de firmware o para corregir la ventana emergente. **AirReps Studio** reúne los tres ecosistemas de chipsets en un solo estudio web de escritorio rápido y transparente que se comunica directamente con tus auriculares emparejados mediante Web Serial Bluetooth RFCOMM (además de una opción de respaldo **BLE GATT (Beta)** para macOS AB1562AE). No se carga nada a ningún servidor; cada trama de protocolo, comprobación SHA-256 `0x0431` del firmware en los auriculares y prueba de audio se ejecuta localmente en tu navegador.

<CommunityCta variant="apps" />

## Novedades de AirReps Studio v1.5.0

- **Conexión real a Apple iCloud (`MagicPairing CID 0x0030`):** Tanto **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) como **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) ahora admiten MagicPairing auténtico de Apple con **cifrado AES-SIV**, **sincronización de claves AWS entre los auriculares izquierdo y derecho** y **rotación BLE RPA**. Esto permite cambiar de forma fluida la conexión de iCloud entre iPhone, iPad y Mac, sin perder la conexión Bluetooth multipunto de 3 dispositivos.
- **Verificación SHA-256 `0x0431` en los auriculares:** Verifica la partición de firmware escrita directamente en el silicio de los auriculares mediante SHA-256 RACE `0x0431` antes de confirmar el reinicio.
- **Tonos de AirPods Pro a 48 kHz con relleno, corte cero y un 15 % más suaves:** El firmware `ULTRA v1.5.0` incluido usa tonos de 48 kHz con relleno y corte cero, un 15 % más suaves, para evitar que se recorten o interrumpan bruscamente.
- **Etiquetas de revisión explícitas `.v1.5.0`:** Las versiones ULTRA incluidas tienen sufijos de versión `.v1.5.0` claros (`V310.1.865.10.ULTRA.v1.5.0` y `V310.1.705.59.ULTRA.v1.5.0`), para que puedas comprobar de un vistazo qué revisión está instalada en tus auriculares.
- **Opción de respaldo BLE GATT (Beta) para macOS AB1562AE:** Se conecta a modelos Airoha AB1562AE (como AirPods Pro 2 V5.2 TB o AirPods Max V3 TB) mediante Web Bluetooth BLE GATT cuando macOS no expone RFCOMM serial.

## Chipsets compatibles y aplicaciones complementarias que reemplaza

AirReps Studio detecta automáticamente el protocolo de chipset que usan tus auriculares, por lo que es una verdadera **alternativa a FlyCC para PC y Mac**, una **alternativa web a StarFun** y un **reemplazo de HR BullSuper**:

| Familia de chipsets | Aplicación móvil reemplazada | Modelos de réplica de ejemplo | Protocolo | Funciones destacadas de AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/es/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY por SPP (+ opción de respaldo BLE GATT Beta en macOS AB1562AE) | FOTA de ambos auriculares con confirmación automática y verificación SHA-256 `0x0431` en los auriculares, firmware **`ULTRA v1.5.0`** (**conexión real a Apple iCloud `MagicPairing CID 0x0030`** en Pro 3 V7 TB y Pro 2 V5.3 TB, Live Translation, restauración de la ventana emergente y tonos de 48 kHz con relleno un 15 % más suaves), restauración de la ventana emergente de iOS y del número de serie con un clic, PEQ en vivo de 10 bandas (4 ranuras de memoria flash), ANC y escenas ANC de FlyCC (`Traffic / Indoor / Meditation`), sensibilidad al viento, calibración/sincronización del giroscopio espacial, Call Control (End Call), controles deslizantes de sensibilidad intraauricular izquierda/derecha (con restablecimiento al 40 %), sensibilidad y duración de pulsación, controles de AirPods Max (Digital Crown, ciclo del botón ANC, Headset Style), Find My Buds, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/es/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | LFSR StarFun `0xC0` + OTA `55 AA` | Protocolo de enlace LFSR, ANC / Adaptive / Wind, Conversation Awareness, Personalized Volume, Loud Sound Reduction, Spatial Audio, asistencia auditiva 3×3 + controles deslizantes independientes izquierda/derecha, ecualizador integrado y en vivo de 10 bandas + **guardado/lectura en memoria flash SLEQ v2** (se conserva tras reiniciar), reasignación contextual de controles del bastón, anillos de carga en vivo y actualizaciones de estado, actualización OTA experimental `.up` *(se recomienda discreción)* |
| **HR** (versiones BullSuper Airoha) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, unidades HR antiguas | BullSuper AT por SPP `0x1101` | Compatibilidad completa con AT por SPP: ANC / Off / Transparency / Adaptive, controles deslizantes de intensidad ANC y Transparency, preajustes de ecualizador integrados, reasignación de controles del bastón + máscara de ciclo ANC de 4 modos, sensibilidad de pulsación por auricular, Game Mode, Voice Wake, iOS Popup, In-Ear, Conversation Awareness, Head Gestures (aceptar con un gesto de asentimiento o negación), escritura de números de serie del estuche, auricular izquierdo y derecho, anillos de carga en vivo, metadatos de hardware/estuche y exportación de tarjeta QC |

Si tus auriculares no responden a los protocolos TigerBuilder, Huilian o HR, probablemente usen un chipset Jieli o Bluetrum económico que no dispone de protocolo para aplicaciones complementarias.

![Interfaz de escritorio de AirReps Studio para auriculares TigerBuilder, Huilian y HR](/images/airreps-studio/studio-hero.png)

## Funciones principales de AirReps Studio

### 1. Instalación de firmware personalizado, conexión real a iCloud y restauración de la ventana emergente de iOS

AirReps Studio te permite **actualizar el firmware de réplicas de AirPods directamente desde el navegador**, sin instalar APK no confiables ni ejecutar comandos en la terminal:

- **FOTA verificada de ambos auriculares TigerBuilder / Airoha con confirmación automática:** Todas las versiones oficiales y comunitarias incluidas se verifican localmente mediante suma de comprobación SHA-256, se comprueba su compatibilidad con el chipset de destino y, antes de confirmar la actualización, se verifican tras la instalación con **SHA-256 `0x0431` en los auriculares**. Así se mantienen sincronizados el auricular izquierdo y el derecho al reiniciar.
- **Firmware `ULTRA v1.5.0` incluido con conexión real a Apple iCloud:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Añade **conexión real a Apple iCloud (`MagicPairing CID 0x0030` con AES-SIV, sincronización AWS de los auriculares izquierdo y derecho y rotación BLE RPA)**, **Live Translation** (con un iPhone compatible con Apple Intelligence), **tonos de AirPods Pro a 48 kHz con relleno, corte cero y un 15 % más suaves**, **cero siseo en reposo** y **restauración de la ventana emergente nativa de emparejamiento de iOS**, con una etiqueta de revisión `.v1.5.0` explícita.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Incorpora la misma **conexión real a Apple iCloud (`MagicPairing CID 0x0030`)**, **tonos de AirPods Pro a 48 kHz con relleno, corte cero y un 15 % más suaves** y etiqueta de revisión `.v1.5.0` explícita en la versión estrella TigerBuilder para Pro 2.
- **Interruptor de la ventana emergente de iOS y gestión del número de serie con un clic:** ¿Necesitas restaurar o desactivar la tarjeta animada de conexión de iOS en unos Pro 3 V7 TB, pero no tienes un teléfono Android? Activa la opción de la ventana emergente y restaura tu número de serie con un clic directamente desde Studio (consulta también nuestra [guía de la ventana emergente de iOS](/es/articles/airpods-popup-toggle)).
- **Actualización OTA experimental `.up` de Huilian (se recomienda discreción):** Quienes tengan Huilian pueden soltar un paquete de firmware StarFun `.up` directamente en la pestaña Firmware. AirReps Studio valida localmente el encabezado `CONFIG`, la tabla de particiones `FIRM`/`OTAP`, CRC-16/CCITT y SHA-256; después aplica comprobaciones previas estrictas (ambos auriculares fuera del estuche y conectados, batería **≥ 40 % y sin estar cargándose**, y compatibilidad con OTA `C013` confirmada) y solicita una confirmación explícita de **se recomienda discreción** antes de iniciar la instalación.

![Instalador experimental de firmware OTA .up de StarFun Huilian en AirReps Studio, con comprobaciones de seguridad previas](/images/airreps-studio/huilian-ota.png)

::: warning La instalación OTA de Huilian conlleva más riesgo que la FOTA de TigerBuilder
A diferencia de las actualizaciones sincronizadas de TigerBuilder, StarFun instala el firmware en los auriculares Huilian **de uno en uno y en secuencia**: cuando el primero termine y se reinicie, vuelve a conectarte e instala en el segundo el mismo archivo `.up` exacto (salvo que tu firmware admita sincronización dual). Desactiva siempre el multipunto en otros teléfonos, mantén ambos auriculares fuera del estuche y nunca instales un archivo `.up` que no hayas verificado. Lee [Cómo actualizar el firmware de los AirPods falsos de forma segura](/es/articles/how-to-update-fake-airpods-firmware) antes de actualizar cualquier chipset.
:::

### 2. Ecualizador paramétrico en vivo de 10 bandas y laboratorio de prueba acústica

De fábrica, muchas réplicas tienden a tener demasiados graves o agudos algo ásperos en los medios altos. AirReps Studio te ofrece un **ecualizador paramétrico de 10 bandas** en tiempo real que escribe directamente en el DSP de hardware de los auriculares, para que tus ajustes te acompañen al usarlos con iPhone, iPad, Android y Mac:

- **Curva en tiempo real y preajustes seleccionados:** Empieza con **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** o **Warm & Smooth** y, mientras escuchas música, ajusta en vivo cualquiera de las 10 bandas.
- **Ecualización de hardware persistente en los 3 chipsets:** Guarda hasta **4 ranuras de memoria flash PEQ personalizadas** en auriculares TigerBuilder; usa el ecualizador integrado y el ecualizador en vivo de 10 bandas con **guardado/lectura en memoria flash SLEQ v2** (se conserva tras reiniciar) en Huilian, o cambia entre los preajustes de ecualizador integrados en HR.
- **Códigos de Discord para compartir con una sola línea:** Exporta cualquier curva de ecualización como una cadena `AIRREPS-EQ1:...` para compartirla en AirReps Discord, o pega el código de otra persona para cargar al instante sus 10 bandas exactas.

Justo debajo del ecualizador se encuentra el **laboratorio de prueba acústica y audición**, sin dependencias: un estudio Web Audio para probar tanto tu ecualización como el control de calidad de tu hardware:

- **Prueba de estéreo y balance (`L`, `L+R`, `R`, `L → C → R`):** Los tonos de estudio panoramizados al máximo verifican la orientación izquierda/derecha, el enfoque central y si ambos transductores tienen el mismo volumen.
- **Generador de ruido para aislamiento ANC y sellado:** Genera **rumble de cabina** (ruido marrón con filtro de paso bajo y un zumbido de cabina de 95 Hz para probar ANC), **cafetería y calle** (ruido rosa cálido adaptado al habla ambiental para probar Transparency) y **ruido blanco** (para comprobar el sellado de las almohadillas y el siseo).
- **Barrido de transductores de 20 Hz a 20 kHz y frecuencias de referencia:** Recorre todo el rango audible o reproduce tonos rápidos (**40 Hz** subgraves, **100 Hz** pegada, **1 kHz** voz, **4 kHz** presencia, **10 kHz** aire) para detectar vibraciones o desequilibrios en los transductores.
- **Reproducción de referencia con ecualización en vivo:** Escucha **graves**, **medios** y **aire** en una reproducción en vivo; la vista previa opcional del ecualizador del navegador se desactiva automáticamente cuando el hardware está conectado para evitar aplicar la ecualización dos veces.

![Preajustes del ecualizador paramétrico de 10 bandas y laboratorio de pruebas y audición acústica de AirReps Studio](/images/airreps-studio/sound-check-lab.png)

### 3. Compatibilidad completa con ANC, audio, asistencia auditiva, gestos y AirPods Max

AirReps Studio `v1.5.0` expone todos los controles de bajo nivel de los tres ecosistemas complementarios, incluidos los ajustes que iOS oculta o no sincroniza en las réplicas:

- **Control de ruido, escenas y controles deslizantes de intensidad:** Cambia entre ANC, Transparency, Adaptive y Off en los tres chipsets; elige las **escenas ANC de FlyCC (`Traffic / Indoor / Meditation`)** y la sensibilidad al viento en TigerBuilder; ajusta **ANC / Adaptive / Wind** en Huilian; y configura los **controles deslizantes de intensidad ANC y Transparency** y una **máscara de ciclo ANC de 4 modos** en HR.
- **Asistencia auditiva y audio inteligente de Huilian:** Desbloquea **asistencia auditiva 3×3 + controles deslizantes independientes izquierda/derecha**, **Conversation Awareness**, **Personalized Volume** y **Loud Sound Reduction** mediante el protocolo nativo de enlace LFSR de StarFun.
- **Audio espacial, sensores y controles de AirPods Max:** Calibra/sincroniza el giroscopio de audio espacial, ajusta los **controles deslizantes de sensibilidad intraauricular izquierda/derecha** (con restablecimiento al 40 %), activa **Find My Buds** y configura los **controles de AirPods Max** (dirección de Digital Crown, ciclo del botón ANC y Headset Style) en TigerBuilder.
- **Reasignación de controles del bastón, controles de llamada y extras de HR:** Personaliza la sensibilidad y la duración de pulsación, además de **Call Control (End Call)** en TigerBuilder; reasigna controles con la **función contextual de reasignación del bastón** en Huilian; y activa o desactiva en HR la **sensibilidad de pulsación por auricular**, **Game Mode**, **Voice Wake**, **iOS Popup**, **In-Ear**, **Conversation Awareness** y **Head Gestures (aceptar con un gesto de asentimiento o negación)**.

### 4. Reparación de identidad, anillos de carga en vivo, tarjetas QC para compartir y Advanced Lab

Cada par conectado ofrece una lectura completa del hardware y un conjunto de herramientas de mantenimiento:

- **Verifica el chipset, el firmware y los metadatos del estuche:** Comprueba al instante el silicio exacto, la versión de firmware (incluidas las etiquetas explícitas de revisión ULTRA `.v1.5.0`) y los metadatos de hardware y estuche HR. Es útil justo después de la entrega para verificar que recibiste el modelo exacto que pediste.
- **Reparación del nombre Bluetooth por auricular y números de serie:** Corrige los nombres Bluetooth izquierdo/derecho que no coinciden en todos los registros guardados en ambos auriculares y consulta o escribe los números de serie del estuche y de los auriculares izquierdo y derecho en versiones TigerBuilder y HR.
- **Anillos de carga en vivo y actualizaciones de estado:** Consulta en tiempo real los anillos de carga del auricular izquierdo, el derecho y el estuche, así como las actualizaciones de estado pasivas, sin interrumpir el audio.
- **Tarjetas QC para compartir:** Exporta una tarjeta clara de verificación de hardware que resume el chipset, el firmware y el estado, para compartirla en Reddit o Discord al solicitar comprobaciones de calidad.
- **Advanced Lab:** Los usuarios avanzados y desarrolladores disponen de un **inspector NVKEY**, un **volcador de firmware** y una **consola de paquetes en vivo** para diagnósticos detallados.

## Cómo conectar tus auriculares (paso a paso)

AirReps Studio **no requiere instalar ningún software** en macOS, Windows ni Linux:

1. **Empareja tus auriculares con el ordenador** desde Ajustes del Sistema en macOS, Configuración de Bluetooth en Windows o el administrador de Bluetooth de Linux.
2. **Saca ambos auriculares del estuche de carga** para que permanezcan vinculados y activos.
3. **Cierra todas las aplicaciones complementarias para móviles** (`FlyCC`, `StarFun` o `BullSuper`) del teléfono. Los canales de control Bluetooth RFCOMM solo permiten la conexión de una aplicación a la vez.
4. Abre **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** en **Google Chrome** o **Microsoft Edge** (navegadores de escritorio compatibles con Web Serial Bluetooth RFCOMM y Web Bluetooth).
5. Haz clic en **Conectar auriculares**, selecciona la réplica de AirPods emparejada en la solicitud de puerto Bluetooth del navegador y espera unos segundos mientras Studio identifica el chipset y carga los ajustes en vivo. *(En macOS, si usas un par Huilian o **AB1562AE** y no aparece RFCOMM, selecciona **Connect via macOS Bridge** o **Connect via BLE (Beta)**.)*

### Usar AirReps Studio en Android o iPhone (sin ordenador)

- **Android (Chrome, Edge o Brave):** Abre **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** directamente en tu teléfono Android, saca ambos auriculares del estuche (cierra FlyCC / StarFun primero) y toca **Connect via BLE (Beta)**. Los auriculares TigerBuilder admiten controles en vivo, ANC, ecualizador de 10 bandas, ventana emergente, Pro Live Tuning y actualizaciones de firmware por BLE *(~15–20 min por BLE frente a ~8 min en escritorio)*; Huilian admite controles y ajustes por BLE.
- **iPhone / iPad (mediante Bluefy — experimental):** Apple bloquea Web Bluetooth en Safari y en todos los navegadores estándar de iOS. Si no tienes ordenador, instala gratis **[Bluefy – Web BLE Browser](https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055)** desde App Store, abre `studio.airpodsreplicas.com` en Bluefy y toca **Connect via BLE (Beta)**. Mantén la pantalla activa durante la instalación; Chrome/Edge en escritorio sigue siendo la opción más rápida y fiable cuando está disponible.

::: tip ¿Aún no tienes auriculares a mano? Prueba las herramientas y los simuladores sin conexión
El **ecualizador de 10 bandas**, el **laboratorio de prueba acústica** y el **catálogo de firmware** funcionan en cualquier navegador moderno sin necesidad de conectar hardware. También puedes explorar ahora mismo toda la interfaz con los simuladores de hardware integrados: [demostración de TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [demostración de Huilian](https://studio.airpodsreplicas.com/?demo=huilian) o [demostración de HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Guías relacionadas

- Explora todas las herramientas complementarias para móviles y escritorio en [Aplicaciones útiles](/es/useful-apps).
- ¿Necesitas la aplicación móvil para modelos Airoha? Lee nuestra [guía de la aplicación FlyCC](/es/articles/flycc-app-guide).
- ¿Usas un par Huilian en Android o iPhone? Lee nuestra [guía de la aplicación StarFun](/es/articles/starfun-app-guide).
- Consulta las reglas esenciales para evitar inutilizar tus auriculares en [Cómo actualizar el firmware de los AirPods falsos de forma segura](/es/articles/how-to-update-fake-airpods-firmware).
- ¿Solo necesitas activar o desactivar la tarjeta de conexión de iOS o cambiar el número de serie? Consulta [Activar o desactivar la ventana emergente de AirPods en iOS](/es/articles/airpods-popup-toggle).

## Preguntas frecuentes

::: details ¿AirReps Studio es gratuito y de código abierto?
Sí. AirReps Studio es un software gratuito y de código abierto con licencia MIT, mantenido por la comunidad AirReps en [GitHub](https://github.com/airpodsreplicas/airreps-studio). Todo se ejecuta localmente en tu navegador: no hay cuentas, seguimiento ni archivos de firmware que se suban a ningún servidor.
:::

::: details ¿AirReps Studio funciona en Mac, Windows, Linux, Android y iPhone?
Sí. En **macOS, Windows y Linux**, AirReps Studio funciona en **Google Chrome**, **Microsoft Edge** o **Brave** para escritorio (Web Serial Bluetooth RFCOMM y, de forma opcional, macOS Bridge para Huilian / AB1562AE). En **Android**, funciona directamente en **Chrome, Edge o Brave** mediante **Web Bluetooth (BLE)** para TigerBuilder y Huilian (incluida la instalación de firmware por BLE en TigerBuilder). En **iPhone / iPad**, Apple bloquea Web Bluetooth en Safari, pero puedes abrir de forma experimental `studio.airpodsreplicas.com` en el navegador gratuito **[Bluefy – Web BLE Browser](https://apps.apple.com/app/bluefy-web-ble-browser/id1492822055)** desde App Store si no tienes ordenador. Las herramientas sin conexión (diseñador de ecualización, laboratorio de prueba acústica y catálogo de firmware) funcionan en cualquier navegador moderno.
:::

::: details ¿AirReps Studio reemplaza a FlyCC, StarFun y BullSuper?
En escritorio, sí: AirReps Studio `v1.5.0` ofrece compatibilidad completa con **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) y **BullSuper** (HR) en una sola interfaz de navegador, sin instalar APK de forma externa. Todos los ajustes que guardes —incluidas las curvas de ecualización (4 ranuras de memoria flash TB y guardado en memoria flash Huilian SLEQ v2), la reasignación de controles del bastón, las escenas/controles deslizantes ANC, el firmware y el estado de la ventana emergente— se almacenan directamente en la memoria interna de los auriculares y se conservan al usarlos con iPhone, iPad, Android y Mac.
:::

::: details ¿AirReps Studio v1.5.0 añade conexión real a Apple iCloud a los modelos TigerBuilder?
Sí. Al instalar el firmware incluido **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) o **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) desde AirReps Studio `v1.5.0`, se activa la **conexión real a Apple iCloud (`MagicPairing CID 0x0030`)** con cifrado AES-SIV, sincronización AWS de los auriculares izquierdo y derecho y rotación BLE RPA, además de la verificación SHA-256 `0x0431` en los auriculares y tonos de AirPods Pro a 48 kHz con relleno, corte cero y un 15 % más suaves. En los Pro 3 V7 TB, `ULTRA v1.5.0` también incluye Live Translation (con un iPhone compatible con Apple Intelligence) y restaura la ventana emergente de emparejamiento de iOS.
:::

::: details ¿AirReps Studio puede restaurar la ventana emergente de iOS en los AirPods Pro 3 V7 TB?
Sí. En los **AirPods Pro 3 V7 TB** (TigerBuilder), AirReps Studio te permite volver a activar la ventana emergente de emparejamiento de iOS y restaurar tu número de serie con un clic, o instalar el firmware comunitario **`V310.1.865.10.ULTRA.v1.5.0`**, con **conexión real a Apple iCloud**, **Live Translation** (en un iPhone compatible con Apple Intelligence), tonos de AirPods Pro a 48 kHz con relleno un 15 % más suaves, cero siseo en reposo y la ventana emergente de iOS restaurada, todo directamente desde Chrome o Edge y sin necesidad de un teléfono Android.
:::

::: details ¿Es seguro instalar firmware Huilian desde AirReps Studio?
La instalación OTA `.up` de Huilian se etiqueta como **Experimental (se recomienda discreción)** porque el protocolo Huilian de StarFun instala el firmware en un auricular a la vez, en secuencia, y conlleva un riesgo mayor de dejar los auriculares inutilizables que la FOTA de ambos auriculares TigerBuilder. AirReps Studio reduce el riesgo al verificar localmente `CONFIG`, las tablas de particiones, CRC-16 y SHA-256, y comprobar que ambos auriculares están fuera del estuche y tienen al menos un 40 % de batería antes de activar el botón de instalación. Aun así, solo debes instalar versiones `.up` verificadas para tu modelo exacto y mantener desconectado el multipunto.
:::

::: details ¿Por qué AirReps Studio no detecta mis réplicas de AirPods?
Primero, confirma que estás usando **Chrome o Edge** de escritorio, que tus auriculares **ya están emparejados** en la configuración Bluetooth del ordenador, que **ambos auriculares están fuera del estuche** y que has **cerrado FlyCC, StarFun o BullSuper** en el teléfono (solo una aplicación puede ocupar el canal de control Bluetooth). En macOS, si tienes un par **AB1562AE**, prueba la opción de respaldo **BLE GATT (Beta)**. Si Studio aún no puede comunicarse con los auriculares, es probable que tu par use un chipset Jieli o Bluetrum económico en lugar de silicio TigerBuilder, Huilian o HR.
:::
