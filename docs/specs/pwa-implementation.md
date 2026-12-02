# Implementação da abordagem PWA

## Abordagem escolhida

A abordagem escolhida é **Progressive Web App (PWA)**, correspondente ao tema do slide 54 da apresentação da disciplina. Uma PWA utiliza tecnologias web e recursos disponibilizados pelo navegador para aproximar a experiência de um aplicativo, mantendo o acesso por URL e permitindo instalação nos ambientes compatíveis.

## Aplicação no Antes de Clicar

A aplicação foi iniciada com React e Vite. O React organiza a interface em componentes e estados; o Vite fornece o servidor de desenvolvimento e o processo de build. A camada PWA utiliza:

- `public/manifest.webmanifest`: nome, ícone, cores, escopo e modo de exibição na instalação.
- `public/sw.js`: service worker que mantém disponível o shell estático da aplicação e permite abrir a interface quando não há conexão.
- Layout responsivo: adapta a interface a telas pequenas e grandes.
- APIs do navegador: seleção local de imagem, detecção de conectividade e leitura de texto em voz alta quando suportada.

## Decisão de cache e privacidade

O PRD determina que a análise dependa de internet e que mensagens, prints e resultados não sejam disponibilizados offline nem armazenados automaticamente em cache persistente no dispositivo. Por isso, o service worker armazena apenas recursos estáticos da interface. Requisições `POST`, chamadas `/api/`, uploads e resultados não entram no cache. Sem conexão, a solicitação de análise é bloqueada e o usuário recebe uma orientação.

## Fluxo implementado

1. O usuário cola o texto da cobrança/pedido de dinheiro ou seleciona uma imagem.
2. A interface mostra uma prévia local da imagem e valida o tamanho máximo de 8 MB.
3. O usuário autoriza explicitamente o envio.
4. Com conexão, o frontend envia os dados em `multipart/form-data` para `POST /api/analyze`.
5. O frontend só apresenta o resultado se o serviço responder com uma explicação. Se o endpoint não existir ou falhar, informa que a análise não foi concluída; não cria uma classificação fictícia.
6. Quando há resultado, o usuário pode solicitar leitura em voz alta ou interrompê-la.

## Limites desta entrega

O frontend e a estrutura PWA estão implementados. O endpoint multimodal `/api/analyze` ainda precisa ser desenvolvido no backend, incluindo integração com provedor de IA, validação de arquivos, proteção contra abuso, política de retenção, segurança e testes com casos sintéticos. Portanto, esta entrega ainda não realiza análise real de textos ou imagens. O fluxo de contato de confiança, autenticação, armazenamento de casos e exclusão também permanece pendente, conforme as decisões abertas do PRD.

## Como executar

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

A instalação e o service worker devem ser testados em `localhost` ou em ambiente HTTPS. O comando `python scripts/validar_entrega.py` verifica somente a estrutura documental, não o funcionamento da aplicação.
