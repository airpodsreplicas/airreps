---
title: "Activar o desactivar la ventana emergente de iOS o cambiar el número de serie"
description: "La ventana emergente de emparejamiento de iOS es un indicador de firmware en los Pro 3 V7 TB. Restaura ambos en un clic con AirReps Studio (o flashea firmware ULTRA), o usa FlyCC / la herramienta CLI."
category: "Usar tus réplicas"
order: 18
---

# Activar o desactivar la ventana emergente de iOS (o cambiar el número de serie)

::: tip La opción más sencilla: usa AirReps Studio en Chrome o Edge
No necesitas un teléfono Android ni comandos de terminal: **[AirReps Studio](https://studio.airpodsreplicas.com)** restaura tanto la ventana emergente de iOS como el número de serie en un solo clic directamente desde Chrome o Edge en tu ordenador — e incluye el firmware comunitario **`V310.1.865.10.ULTRA`** (traducción en directo, sonidos de AirPods Pro de 48 kHz y ventana emergente restaurada) además de paridad completa `v1.1.0` con FlyCC, StarFun y BullSuper. **[Abrir AirReps Studio →](https://studio.airpodsreplicas.com)**
:::

La animación emergente «AirPods conectados» en iPhone es real en la mayoría de las réplicas, pero no es del gusto de todo el mundo. Algunas personas prefieren quitarla (llama la atención o aparece constantemente en un dispositivo donde no la quieren). Otras la perdieron tras una actualización de firmware con FlyCC, recibieron un par sin ella o se quedaron sin ella porque el dueño anterior la desactivó y no saben cómo recuperarla. La buena noticia: **es solo un ajuste de firmware que puedes cambiar**, y funciona en ambos sentidos.

::: info Qué modelos cubre esta guía
Esta página trata sobre los **AirPods Pro 3 V7 TB** (firmware TigerBuilder / YFY). En este modelo, el interruptor de la ventana emergente es un indicador del firmware. Otros modelos de réplicas lo exponen de otra manera o no lo incluyen — no des por hecho que el mismo interruptor o herramienta funcione en ellos.
:::

> **Respuesta rápida:** La ventana emergente es un indicador guardado en el firmware de los auriculares (ajuste `id 3`), no un ajuste del teléfono ni de la app. La forma más rápida de restaurarla o activarla/desactivarla — y restaurar tu número de serie — es en un solo clic dentro de **[AirReps Studio](https://studio.airpodsreplicas.com)** en Chrome o Edge (que también incluye el firmware `V310.1.865.10.ULTRA` con traducción en directo, ventana emergente restaurada y sonidos de AirPods Pro de 48 kHz). Como alternativa, usa el interruptor **«Popup Off»** en [FlyCC](/es/useful-apps#tigerbuilder) en Android, o la herramienta CLI gratuita [airreps-popup](#no-android-a-free-mac-or-pc-tool) en Mac o Windows. El cambio se guarda en los auriculares y se mantiene en cualquier teléfono, incluido el iPhone.

Como el indicador vive en los auriculares, solo tienes que cambiarlo una vez desde cualquier dispositivo y luego usar los auriculares en iOS con normalidad. No hace falta cambiarlo en cada teléfono.

::: warning Esto no es permanente
Una actualización de firmware oficial en FlyCC puede restablecer el ajuste de la ventana emergente (y el número de serie), así que tendrás que volver a aplicarlo después de actualizar. Restaura ambos en un clic en **[AirReps Studio](https://studio.airpodsreplicas.com)** (o flashea allí `V310.1.865.10.ULTRA` para que la ventana emergente venga restaurada de fábrica), o vuelve a aplicarlo con el interruptor **«Popup Off»** en [FlyCC](/es/useful-apps#tigerbuilder) en Android / la [herramienta CLI gratuita para Mac/Windows](#no-android-a-free-mac-or-pc-tool) de abajo.
:::

## Activarlo o desactivarlo en FlyCC

FlyCC es la aplicación complementaria de TigerBuilder/Airoha; en este chipset expone directamente el interruptor de la ventana emergente. Descarga el APK de Android desde [Aplicaciones útiles](/es/useful-apps#tigerbuilder) si aún no lo tienes; la [guía de FlyCC](/es/articles/flycc-app-guide) explica cómo instalarlo.

1. Abre **FlyCC** y conecta tus auriculares (fuera del estuche, con la tapa abierta).
2. En la página del dispositivo, desplázate hasta el final.
3. Busca **«Popup Off»**.
   - **Actívalo** para ocultar la ventana emergente de iOS.
   - **Desactívalo** para que vuelva a aparecer.

Eso es todo. Los auriculares conservan el ajuste al desconectarlos.

> **Consejo:** No lo confundas con **«Flycc popup»** — ese interruptor solo controla la tarjeta emergente *propia* de FlyCC dentro de la app, no la ventana emergente de iOS.

### «No veo el interruptor Popup Off»

Hay tres motivos posibles, por orden:

- **No estás conectado a los auriculares.** La fila permanece oculta hasta que haya un dispositivo conectado en FlyCC.
- **Estás mirando el interruptor equivocado.** «Flycc popup» no es el correcto; sigue bajando hasta «Popup Off».
- **Tu versión de FlyCC es antigua.** Actualízala a la compilación actual desde la página de [Aplicaciones útiles](/es/useful-apps).

## ¿No tienes Android? Una herramienta gratuita para Mac o PC {#no-android-a-free-mac-or-pc-tool}

El interruptor está en FlyCC para Android, pero no todo el mundo tiene un teléfono Android. La herramienta comunitaria **airreps-popup** hace exactamente lo mismo desde un **Mac o PC con Windows** por Bluetooth:

- `off` — desactiva la ventana emergente.
- `on` — vuelve a activarla.
- `status` — consulta el estado actual sin cambiar nada.

Actúa sobre el mismo indicador del firmware, así que el resultado es idéntico al del interruptor de FlyCC y se mantiene en tu iPhone.

### Cómo ejecutarla

Empareja primero los auriculares con tu ordenador, **fuera del estuche**. Luego pega el comando de una línea para tu sistema operativo en una terminal y elige una opción del menú:

**macOS (Terminal):**

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash
```

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.ps1 | iex
```

Instala todo lo necesario, incluido Python, de forma automática. En el menú elige **1** para desactivar la ventana emergente o **2** para volver a activarla. Mostrará tus auriculares emparejados para que elijas los tuyos.

Puedes saltarte el menú pasando un comando directo:

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash -s -- off
```

En Windows, define primero el comando y luego pega la línea: `$env:AIRREPS_POPUP_CMD='off'`.

La descarga y las instrucciones completas están en el repositorio del proyecto: **[airreps-popup en GitHub](https://github.com/airpodsreplicas/airreps-popup)**.

## Cambiar el número de serie

El número de serie (el que aparece en Ajustes → General → Información y en los ajustes de Bluetooth) es el mismo tipo de dato del firmware que la ventana emergente, y se cambia con la misma herramienta. Al igual que la ventana emergente, una actualización de firmware lo borra y hay que volver a añadirlo.

Mostrar el número de serie actual:

```sh
airreps-popup serial
```

Establecer uno nuevo (el formato habitual de AirPods son 10 caracteres ASCII, máximo 30):

```sh
airreps-popup serial QXNRHHYXP6
```

Se escribe en ambos auriculares y se verifica leyéndolo de vuelta. El nuevo valor aparece al volver a conectar o emparejar los auriculares. Ten en cuenta que los números de serie individuales izquierdo/derecho vienen grabados de fábrica en cada unidad y no cambian.

## Aspectos que conviene saber

- **Es reversible.** Si ocultas la ventana emergente y cambias de opinión, ejecuta `on` (o vuelve a cambiar el interruptor en FlyCC). No es permanente.
- **Se aplica a los auriculares, no a un solo teléfono.** Una vez configurado, se mantiene en iPhone, Mac y cualquier otro teléfono — hasta que una actualización de firmware lo restablezca y tengas que volver a aplicarlo.
- **Solo una app a la vez.** El canal de control es exclusivo — desconecta FlyCC antes de usar la herramienta de PC, y viceversa.
- **No todos los modelos lo tienen.** Es un indicador específico de los **Pro 3 V7 TB** (firmware YFY). Los clones económicos Jieli no lo exponen y otros chipsets Airoha usan otra distribución de ajustes — la herramienta de PC lo comprueba y rechaza escribir si la unidad no responde al canal YFY.

## Preguntas frecuentes

::: details ¿Quitar la ventana emergente impide que los auriculares funcionen en iPhone?
No. Solo elimina la animación de conexión. El emparejamiento, el audio, la ANC, los controles y la batería funcionan exactamente igual.
:::

::: details ¿La ventana emergente viene activada por defecto?
Por lo general, sí. Esto sirve sobre todo para quienes quieren quitarla o heredaron un par con la función desactivada.
:::

::: details ¿Puedo seguir emparejándolos normalmente después de desactivarla?
Sí. Emparéjalos desde los ajustes de Bluetooth como cualquier auricular; simplemente ya no mostrarán la tarjeta animada.
:::

::: details ¿Una actualización de firmware lo restablece?
Flashear el firmware puede restablecer los ajustes. Comprueba con `status` (o en FlyCC / AirReps Studio) después de actualizar y vuelve a configurarlo si hace falta.
:::
