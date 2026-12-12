---
title: 'Ativar ou desativar o pop-up dos AirPods no iOS (ou alterar o número de série)'
description: 'O pop-up de pareamento do iOS é uma flag de firmware no Pro 3 V7 TB. Restaure pop-up e número de série em um clique com o AirReps Studio (ou faça flash do firmware ULTRA), ou use FlyCC / ferramenta CLI.'
category: Usando suas réplicas
order: 18
---

# Ativar ou desativar o pop-up dos AirPods no iOS (ou alterar o número de série)

::: tip Opção mais fácil: use o AirReps Studio no Chrome ou Edge
Sem precisar de celular Android nem comandos no terminal: o **[AirReps Studio](https://studio.airpodsreplicas.com)** restaura tanto o pop-up do iOS quanto o número de série em um clique direto no Chrome ou Edge no computador — e inclui o firmware comunitário **`V310.1.865.10.ULTRA`** (Tradução ao Vivo, sons dos AirPods Pro de 48 kHz e pop-up restaurado), além de paridade completa `v1.1.0` com FlyCC, StarFun e BullSuper. **[Abrir AirReps Studio →](https://studio.airpodsreplicas.com)**
:::

O pop-up animado "AirPods conectados" no iPhone funciona na maioria das réplicas — mas não agrada a todo mundo. Algumas pessoas querem removê-lo (chama atenção ou fica aparecendo em um dispositivo em que não desejam). Outras o perderam após uma atualização de firmware pelo FlyCC, receberam um par sem ele ou ficaram presas porque um dono anterior o desativou. Boa notícia: **é apenas uma configuração de firmware que você pode alternar**, e funciona nos dois sentidos.

::: info Quais modelos isso abrange
Esta página trata dos **AirPods Pro 3 V7 TB** (firmware TigerBuilder / YFY). Neles, o controle do pop-up é uma flag de firmware. Outros modelos de réplicas expõem essa função de forma diferente ou não a oferecem — não presuma que o mesmo botão ou ferramenta funcione neles.
:::

> **Resposta rápida:** O pop-up é uma flag armazenada no firmware dos fones (configuração `id 3`), e não um ajuste do celular ou do aplicativo. A maneira mais rápida de restaurá-lo ou alterná-lo — e restaurar seu número de série — é em um clique dentro do **[AirReps Studio](https://studio.airpodsreplicas.com)** no Chrome ou Edge (que também traz o firmware `V310.1.865.10.ULTRA` com Tradução ao Vivo, pop-up restaurado e sons dos AirPods Pro de 48 kHz). Como alternativa, use a chave **"Popup Off"** no [FlyCC](/pt/useful-apps#tigerbuilder) para Android ou a ferramenta CLI gratuita [airreps-popup](#sem-android-uma-ferramenta-gratuita-para-mac-ou-pc) no Mac ou Windows. A alteração fica salva nos fones e os acompanha em qualquer celular, inclusive no iPhone.

Como a flag fica nos próprios fones, você só precisa alterá-la uma vez, em qualquer dispositivo, e depois usar os fones no iOS normalmente. Não é preciso repetir o ajuste em cada celular.

::: warning Isso não é permanente
Uma atualização oficial de firmware no FlyCC pode redefinir a configuração do pop-up (e o número de série), então será preciso reaplicá-la após atualizar. Restaure ambos em um clique no **[AirReps Studio](https://studio.airpodsreplicas.com)** (ou faça flash do `V310.1.865.10.ULTRA` por lá para que o pop-up já venha restaurado de fábrica), ou reaplique com a chave **"Popup Off"** no [FlyCC](/pt/useful-apps#tigerbuilder) no Android / a [ferramenta CLI gratuita para Mac/Windows](#sem-android-uma-ferramenta-gratuita-para-mac-ou-pc) abaixo.
:::

## Desativar ou ativar no FlyCC

O FlyCC é o aplicativo complementar para TigerBuilder/Airoha; nesse chipset ele expõe a chave do pop-up diretamente. Baixe o APK para Android em [Aplicativos úteis](/pt/useful-apps#tigerbuilder) se ainda não tiver; o [guia do FlyCC](/pt/articles/flycc-app-guide) mostra como instalar.

1. Abra o **FlyCC** e conecte seus fones (fora do estojo, tampa aberta).
2. Na página do dispositivo, role até o final.
3. Encontre **"Popup Off"**.
   - Ative (**on**) para remover o pop-up do iOS.
   - Desative (**off**) para trazer o pop-up de volta.

É só isso. Os fones mantêm a configuração depois que você desconectar.

> **Dica:** Não confunda com **"Flycc popup"** — essa chave controla apenas o cartão *do próprio* aplicativo FlyCC, não o pop-up do iOS.

### "Não vejo a chave Popup Off"

Três motivos, em ordem:

- **Você não está conectado aos fones.** A linha fica oculta até que um dispositivo esteja conectado no FlyCC.
- **Você está olhando a chave errada.** "Flycc popup" não é ela; role mais para baixo até "Popup Off".
- **Seu FlyCC está desatualizado.** Atualize para a versão atual na página de [Aplicativos úteis](/pt/useful-apps).

## Sem Android? Uma ferramenta gratuita para Mac ou PC {#sem-android-uma-ferramenta-gratuita-para-mac-ou-pc}

A chave do pop-up fica no FlyCC para Android, e nem todo mundo tem um celular Android. A ferramenta da comunidade **airreps-popup** faz exatamente o mesmo trabalho a partir de um **Mac ou PC Windows** via Bluetooth:

- `off` — remove o pop-up.
- `on` — traz o pop-up de volta.
- `status` — lê o estado atual sem alterar nada.

Ela conversa com a mesma flag de firmware, portanto o resultado é idêntico ao da chave do FlyCC e passa a valer no seu iPhone.

### Como executar

Primeiro emparelhe os fones ao seu computador, **fora do estojo**. Depois cole o comando do seu sistema operacional no terminal e escolha no menu:

**macOS (Terminal):**

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash
```

**Windows (PowerShell):**

```powershell
irm https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.ps1 | iex
```

Ela instala tudo o que precisa, incluindo Python, por conta própria. No menu, escolha **1** para remover o pop-up ou **2** para trazê-lo de volta. Ela lista seus fones pareados e você seleciona o seu.

Você pode pular o menu passando o comando diretamente:

```sh
curl -fsSL https://raw.githubusercontent.com/airpodsreplicas/airreps-popup/main/install.sh | bash -s -- off
```

No Windows, defina o comando primeiro e depois cole a linha: `$env:AIRREPS_POPUP_CMD='off'`.

O download e as instruções completas estão no projeto: **[airreps-popup no GitHub](https://github.com/airpodsreplicas/airreps-popup)**.

## Alterar o número de série

O número de série (aquele exibido em Ajustes → Geral → Sobre e nos ajustes de Bluetooth) é o mesmo tipo de dado de firmware que o pop-up — e a mesma ferramenta o altera. Assim como o pop-up, uma atualização de firmware o apaga e você precisa gravá-lo novamente.

Exibir o número de série atual:

```sh
airreps-popup serial
```

Definir um novo (10 caracteres ASCII é o formato padrão dos AirPods, máximo de 30):

```sh
airreps-popup serial QXNRHHYXP6
```

A ferramenta grava em ambos os fones e confirma a leitura. O novo valor aparece assim que você reconectar ou emparelhar novamente. Observe que os números de série individuais do fone esquerdo e direito são gravados de fábrica por unidade e não mudam.

## O que saber

- **É reversível.** Se você ocultar o pop-up e mudar de ideia, execute `on` (ou reverta a chave no FlyCC). Não é definitivo.
- **Aplica-se aos fones, não a um único celular.** Depois de configurado, vale no iPhone, no Mac e em qualquer outro celular — até que uma atualização de firmware redefina e você reaplique.
- **Um aplicativo por vez.** O canal de controle é exclusivo — desconecte o FlyCC antes de usar a ferramenta de PC e vice-versa.
- **Nem todo modelo tem isso.** É uma flag dos **Pro 3 V7 TB** (firmware YFY). Clones básicos Jieli não a expõem, e outros chipsets Airoha usam um layout de configurações diferente — a ferramenta de PC verifica e recusa gravar se a unidade não responder no canal YFY.

## Perguntas frequentes

::: details Remover o pop-up faz os fones pararem de funcionar no iPhone?
Não. Isso remove apenas a animação de conexão. Emparelhamento, áudio, ANC, controles e bateria continuam funcionando exatamente do mesmo jeito.
:::

::: details O pop-up vem ativado por padrão?
Geralmente sim. Este guia serve principalmente para quem quer removê-lo ou recebeu um par com ele desativado.
:::

::: details Ainda posso emparelhar normalmente depois de desativar?
Sim. Emparelhe pelos ajustes de Bluetooth como qualquer fone; os fones apenas deixam de mostrar o cartão animado.
:::

::: details Uma atualização de firmware redefine essa opção?
Um flash de firmware pode redefinir configurações. Verifique com `status` (ou pelo FlyCC / AirReps Studio) após qualquer atualização e ajuste novamente se necessário.
:::
