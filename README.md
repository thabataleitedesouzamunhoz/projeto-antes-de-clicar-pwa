# Antes de Clicar

PWA responsiva para apoiar a avaliação de mensagens de cobrança e pedidos de dinheiro.

## Implementação inicial

A interface foi construída com **React + Vite**. A PWA utiliza `public/manifest.webmanifest` e `public/sw.js` para instalação e cache limitado ao shell estático.

### Requisitos

- Node.js 20 ou superior (recomendado).
- npm.

### Executar localmente

```bash
npm install
npm run dev
```

Para validar a compilação:

```bash
npm run build
npm run preview
```

## Estado funcional e limites

- Entrada manual de texto e imagem (PNG, JPG e WEBP).
- Pré-visualização local da imagem selecionada.
- Consentimento explícito antes de enviar conteúdo.
- Leitura em voz alta do resultado usando o recurso de voz do navegador, quando disponível.
- Manifesto e service worker para instalação e shell offline.
- A interface não guarda mensagens, imagens ou resultados em cache persistente.
- Sem conexão, a solicitação de análise fica desabilitada.
- O formulário está preparado para `POST /api/analyze` usando `multipart/form-data`, mas **o backend multimodal ainda não está implementado**. Sem esse endpoint, o app informa que a análise não está disponível e não inventa um resultado.

O endpoint futuro deverá considerar texto, elementos visuais e contexto disponível; retornar explicação, sinais vinculados ao material, próximos passos e limitações; e tratar o conteúdo enviado como dado não confiável. Credenciais de provedores de IA devem permanecer no servidor.

O compartilhamento com contato de confiança, autenticação, persistência de casos e exclusão ainda não foram implementados, pois dependem de decisões de arquitetura, privacidade e autorização descritas no PRD.

## PWA e privacidade

O service worker armazena somente o shell estático da aplicação e os assets de interface. Requisições `/api/`, uploads e resultados não são armazenados pelo service worker. A análise exige internet. A instalação é opcional.

Para testar a instalação e o service worker, use `npm run build` e `npm run preview` em localhost ou publique em HTTPS.

## Validação documental

```bash
python scripts/validar_entrega.py
```

Esse script valida apenas a estrutura documental; não testa a aplicação nem a qualidade de qualquer análise de IA.
