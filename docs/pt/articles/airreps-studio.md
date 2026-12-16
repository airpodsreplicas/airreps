---
title: 'AirReps Studio: Aplicativo gratuito para navegador para réplicas de AirPods'
description: 'Use o AirReps Studio v1.5.0 no Chrome ou Edge (Bluefy no iPhone) como alternativa gratuita ao FlyCC, StarFun e BullSuper no PC, Mac, Android e iPhone — instale o ULTRA v1.5.0 (em um computador ou Android) para ter o Apple iCloud Connect de verdade no Pro 3 V7 TB e Pro 2 V5.3 TB, equalizador de 10 bandas e ANC.'
category: Usando suas réplicas
order: 1
---
# AirReps Studio: o aplicativo complementar gratuito para réplicas de AirPods no navegador

![AirReps Studio — seus AirReps, totalmente desbloqueados](/images/airreps-studio/banner.png)

::: tip Conheça o AirReps Studio v1.5.0 — conexão real ao iCloud da Apple para TigerBuilder, grátis e sem instalações
Esqueça instalar APKs por sideload ou alternar entre aplicativos separados no celular. **[AirReps Studio](https://studio.airpodsreplicas.com)** (`v1.5.0`) conecta-se diretamente a réplicas de AirPods **TigerBuilder (Airoha)**, **Huilian** e **HR** no **Chrome ou Edge** para Windows e Mac. Em celulares, funciona no **Chrome** para Android e no navegador gratuito **Bluefy** para iPhone e iPad com TigerBuilder (Huilian em celulares não foi testado; os fones HR precisam de um computador) — trazendo **conexão real ao iCloud da Apple (`MagicPairing CID 0x0030`)** para **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) e **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), tudo localmente no navegador, com código aberto no **[GitHub](https://github.com/airpodsreplicas/airreps-studio)**.
:::

<p><a class="app-download" href="https://studio.airpodsreplicas.com" target="_blank" rel="noreferrer">Abrir AirReps Studio →</a></p>

> **Resposta rápida:** **AirReps Studio `v1.5.0`** ([studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)) é um aplicativo complementar gratuito e de código aberto para **Windows, Mac, Linux, Android e iPhone/iPad** (Chrome ou Edge; Bluefy no iPhone) que oferece, em um computador, **paridade total de recursos** com **FlyCC** (TigerBuilder), **StarFun** (Huilian) e **BullSuper** (HR) — sem instalações. Na versão **`v1.5.0`**, ele introduz **conexão real ao iCloud da Apple (`MagicPairing CID 0x0030` com AES-SIV, sincronização AWS entre os fones L/R e rotação BLE RPA)** para **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) e **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`), **verificação SHA-256 `0x0431` diretamente nos fones**, **toques de AirPods Pro a 48 kHz, com preenchimento, corte zero e 15% mais suaves**, tags de revisão **`.v1.5.0`** explícitas e uma alternativa **BLE GATT (Beta)** para macOS AB1562AE — além de EQ ao vivo persistente de **10 bandas**, o **Laboratório de teste acústico**, cenas de ANC e controles deslizantes de intensidade, Assistência auditiva 3×3, controles do AirPods Max, remapeadores de haste, gestos com a cabeça, indicadores de carregamento ao vivo e restauração do pop-up/iOS e do número de série com um clique.

Durante anos, ajustar réplicas de AirPods significava alternar entre utilitários móveis de código fechado — FlyCC para TigerBuilder, StarFun para Huilian, BullSuper para HR — e precisar de um dispositivo Android para certos ajustes de firmware ou correções do pop-up. **AirReps Studio** reúne os três ecossistemas de chipsets em um estúdio web rápido e transparente, que se comunica diretamente com os fones pareados por Bluetooth RFCOMM via Web Serial (além de uma alternativa **BLE GATT (Beta)** para macOS AB1562AE). Nada é enviado a um servidor; cada quadro de protocolo, verificação SHA-256 do firmware `0x0431` nos fones e teste de áudio é executado localmente no navegador.

<CommunityCta variant="apps" />

## Funciona em todas as plataformas {#works-on-every-platform}

AirReps Studio funciona no navegador, então não há nada para instalar. Escolha a linha correspondente ao seu dispositivo:

| Plataforma | Navegador | O que funciona | Observações |
| :--- | :--- | :--- | :--- |
| **Windows** | Chrome ou Edge | Tudo: configurações, EQ, instalação de firmware | A opção mais confiável para instalar firmware. No Linux funciona da mesma forma. |
| **Mac** | Chrome ou Edge | Tudo: configurações, EQ, instalação de firmware | Conecta pelo navegador via Web Serial ou Bluetooth. Veja [como conectar em um computador](#on-a-computer-windows-mac-linux). |
| **Android** | Chrome | Configurações, EQ e instalação de firmware (TigerBuilder) | Conecta por Bluetooth LE. A instalação de firmware demora mais que em um computador. Huilian via BLE não foi testado. Fones HR (BullSuper): use um computador. |
| **iPhone / iPad** | [Bluefy](https://apps.apple.com/app/id1492822055) (gratuito) | Conexão, EQ, ANC e controles | Testado em AirPods Pro 3 V7 TB. Safari, Chrome e Firefox no iOS não conseguem conectar. Veja [as etapas para iPhone](#on-iphone-or-ipad). |

::: tip Vai instalar firmware? Use um computador
A instalação de firmware é mais confiável no Chrome ou Edge para Windows ou Mac. No iPhone, use o Studio para configurações, EQ e ANC, e instale o firmware em um computador.
:::

::: info Aplicativo nativo para iPhone
A comunidade está discutindo uma versão nativa para iOS, e essa contribuição é bem-vinda. Você não precisa esperar: o Studio já funciona hoje no iPhone por meio do Bluefy.
:::

## Novidades do AirReps Studio v1.5.0

- **Conexão real ao iCloud da Apple (`MagicPairing CID 0x0030`):** **AirPods Pro 3 V7 TB** (`V310.1.865.10.ULTRA.v1.5.0`) e **AirPods Pro 2 V5.3 TB** (`V310.1.705.59.ULTRA.v1.5.0`) agora são compatíveis com o MagicPairing autêntico da Apple, com **criptografia AES-SIV**, **sincronização de chaves AWS entre os fones L/R** e **rotação BLE RPA** — permitindo alternar facilmente a conexão ao iCloud entre iPhone, iPad e Mac, mantendo o multiponto Bluetooth para 3 dispositivos.
- **Verificação SHA-256 `0x0431` diretamente nos fones:** Verifica a partição de firmware gravada diretamente no silício dos fones por SHA-256 RACE `0x0431`, antes de confirmar a reinicialização.
- **Toques de AirPods Pro a 48 kHz, com preenchimento, corte zero e 15% mais suaves:** O firmware `ULTRA v1.5.0` incluído usa toques a 48 kHz 15% mais suaves, com preenchimento e corte zero, para que os tons nunca distorçam nem sejam cortados abruptamente.
- **Tags de revisão `.v1.5.0` explícitas:** As versões ULTRA incluídas trazem sufixos de versão `.v1.5.0` claros (`V310.1.865.10.ULTRA.v1.5.0` e `V310.1.705.59.ULTRA.v1.5.0`), para que você confirme de imediato qual revisão está instalada nos fones.
- **Alternativa BLE GATT (Beta) para macOS AB1562AE:** Conecta a modelos Airoha AB1562AE (como AirPods Pro 2 V5.2 TB ou AirPods Max V3 TB) por Web Bluetooth BLE GATT quando o RFCOMM serial não está disponível no macOS.

## Chipsets compatíveis e aplicativos complementares substituídos

AirReps Studio detecta automaticamente o protocolo do chipset usado pelos fones, tornando-se uma verdadeira **alternativa ao FlyCC para PC e Mac**, **alternativa web ao StarFun** e **substituto do BullSuper para HR**:

| Família de chipset | Aplicativo móvel substituído | Exemplos de modelos de réplicas | Protocolo | Principais recursos do AirReps Studio v1.5.0 |
| :--- | :--- | :--- | :--- | :--- |
| **TigerBuilder / Airoha** (`AB157x`, `AB1562`) | [FlyCC](/pt/articles/flycc-app-guide) | Pro 3 V7 TB, Pro 3 V6 TB, Pro 2 V5.3 TB / V5.2 TB, AirPods 4 V3 TB / V2 TB, AirPods Max V3 TB | Airoha RACE + YFY via SPP (+ alternativa BLE GATT Beta no macOS AB1562AE) | FOTA de dois fones com confirmação automática e verificação SHA-256 `0x0431` nos fones, firmware **`ULTRA v1.5.0`** (**conexão real ao iCloud da Apple `MagicPairing CID 0x0030`** no Pro 3 V7 TB e Pro 2 V5.3 TB, Tradução ao vivo, restauração do pop-up e toques a 48 kHz com preenchimento e 15% mais suaves), restauração do pop-up do iOS e do número de série com um clique, PEQ ao vivo de 10 bandas (4 slots de gravação), ANC e cenas de ANC do FlyCC (`Traffic / Indoor / Meditation`), sensibilidade ao vento, calibração/sincronização do giroscópio espacial, controles de chamada (encerrar chamada), controles deslizantes de sensibilidade intra-auricular L/R (com redefinição para 40%), sensibilidade e temporização do toque, controles do AirPods Max (Digital Crown, ciclo do botão ANC, estilo do headset), Buscar meus fones, Laboratório NVKEY |
| **Huilian** (`377H3`, `247`, `277`) | [StarFun](/pt/articles/starfun-app-guide) | Pro 3 V7 Huilian, Pro 3 V6 Huilian, Pro 2 V5.4 / V5.3 Huilian, AirPods 4 V2 Huilian, AirPods 5.1 Huilian | LFSR StarFun `0xC0` + OTA `55 AA` | Handshake LFSR, ANC / Adaptável / Vento, Detecção de conversa, Volume personalizado, Redução de sons altos, Áudio espacial, Assistência auditiva 3×3 + controles deslizantes L/R separados, EQ integrado e EQ ao vivo de 10 bandas + **gravação/leitura SLEQ v2 na memória flash** (persiste após reinicializações), remapeador de haste sensível ao contexto, indicadores de carregamento ao vivo e atualizações de status, instalação experimental de firmware OTA `.up` *(requer cautela)* |
| **HR** (versões Airoha do BullSuper) | BullSuper / G&Link | Pro 2 V5.3 HR, Pro 2 V5.2 HR, modelos HR antigos | BullSuper AT via SPP `0x1101` | Paridade total com AT via SPP: ANC / Desativado / Transparência / Adaptável, controles deslizantes de intensidade de ANC e Transparência, predefinições de EQ integradas, remapeador de haste + máscara de ciclo de ANC de 4 modos, sensibilidade de toque por fone, Modo de jogo, Ativação por voz, Pop-up do iOS, detecção intra-auricular, Detecção de conversa, gestos com a cabeça (aceitar com aceno/negação), gravação de número de série da caixa / fone esquerdo / fone direito, indicadores de carregamento ao vivo, metadados do hardware/estojo e exportação de cartão de controle de qualidade |

Se os seus fones não responderem aos protocolos TigerBuilder, Huilian ou HR, provavelmente usam um chipset econômico Jieli ou Bluetrum, sem protocolo para aplicativos complementares.

![Interface de desktop do AirReps Studio para fones TigerBuilder, Huilian e HR](/images/airreps-studio/studio-hero.png)

## Principais recursos do AirReps Studio

### 1. Instalação de firmware personalizado, conexão real ao iCloud e restauração do pop-up do iOS

AirReps Studio permite **atualizar o firmware de réplicas de AirPods diretamente no navegador**, sem instalar APKs não confiáveis por sideload nem executar comandos no terminal:

- **FOTA TigerBuilder / Airoha de dois fones, com confirmação automática:** Cada versão oficial e comunitária incluída é verificada localmente por checksum SHA-256, conferida com o chipset de destino e confirmada após a instalação com **verificação SHA-256 `0x0431` diretamente nos fones** antes da confirmação — mantendo os fones esquerdo e direito sincronizados na reinicialização.
- **Firmware `ULTRA v1.5.0` incluído, com conexão real ao iCloud da Apple:**
  - **AirPods Pro 3 V7 TB (`V310.1.865.10.ULTRA.v1.5.0`):** Adiciona **conexão real ao iCloud da Apple (`MagicPairing CID 0x0030` com AES-SIV, sincronização AWS entre os fones L/R e rotação BLE RPA)**, **Tradução ao vivo** (com um iPhone compatível com Apple Intelligence), **toques de AirPods Pro a 48 kHz, com preenchimento, corte zero e 15% mais suaves**, **ausência de chiado em repouso** e o **pop-up nativo de pareamento do iOS restaurado** — com identificação explícita da revisão `.v1.5.0`.
  - **AirPods Pro 2 V5.3 TB (`V310.1.705.59.ULTRA.v1.5.0`):** Traz a mesma **conexão real ao iCloud da Apple (`MagicPairing CID 0x0030`)**, **toques de AirPods Pro a 48 kHz, com preenchimento, corte zero e 15% mais suaves** e identificação explícita da revisão `.v1.5.0` para a versão TigerBuilder topo de linha do Pro 2.
- **Alternância do pop-up do iOS e gerenciamento do número de série com um clique:** Precisa restaurar ou desativar o cartão animado de conexão do iOS em um Pro 3 V7 TB sem ter um celular Android? Alterne o sinalizador do pop-up e restaure o número de série com um clique, diretamente no Studio (consulte também nosso [guia dedicado ao pop-up do iOS](/pt/articles/airpods-popup-toggle)).
- **Instalação experimental de firmware OTA `.up` da Huilian (requer cautela):** Usuários de Huilian podem carregar um pacote de firmware StarFun `.up` diretamente na aba Firmware. AirReps Studio valida localmente o cabeçalho `CONFIG`, a tabela de partições `FIRM`/`OTAP`, o CRC-16/CCITT e o SHA-256; depois, impõe verificações rigorosas antes da instalação (os dois fones fora do estojo e conectados, bateria com **≥ 40% e sem estar carregando**, e suporte OTA `C013` confirmado), além de exigir confirmação explícita de que **é necessário agir com cautela** antes de instalar.

![Instalador experimental de firmware OTA .up StarFun da Huilian no AirReps Studio, com verificações de segurança antes da instalação](/images/airreps-studio/huilian-ota.png)

::: warning A instalação de firmware OTA da Huilian apresenta mais riscos que a FOTA da TigerBuilder
Ao contrário das atualizações sincronizadas em dois fones da TigerBuilder, o StarFun instala o firmware nos fones Huilian **um de cada vez, sequencialmente**: depois que o primeiro fone termina e reinicia, reconecte e instale no segundo fone exatamente a mesma imagem `.up` (a menos que seu firmware seja compatível com sincronização dupla). Sempre desative o multiponto em outros celulares, mantenha os dois fones fora do estojo e nunca instale um arquivo `.up` não verificado. Leia [Como atualizar o firmware de AirPods falsos com segurança](/pt/articles/how-to-update-fake-airpods-firmware) antes de instalar firmware de qualquer chipset.
:::

### 2. EQ paramétrico ao vivo de 10 bandas e Laboratório de teste acústico

De fábrica, muitos lotes de réplicas tendem a apresentar graves fortes ou agudos um pouco estridentes nos médios superiores. AirReps Studio oferece um **EQ paramétrico de 10 bandas** em tempo real, que grava diretamente no DSP de hardware dos fones para que o ajuste acompanhe os fones no iPhone, iPad, Android e Mac:

- **Curva em tempo real e predefinições selecionadas:** Comece com **Flat**, **Pro 3 Balanced**, **Deep Bass**, **Vocal Clarity**, **Energetic V** ou **Warm & Smooth** e arraste qualquer uma das 10 bandas em tempo real enquanto a música toca.
- **EQ de hardware persistente nos três chipsets:** Salve até **4 slots de PEQ personalizados na memória flash** nos fones TigerBuilder, use o EQ integrado e o EQ ao vivo de 10 bandas com **gravação/leitura SLEQ v2 na memória flash** (persiste após reinicializações) nos fones Huilian, ou alterne entre as predefinições de EQ integradas nos fones HR.
- **Códigos de compartilhamento de uma linha para o Discord:** Exporte qualquer curva de EQ como uma única string `AIRREPS-EQ1:...` para compartilhar no Discord da AirReps ou cole o código de outra pessoa para carregar na hora as mesmas 10 bandas.

Logo abaixo do equalizador está integrado o **Laboratório de teste e audição acústica**, que não depende de bibliotecas externas — um estúdio Web Audio para testar tanto o EQ quanto o controle de qualidade do hardware:

- **Teste estéreo e de equilíbrio (`L`, `L+R`, `R`, `L → C → R`):** Toques de estúdio panoramizados com precisão verificam a orientação esquerda/direita, o foco central e se os dois drivers têm o mesmo volume.
- **Gerador de ruído para isolamento de ANC e vedação:** Gere **Ruído de cabine** (ruído marrom passa-baixa com um zumbido de cabine a 95 Hz para testar o ANC), **Café e rua** (ruído rosa quente moldado em torno da fala ambiente para testar a Transparência) e **Ruído branco** (para verificar a vedação das pontas auriculares e o chiado).
- **Varredura do driver de 20 Hz a 20 kHz e frequências de referência:** Percorra toda a faixa audível ou toque tons rápidos (**40 Hz** subgrave, **100 Hz** impacto, **1 kHz** voz, **4 kHz** presença, **10 kHz** ar) para detectar vibração ou desequilíbrio dos drivers.
- **Faixa de referência do EQ ao vivo:** Ouça **Graves**, **Médios** e **Agudos** em um trecho em repetição; a prévia opcional de EQ do navegador é desativada automaticamente quando o hardware está conectado para evitar aplicar o EQ duas vezes.

![Predefinições de EQ paramétrico de 10 bandas e Laboratório de teste e audição acústica do AirReps Studio](/images/airreps-studio/sound-check-lab.png)

### 3. Controles completos de ANC, áudio, assistência auditiva, gestos e AirPods Max

AirReps Studio `v1.5.0` disponibiliza todos os controles de baixo nível dos três ecossistemas de aplicativos complementares — inclusive configurações que o iOS oculta ou não sincroniza nas réplicas:

- **Controle de ruído, cenas e controles deslizantes de intensidade:** Alterne entre ANC, Transparência, Adaptável e Desativado nos três chipsets; escolha as **cenas de ANC do FlyCC (`Traffic / Indoor / Meditation`)** e a sensibilidade ao vento na TigerBuilder; ajuste **ANC / Adaptável / Vento** na Huilian; e regule os **controles deslizantes de intensidade do ANC e da Transparência**, além da **máscara de ciclo de ANC de 4 modos**, na HR.
- **Assistência auditiva e áudio inteligente da Huilian:** Ative a **Assistência auditiva 3×3 + controles deslizantes L/R separados**, a **Detecção de conversa**, o **Volume personalizado** e a **Redução de sons altos** pelo handshake LFSR nativo do StarFun.
- **Áudio espacial, sensores e controles do AirPods Max:** Calibre/sincronize o giroscópio de áudio espacial, ajuste os **controles deslizantes de sensibilidade intra-auricular L/R** (com redefinição para 40%), acione **Buscar meus fones** e configure os **controles do AirPods Max** (direção da Digital Crown, ciclo do botão ANC e estilo do headset) na TigerBuilder.
- **Remapeadores de haste, controles de chamada e recursos extras da HR:** Personalize a sensibilidade e a temporização do toque, além dos **controles de chamada (encerrar chamada)** na TigerBuilder; remapeie as hastes com o **remapeador sensível ao contexto** na Huilian; e alterne **sensibilidade de toque por fone**, **Modo de jogo**, **Ativação por voz**, **Pop-up do iOS**, **detecção intra-auricular**, **Detecção de conversa** e **gestos com a cabeça (aceitar com aceno/negação)** na HR.

### 4. Correção de identidade, indicadores de carregamento ao vivo, cartões de controle de qualidade compartilháveis e Laboratório avançado

Cada par conectado recebe uma leitura completa do hardware e um kit de ferramentas de manutenção:

- **Verifique chipset, firmware e metadados do estojo:** Confira imediatamente o silício exato, a versão do firmware (incluindo as tags explícitas de revisão ULTRA `.v1.5.0`) e os metadados de hardware/estojo da HR — útil logo após a entrega para confirmar se recebeu o modelo exato que pediu.
- **Correção do nome Bluetooth por fone e números de série:** Corrija nomes Bluetooth diferentes entre os fones esquerdo e direito em todos os registros armazenados nos dois fones e consulte ou grave os números de série do estojo, do fone esquerdo e do direito nas versões TigerBuilder e HR.
- **Indicadores de carregamento ao vivo e atualizações de status:** Acompanhe em tempo real os indicadores de carga do fone esquerdo, do fone direito e do estojo, além de atualizações passivas de status, sem interromper o áudio.
- **Cartões de controle de qualidade compartilháveis:** Exporte um cartão de verificação do hardware, organizado e com resumo do chipset, firmware e status, para compartilhar no Reddit ou Discord ao solicitar verificações de controle de qualidade.
- **Laboratório avançado:** Usuários avançados e desenvolvedores têm acesso a um **inspector NVKEY**, **extrator de firmware** e **console de pacotes ao vivo** para diagnósticos detalhados.

## Como conectar seus fones (passo a passo)

AirReps Studio **não exige instalação de software**. Siga as etapas do seu dispositivo.

### Em um computador (Windows, Mac, Linux) {#on-a-computer-windows-mac-linux}

1. **Pareie os fones com o computador** nos Ajustes do Sistema do macOS, nas Configurações de Bluetooth do Windows ou no gerenciador Bluetooth do Linux.
2. **Retire os dois fones do estojo de carregamento** para que continuem conectados entre si e ativos.
3. **Feche qualquer aplicativo complementar móvel** (`FlyCC`, `StarFun` ou `BullSuper`) no celular — os canais de controle Bluetooth RFCOMM permitem apenas uma conexão com aplicativo por vez.
4. Abra **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** no **Google Chrome** ou **Microsoft Edge** (navegadores para computador compatíveis com Web Serial Bluetooth RFCOMM e Web Bluetooth).
5. Clique em **Conectar fones**, escolha a réplica de AirPods pareada no aviso de porta Bluetooth do navegador e aguarde alguns segundos enquanto o Studio identifica o chipset e carrega as configurações atuais. *(No macOS, se RFCOMM não aparecer para um par Huilian ou **AB1562AE**, use **Conectar via macOS Bridge** ou **Conectar via BLE (Beta)**.)*

### No Android

1. Abra **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** no **Chrome** do celular.
2. Retire os dois fones do estojo e feche o FlyCC ou o StarFun.
3. Toque em **Conectar via BLE (Beta)** e escolha os fones na lista.

Os fones TigerBuilder recebem controles ao vivo, ANC, EQ, alternância do pop-up do iOS e atualizações de firmware por Bluetooth LE. Uma atualização de firmware por BLE leva cerca de 15–20 minutos, contra cerca de 8 minutos em um computador. Huilian via BLE não foi testado. Para fones HR (BullSuper), use um computador.

### No iPhone ou iPad {#on-iphone-or-ipad}

O Studio funciona no iPhone e iPad pelo navegador gratuito **[Bluefy](https://apps.apple.com/app/id1492822055)**, via Bluetooth LE. Safari, Chrome e Firefox no iOS não têm Web Bluetooth e, por isso, não conseguem conectar.

1. Instale o **[Bluefy](https://apps.apple.com/app/id1492822055)** pela App Store.
2. Abra **[studio.airpodsreplicas.com](https://studio.airpodsreplicas.com)** no Bluefy.
3. Retire os fones do estojo.
4. Nos **Ajustes → Bluetooth** do iOS, toque em **ⓘ** ao lado deles e escolha **Desconectar**.
5. Mantenha os AirPods originais no estojo.
6. No Studio, toque em **Conectar via BLE (Beta)** e escolha os fones na lista. Ignore alto-falantes (um alto-falante Sonos aparece como "S24 … LE") e outros dispositivos.
7. Se nada aparecer, coloque os fones de volta no estojo por 5 segundos, retire-os e tente novamente.

Testado nos AirPods Pro 3 V7 TB (TigerBuilder): conexão, EQ, ANC e controles funcionam. Huilian via Bluetooth no iPhone não foi testado. Para fones HR (BullSuper) e para instalar firmware, use um computador com Chrome ou Edge.

::: tip Ainda não tem fones? Experimente as ferramentas e demonstrações offline
O **Equalizador de 10 bandas**, o **Laboratório de teste acústico** e o **Catálogo de firmware** funcionam em qualquer navegador moderno sem conectar ao hardware. Você também pode explorar agora mesmo toda a interface usando os simuladores de hardware integrados: [demonstração TigerBuilder](https://studio.airpodsreplicas.com/?demo=tb), [demonstração Huilian](https://studio.airpodsreplicas.com/?demo=huilian) ou [demonstração HR](https://studio.airpodsreplicas.com/?demo=hr).
:::

## Guias relacionados

- Veja todas as ferramentas complementares para celular e computador em [Aplicativos úteis](/pt/useful-apps).
- Precisa do aplicativo móvel para modelos Airoha? Leia nosso [guia do aplicativo FlyCC](/pt/articles/flycc-app-guide).
- Usando um par Huilian no Android ou iPhone? Leia nosso [guia do aplicativo StarFun](/pt/articles/starfun-app-guide).
- Leia as regras essenciais para evitar inutilizar os fones em [Como atualizar o firmware de AirPods falsos com segurança](/pt/articles/how-to-update-fake-airpods-firmware).
- Só precisa ativar ou desativar o cartão de conexão do iOS ou alterar o número de série? Veja [Ativar ou desativar o pop-up de AirPods do iOS](/pt/articles/airpods-popup-toggle).

## Perguntas frequentes

::: details AirReps Studio é gratuito e de código aberto?
Sim. AirReps Studio é um software 100% gratuito e de código aberto, licenciado sob MIT e mantido pela comunidade AirReps no [GitHub](https://github.com/airpodsreplicas/airreps-studio). Tudo funciona localmente no navegador — sem contas, sem rastreamento e sem arquivos de firmware enviados a servidores.
:::

::: details AirReps Studio funciona em Mac, Windows, Linux, Android e iPhone?
Sim. No **Windows, Mac e Linux**, use **Chrome** ou **Edge**: tudo funciona, inclusive a instalação de firmware. No **Android**, use o **Chrome**: ele conecta por Bluetooth LE para configurações, EQ e instalação de firmware. No **iPhone e iPad**, use o navegador gratuito **[Bluefy](https://apps.apple.com/app/id1492822055)**: conexão, EQ, ANC e controles funcionam (testado em AirPods Pro 3 V7 TB). Safari, Chrome e Firefox no iOS não conseguem conectar. Os fones HR (BullSuper) precisam de um computador em todas as plataformas e, no iPhone, você também instala o firmware em um computador. O editor de EQ, o Laboratório de teste acústico e o catálogo de firmware funcionam em qualquer navegador moderno. Veja [Funciona em todas as plataformas](#works-on-every-platform).
:::

::: details AirReps Studio substitui FlyCC, StarFun e BullSuper?
No computador, sim — AirReps Studio `v1.5.0` alcança paridade total com **FlyCC** (TigerBuilder / Airoha), **StarFun** (Huilian) e **BullSuper** (HR) em uma interface unificada no navegador, sem instalar APKs por sideload. Todas as configurações salvas — incluindo curvas de EQ (4 slots de gravação TB e gravação de SLEQ v2 na memória flash Huilian), remapeamentos de haste, cenas/controles deslizantes de ANC, firmware e estado do pop-up — ficam armazenadas diretamente na memória interna dos fones e acompanham os fones no iPhone, iPad, Android e Mac.
:::

::: details AirReps Studio v1.5.0 adiciona conexão real ao iCloud da Apple aos modelos TigerBuilder?
Sim. Ao instalar o firmware **`V310.1.865.10.ULTRA.v1.5.0`** (AirPods Pro 3 V7 TB) ou **`V310.1.705.59.ULTRA.v1.5.0`** (AirPods Pro 2 V5.3 TB) incluído no AirReps Studio `v1.5.0`, você ativa a **conexão real ao iCloud da Apple (`MagicPairing CID 0x0030`)** com criptografia AES-SIV, sincronização AWS entre os fones L/R e rotação BLE RPA — além da verificação SHA-256 `0x0431` diretamente nos fones e de toques de AirPods Pro a 48 kHz, com preenchimento, corte zero e 15% mais suaves. No Pro 3 V7 TB, `ULTRA v1.5.0` também inclui Tradução ao vivo (com um iPhone compatível com Apple Intelligence) e restaura o pop-up de pareamento do iOS.
:::

::: details AirReps Studio consegue restaurar o pop-up do iOS nos AirPods Pro 3 V7 TB?
Sim. Nos **AirPods Pro 3 V7 TB** (TigerBuilder), AirReps Studio permite reativar o pop-up de pareamento do iOS e restaurar o número de série com um clique, ou instalar o firmware comunitário **`V310.1.865.10.ULTRA.v1.5.0`**, com **conexão real ao iCloud da Apple**, **Tradução ao vivo** (em um iPhone compatível com Apple Intelligence), toques de AirPods Pro a 48 kHz, com preenchimento e 15% mais suaves, ausência de chiado em repouso e pop-up do iOS restaurado — tudo diretamente no Chrome ou Edge, sem precisar de um celular Android.
:::

::: details É seguro instalar firmware Huilian pelo AirReps Studio?
A instalação de firmware OTA `.up` da Huilian é classificada como **Experimental (requer cautela)** porque o protocolo Huilian do StarFun instala o firmware em um fone de cada vez, sequencialmente, e apresenta mais risco de inutilizar os fones que a FOTA TigerBuilder sincronizada em dois fones. AirReps Studio reduz os riscos verificando localmente `CONFIG`, tabelas de partição, CRC-16 e SHA-256, além de confirmar que os dois fones estão fora do estojo e têm pelo menos 40% de bateria antes de habilitar o botão de instalação — mas você deve instalar apenas versões `.up` verificadas para o seu modelo exato e manter o multiponto desconectado.
:::

::: details Por que AirReps Studio não detecta minhas réplicas de AirPods?
No iPhone, use o Bluefy e siga [as etapas para iPhone](#on-iphone-or-ipad). Em um computador, primeiro confirme que está usando **Chrome ou Edge**, que seus fones **já estão pareados** nas configurações Bluetooth do computador com **os dois fones fora do estojo**, e que o **FlyCC, StarFun ou BullSuper estão fechados** no celular (apenas um aplicativo pode manter o canal de controle Bluetooth). No macOS com um par **AB1562AE**, tente a alternativa **BLE GATT (Beta)**. Se o Studio ainda não conseguir se comunicar com os fones, provavelmente o par usa um chipset econômico Jieli ou Bluetrum em vez de silício TigerBuilder, Huilian ou HR.
:::
