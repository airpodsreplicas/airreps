---
title: "AirReps Studio: App grátis no navegador para réplicas de AirPods"
description: "Use o AirReps Studio v1.5.0 no Chrome ou Edge como alternativa grátis ao FlyCC, StarFun e BullSuper no PC e Mac — instale ULTRA v1.5.0 para Apple iCloud Connect real no Pro 3 V7 TB e Pro 2 V5.3 TB, EQ de 10 bandas e ANC."
category: "Usando suas réplicas"
order: 1
---

# AirReps Studio: O aplicativo de navegador gratuito para réplicas de AirPods

![AirReps Studio — Seus AirReps totalmente desbloqueados](/images/airreps-studio/banner.png)

::: tip Abrir AirReps Studio v1.5.0 — Apple iCloud Connect real para TigerBuilder, grátis e sem instalação
Esqueça instalar APKs manualmente ou alternar entre vários aplicativos no celular. O **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) conecta-se diretamente a réplicas de AirPods **TigerBuilder (Airoha)**, **Huilian** e **HR** no **Chrome ou Edge** do computador — levando **Apple iCloud Connect real (`MagicPairing CID 0x0030`)** aos **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) e **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), 100% local no navegador e com código aberto no **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Abrir AirReps Studio →</a></p>

> **Resposta rápida:** O **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) é um app web gratuito e open-source para **Mac, Windows e Linux** (Chrome ou Edge) que entrega **paridade completa de recursos** com **FlyCC** (TigerBuilder), **StarFun** (Huilian) e **BullSuper** (HR) — sem instalar nada. Na **`v1.5.0`**, ele introduz **Apple iCloud Connect real (`MagicPairing CID 0x0030` com criptografia AES-SIV, sincronização AWS entre fones E/D e rotação BLE RPA)** para **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) e **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **verificação SHA-256 `0x0431` nos próprios fones**, **sons dos AirPods Pro de 48 kHz com preenchimento sem cortes e 15% mais suaves**, **tags de revisão `.v1.5.0` explícitas** e **fallback BLE GATT (Beta)** para macOS AB1562AE — além de **EQ ao vivo de 10 bandas** persistente, **Acoustic Sound Check Lab**, cenas de ANC e controles de intensidade, Assistência Auditiva 3×3, controles do AirPods Max, remapeadores de haste, gestos com a cabeça, anéis de carregamento ao vivo e restauração do popup/número de série do iOS em um clique.

Durante anos, ajustar réplicas de AirPods exigia lidar com vários apps móveis de código fechado — FlyCC para TigerBuilder, StarFun para Huilian e BullSuper para HR — e depender de um celular Android para certas correções de firmware ou popup. O **AirReps Studio** reúne os três ecossistemas de chipsets em um único estúdio web rápido que conversa diretamente com seus fones pareados via Web Serial Bluetooth RFCOMM (mais um **fallback BLE GATT (Beta)** para macOS AB1562AE). Nada é enviado para servidores externos: todos os pacotes de protocolo, verificações SHA-256 `0x0431` nos fones e testes de áudio rodam localmente no navegador.

<CommunityCta variant="apps" />

## Novidades do AirReps Studio v1.5.0

- **Apple iCloud Connect real (`MagicPairing CID 0x0030`):** Tanto os **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) quanto os **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) agora oferecem Apple MagicPairing autêntico com **criptografia AES-SIV**, **sincronização de chaves AWS entre os fones E/D** e **rotação BLE RPA** — permitindo alternância contínua via iCloud Connect entre iPhone, iPad e Mac mantendo o multiponto Bluetooth para 3 dispositivos.
- **Verificação SHA-256 `0x0431` nos fones:** Verifica a partição de firmware gravada diretamente no silício dos fones via RACE `0x0431` SHA-256 antes de confirmar a reinicialização.
- **Sons dos AirPods Pro de 48 kHz com preenchimento sem cortes e 15% mais suaves:** O firmware `ULTRA v1.5.0` integrado usa tons de 48 kHz 15% mais suaves e com preenchimento sem corte abrupto, evitando qualquer estalo ou truncamento.
- **Tags de revisão `.v1.5.0` explícitas:** As builds ULTRA integradas trazem sufixos de versão `.v1.5.0` claros (`V310.1.865.10.ULTRA.v1.5.0` e `V310.1.705.59.ULTRA.v1.5.0`) para confirmar rapidamente qual revisão está gravada nos fones.
- **Fallback BLE GATT (Beta) para macOS AB1562AE:** Conecta-se a modelos Airoha AB1562AE (como AirPods Pro 2 V5.2 TB ou AirPods Max V3 TB) via Web Bluetooth BLE GATT quando a porta serial RFCOMM não aparece no macOS.

## Chipsets compatíveis e apps substituídos

O AirReps Studio identifica automaticamente qual protocolo seus fones usam, funcionando como uma verdadeira **alternativa ao FlyCC para PC e Mac**, **alternativa web ao StarFun** e **substituto do HR BullSuper**:

| Família de chipset | App móvel substituído | Exemplos de modelos | Protocolo | Principais recursos no AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/pt/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY via SPP (+ fallback BLE GATT Beta no macOS AB1562AE) | Flash FOTA dual-bud com auto-commit e verificação SHA-256 `0x0431` nos fones, firmware **`ULTRA v1.5.0`** (**Apple iCloud Connect real `MagicPairing CID 0x0030`** no Pro 3 V7 TB e Pro 2 V5.3 TB, Tradução ao Vivo, restauração do popup e sons de 48 kHz com preenchimento 15% mais suaves), restauração do popup iOS e número de série em um clique, EQ paramétrico de 10 bandas ao vivo (4 slots flash), ANC e cenas de ANC do FlyCC (`Traffic / Indoor / Meditation`), sensibilidade ao vento, calibração/sincronização de giroscópio espacial, Controle de Chamadas (Encerrar Chamada), controles deslizantes de sensibilidade intra-auricular E/D (com redefinição para 40%), sensibilidade e temporização de pressão, controles do AirPods Max (Coroa Digital, ciclo do botão ANC, Headset Style), Find My Buds, NVKEY Lab |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/pt/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | StarFun `0xC0` LFSR + `55 AA` OTA | Handshake LFSR, ANC / Adaptativo / Vento, Reconhecimento de Conversas, Volume Personalizado, Redução de Sons Altos, Áudio Espacial, Assistência Auditiva 3×3 + controles deslizantes E/D separados, EQ integrado e de 10 bandas ao vivo + **gravação/leitura SLEQ v2 na flash** (persiste após reinicializações), remapeador de haste sensível ao contexto, anéis de carregamento ao vivo e atualizações de status, flash OTA `.up` experimental *(Por sua conta e risco)* |
| **HR** (compilações BullSuper Airoha) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, unidades HR anteriores | BullSuper AT via SPP `0x1101` | Paridade completa AT-over-SPP: ANC / Desligado / Transparência / Adaptativo, controles deslizantes de intensidade de ANC e Transparência, predefinições de EQ integradas, remapeador de haste + máscara de ciclo de 4 modos de ANC, sensibilidade de pressão por fone, Modo Jogo, Ativação por Voz, Popup do iOS, Detecção intra-auricular, Reconhecimento de Conversas, Gestos com a Cabeça (acenar/balançar para atender), gravação de número de série do Estojo / Esquerdo / Direito, anéis de carregamento ao vivo, metadados de hardware/estojo e exportação de cartão QC |

Se seus fones não responderem aos protocolos TigerBuilder, Huilian ou HR, provavelmente usam um chip de entrada Jieli ou Bluetrum sem suporte a aplicativo complementar.

![Interface desktop do AirReps Studio para fones TigerBuilder, Huilian e HR](/images/airreps-studio/studio-hero.png)

## Principais recursos do AirReps Studio

### 1. Firmware personalizado, iCloud Connect real e restauração do popup do iOS

O AirReps Studio permite **atualizar o firmware de réplicas de AirPods direto no navegador**, sem APKs desconhecidos nem comandos no terminal:

- **FOTA dual-bud verificado com auto-commit (TigerBuilder / Airoha):** Cada firmware oficial ou da comunidade incluído é verificado localmente por checksum SHA-256, conferido quanto ao chipset de destino e confirmado após a gravação com **verificação SHA-256 `0x0431` nos próprios fones** antes do commit — mantendo ambos os fones sincronizados ao reiniciar.
- **Firmware `ULTRA v1.5.0` integrado com Apple iCloud Connect real:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Adiciona **Apple iCloud Connect real (`MagicPairing CID 0x0030` com AES-SIV, sincronização AWS entre fones E/D e rotação BLE RPA)**, **Tradução ao Vivo** (com um iPhone compatível com Apple Intelligence), **sons dos AirPods Pro de 48 kHz com preenchimento sem cortes e 15% mais suaves**, **zero chiado em repouso** e o **popup nativo do iOS restaurado** — com tag de revisão `.v1.5.0` explícita.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Leva o mesmo **Apple iCloud Connect real (`MagicPairing CID 0x0030`)**, **sons dos AirPods Pro de 48 kHz com preenchimento sem cortes e 15% mais suaves** e tag de revisão `.v1.5.0` explícita ao modelo principal Pro 2 TigerBuilder.
- **Alternar popup do iOS e número de série em um clique:** Precisa recuperar ou ocultar o card animado do iOS em um Pro 3 V7 TB sem ter um Android? Altere a flag do popup e restaure seu número de série em um clique direto no Studio (veja também nosso guia dedicado [Ativar ou desativar o pop-up do iOS](/pt/articles/airpods-popup-toggle)).
- **Flash OTA `.up` experimental para Huilian (Discretion Advised):** Usuários Huilian podem soltar um arquivo `.up` do StarFun na aba Firmware. O AirReps Studio valida localmente o cabeçalho `CONFIG`, a tabela de partições `FIRM`/`OTAP`, CRC-16/CCITT e SHA-256, exigindo checagens rigorosas (ambos os fones fora do estojo e conectados, bateria **≥ 40% e sem carregar**, suporte OTA `C013` confirmado) além da confirmação explícita **Discretion Advised**.

![Ferramenta experimental de flash OTA .up Huilian StarFun no AirReps Studio com verificações de segurança](/images/airreps-studio/huilian-ota.png)

::: warning O flash OTA Huilian tem mais risco do que o FOTA TigerBuilder
Diferente da sincronização dupla da TigerBuilder, o StarFun grava fones Huilian **um lado por vez em sequência**: após o primeiro fone terminar e reiniciar, você reconecta e grava o segundo com exatamente o mesmo arquivo `.up` (a menos que seu firmware suporte dual-sync). Sempre desconecte o multiponto de outros celulares, mantenha ambos os fones fora do estojo e leia [Como atualizar o firmware de AirPods falsos com segurança](/pt/articles/how-to-update-fake-airpods-firmware).
:::

### 2. EQ paramétrico ao vivo de 10 bandas e Acoustic Sound Check Lab

De fábrica, alguns lotes de réplicas vêm com graves exagerados ou médios-agudos um pouco estridentes. O AirReps Studio oferece um **EQ paramétrico de 10 bandas em tempo real** salvo diretamente no DSP dos fones, acompanhando você no iPhone, iPad, Android e Mac:

- **Curva em tempo real e presets selecionados:** Comece com **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** ou **Warm & Smooth** e ajuste as 10 bandas enquanto ouve música.
- **EQ persistente em hardware nos 3 chipsets:** Salve até **4 slots de flash PEQ personalizados** nos fones TigerBuilder, use EQ integrado e de 10 bandas ao vivo com **gravação/leitura SLEQ v2 na flash** (persiste após reinicializações) no Huilian, ou alterne entre as predefinições de EQ integradas no HR.
- **Códigos de compartilhamento em uma linha para Discord:** Exporte sua curva como um código único `AIRREPS-EQ1:...` para o Discord da AirReps, ou cole o código de alguém para carregar as 10 bandas na hora.

Logo abaixo do equalizador está o **Acoustic Sound Check & Audition Lab**, um estúdio Web Audio sem dependências para testar som e controle de qualidade (QC):

- **Teste estéreo e balanço (`L`, `L+R`, `R`, `L → C → R`):** Sinais de estúdio panoramizados verificam orientação esquerda/direita, foco central e equilíbrio de volume entre os dois drivers.
- **Gerador de ruído para ANC e vedação:** Gere **Cabin Rumble** (ruído marrom passa-baixa com ronco de cabine de 95 Hz para testar ANC), **Cafe & Street** (ruído rosa quente na faixa de voz para Transparência) e **White Noise** (para vedação das ponteiras e chiado).
- **Varredura de drivers 20 Hz–20 kHz e tons rápidos:** Faça uma varredura completa ou toque tons específicos (**40 Hz** sub-grave, **100 Hz** impacto, **1 kHz** voz, **4 kHz** presença, **10 kHz** brilho) para detectar distorções ou desequilíbrios.
- **Loop de referência de EQ ao vivo:** Teste **Bass**, **Mids** e **Air** em loop; a prévia de EQ no navegador desliga automaticamente quando os fones estão conectados para evitar aplicar a equalização duas vezes.

![Presets de EQ paramétrico de 10 bandas e Acoustic Sound Check Audition Lab no AirReps Studio](/images/airreps-studio/sound-check-lab.png)

### 3. Paridade completa de ANC, áudio, assistência auditiva, gestos e AirPods Max

O AirReps Studio `v1.5.0` libera todos os controles de baixo nível nos três ecossistemas complementares — incluindo ajustes que o iOS oculta ou não sincroniza em réplicas:

- **Controle de ruído, cenas e controles de intensidade:** Alterne entre ANC, Transparência, Adaptativo e Desativado nos três chipsets; escolha **cenas de ANC do FlyCC (`Traffic / Indoor / Meditation`)** e sensibilidade ao vento no TigerBuilder; ajuste **ANC / Adaptativo / Vento** no Huilian; e calibre **controles deslizantes de intensidade de ANC e Transparência** além de uma **máscara de ciclo de 4 modos de ANC** no HR.
- **Assistência auditiva e áudio inteligente no Huilian:** Desbloqueie **Assistência Auditiva 3×3 + controles deslizantes E/D separados**, **Reconhecimento de Conversas**, **Volume Personalizado** e **Redução de Sons Altos** sobre o handshake nativo StarFun LFSR.
- **Áudio espacial, sensores e controles do AirPods Max:** Calibre/sincronize o giroscópio do áudio espacial, ajuste os **controles deslizantes de sensibilidade intra-auricular E/D** (com redefinição para 40%), acione **Find My Buds** e configure os **controles do AirPods Max** (direção da Coroa Digital, ciclo do botão ANC e Headset Style) no TigerBuilder.
- **Remapeadores de haste, controles de chamada e extras do HR:** Personalize sensibilidade e temporização de pressão além do **Controle de Chamadas (Encerrar Chamada)** no TigerBuilder; remapeie as hastes com o **remapeador de haste sensível ao contexto** no Huilian; e alterne **sensibilidade de pressão por fone**, **Modo Jogo**, **Ativação por Voz**, **Popup do iOS**, **Detecção intra-auricular**, **Reconhecimento de Conversas** e **Gestos com a Cabeça (acenar/balançar para atender)** no HR.

### 4. Reparo de identidade, anéis de carregamento ao vivo, cartões QC e Advanced Lab

Cada par conectado ganha diagnóstico completo e ferramentas de manutenção:

- **Verificar chipset, firmware e metadados do estojo:** Confirme na hora qual chip, versão de firmware (incluindo tags de revisão `.v1.5.0` ULTRA explícitas) e metadados de hardware/estojo do HR estão nos fones — perfeito logo após receber seu pedido para confirmar que recebeu exatamente o modelo comprado.
- **Reparo de nome Bluetooth e números de série:** Corrija nomes Bluetooth divergentes entre o lado esquerdo e direito em todos os registros salvos e consulte ou grave números de série do estojo, esquerdo e direito nos modelos TigerBuilder e HR.
- **Anéis de carregamento ao vivo e atualizações de status:** Acompanhe em tempo real os anéis de carga do fone esquerdo, direito e estojo e notificações passivas de status sem interromper o áudio.
- **Cartões QC compartilháveis:** Exporte um cartão limpo com chipset, firmware e status verificado para postar no Reddit ou Discord.
- **Advanced Lab:** Usuários avançados contam com **inspetor NVKEY**, **extrator de firmware** e **console de pacotes ao vivo**.

## Como conectar seus fones (passo a passo)

O AirReps Studio exige **zero instalação** no macOS, Windows ou Linux:

1. **Pareie seus fones com o computador** nas configurações Bluetooth do macOS, Windows ou Linux.
2. **Retire ambos os fones do estojo de carregamento** para manter esquerdo e direito sincronizados e ativos.
3. **Feche qualquer app complementar no celular** (`FlyCC`, `StarFun` ou `BullSuper`) — o canal de controle Bluetooth RFCOMM permite apenas uma conexão por vez.
4. Abra **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** no **Google Chrome** ou **Microsoft Edge** (navegadores desktop com suporte a Web Serial Bluetooth RFCOMM e Web Bluetooth).
5. Clique em **Connect earbuds**, selecione sua réplica de AirPods na janela Bluetooth do navegador e aguarde alguns segundos para o Studio detectar o chip e carregar seus ajustes. *(No macOS com um par **AB1562AE** em que o RFCOMM não aparece na lista, use a opção integrada de fallback **BLE GATT (Beta)**.)*

::: tip Sem fones por perto agora? Teste as ferramentas offline e simuladores
O **equalizador de 10 bandas**, o **Acoustic Sound Check Lab** e o **catálogo de firmware** funcionam em qualquer navegador moderno sem hardware conectado. Você também pode explorar toda a interface agora mesmo com os simuladores integrados: [demo TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [demo Huilian](https://studio.airpodsreplicas.com/?demo=huilian) ou [demo HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Guias relacionados

- Veja todos os aplicativos móveis e desktop em [Apps úteis](/pt/useful-apps).
- Precisa do app no celular para modelos Airoha? Leia o [Guia do app FlyCC](/pt/articles/flycc-app-guide).
- Usa um modelo Huilian no Android ou iPhone? Leia o [Guia do app StarFun](/pt/articles/starfun-app-guide).
- Veja as regras essenciais para evitar travamentos em [Como atualizar o firmware de AirPods falsos](/pt/articles/how-to-update-fake-airpods-firmware).
- Quer apenas mudar o popup do iOS ou o número de série? Veja [Ativar ou desativar o pop-up dos AirPods no iOS](/pt/articles/airpods-popup-toggle).

## Perguntas frequentes

::: details O AirReps Studio é gratuito e open-source?
Sim. O AirReps Studio é 100% gratuito e open-source sob licença MIT, mantido pela comunidade AirReps no [GitHub](https://github.com/airpodsreplicas/airreps-studio). Tudo roda localmente no seu navegador — sem contas, sem rastreamento e sem envio de arquivos de firmware para servidores.
:::

::: details O AirReps Studio funciona no Mac, Windows e Linux?
Sim. O AirReps Studio funciona no **macOS, Windows e Linux** usando **Google Chrome** ou **Microsoft Edge** para desktop (com suporte a Web Serial sobre Bluetooth RFCOMM, além de um **fallback BLE GATT (Beta)** para modelos macOS AB1562AE). Safari, Firefox e navegadores móveis ainda não suportam conexão Bluetooth RFCOMM, mas as ferramentas offline (EQ, Sound Check Lab e catálogo de firmware) funcionam em qualquer navegador moderno.
:::

::: details O AirReps Studio substitui FlyCC, StarFun e BullSuper?
No computador, sim — o AirReps Studio `v1.5.0` alcança paridade completa com **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) e **BullSuper** (HR) em uma única interface no navegador sem instalar APKs. Todas as alterações salvas — curvas de EQ (4 slots flash no TB e gravação SLEQ v2 na flash no Huilian), remapeamentos de haste, cenas/controles de ANC, firmware e estado do popup — ficam gravadas na memória interna dos fones e continuam valendo no iPhone, iPad, Android e Mac.
:::

::: details O AirReps Studio v1.5.0 adiciona Apple iCloud Connect real aos modelos TigerBuilder?
Sim. Instalar o firmware integrado **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) ou **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) no AirReps Studio `v1.5.0` ativa o **Apple iCloud Connect real (`MagicPairing CID 0x0030`)** com criptografia AES-SIV, sincronização AWS entre os fones E/D e rotação BLE RPA — além de verificação SHA-256 `0x0431` nos fones e sons dos AirPods Pro de 48 kHz com preenchimento sem cortes e 15% mais suaves. No Pro 3 V7 TB, o `ULTRA v1.5.0` também inclui Tradução ao Vivo (com um iPhone compatível com Apple Intelligence) e o popup de emparelhamento do iOS restaurado.
:::

::: details O AirReps Studio consegue restaurar o popup do iOS no AirPods Pro 3 V7 TB?
Sim. No **AirPods Pro 3 V7 TB** (TigerBuilder), o AirReps Studio permite reativar o popup do iOS e restaurar o número de série em um clique, ou instalar o firmware comunitário **`V310.1.865.10.ULTRA.v1.5.0`** com **Apple iCloud Connect real**, **Tradução ao Vivo** (em um iPhone compatível com Apple Intelligence), sons dos AirPods Pro de 48 kHz com preenchimento e 15% mais suaves, zero chiado em repouso e popup do iOS restaurado — direto no Chrome ou Edge, sem precisar de celular Android.
:::

::: details É seguro instalar firmware Huilian pelo AirReps Studio?
O flash OTA `.up` para Huilian é marcado como **Experimental (Por sua conta e risco)** porque o protocolo StarFun atualiza um fone Huilian por vez e oferece maior risco do que o FOTA dual da TigerBuilder. O AirReps Studio reduz riscos validando localmente `CONFIG`, partições, CRC-16 e SHA-256 e exigindo ambos os fones fora do estojo com pelo menos 40% de bateria antes de liberar o botão — mas use apenas arquivos `.up` verificados para seu modelo exato e desconecte o multiponto.
:::

::: details Por que o AirReps Studio não detecta minhas réplicas de AirPods?
Verifique primeiro se está usando **Chrome ou Edge** no computador, se os fones **já estão pareados** nas configurações Bluetooth do sistema com **ambos os fones fora do estojo**, e se **FlyCC, StarFun ou BullSuper estão fechados** no celular (apenas um app pode usar o canal de controle Bluetooth por vez). No macOS com um par **AB1562AE**, tente a opção de fallback **BLE GATT (Beta)**. Se ainda não detectar, provavelmente seus fones usam um chip básico Jieli ou Bluetrum em vez de TigerBuilder, Huilian ou HR.
:::
