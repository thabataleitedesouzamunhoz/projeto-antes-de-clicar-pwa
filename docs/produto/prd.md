# PRD — Antes de Clicar

## 1. Visão do produto e objetivo
Antes de Clicar é uma aplicação web progressiva que apoia a revisão de mensagens e solicitações digitais potencialmente suspeitas. O objetivo é oferecer um fluxo acessível para inserir um conteúdo, revisar o que será compartilhado e, em uma evolução com backend, receber uma análise explicável e orientações prudentes.

A aplicação não deve prometer detectar todos os golpes nem declarar uma mensagem legítima com certeza. Deve funcionar como apoio à decisão, incentivando a confirmação por canais oficiais.

## 2. Problema, público e proposta de valor
**Problema:** diante de mensagens inesperadas com urgência, cobranças ou pedidos de dinheiro, a pessoa pode ter dificuldade para reconhecer sinais de risco e decidir o que fazer.

**Público inicial:** usuários de serviços digitais que recebem mensagens, imagens ou solicitações financeiras inesperadas. Trata-se de público hipotético a validar.

**Proposta de valor:** ajudar a pessoa a fazer uma pausa, revisar o conteúdo e identificar próximos passos seguros por meio de uma experiência simples, responsiva e instalável.

## 3. Escopo funcional e requisitos
### Requisitos implementados na camada cliente
- Permitir entrada manual de texto.
- Permitir selecionar imagem nos formatos suportados pela interface.
- Exibir prévia local do conteúdo selecionado.
- Solicitar consentimento explícito antes de eventual envio.
- Oferecer leitura em voz alta quando a API de síntese de voz do navegador estiver disponível.
- Adaptar a interface para telas móveis e desktop.
- Disponibilizar manifesto e Service Worker para recursos PWA.
- Manter cache limitado ao shell estático da aplicação.

### Requisitos planejados
- Disponibilizar endpoint de análise `POST /api/analyze`.
- Processar texto e imagem em serviço de backend.
- Retornar explicação, sinais observados, limitações e próximos passos.
- Apresentar resultados com linguagem clara e indicação de incerteza.
- Definir política de retenção, descarte e proteção do conteúdo enviado.

### Fora do escopo atual
- Garantia de identificação de fraude.
- Integração direta com bancos ou órgãos públicos.
- Autenticação e histórico persistente de casos.
- Compartilhamento automático com contatos de confiança.
- Backend ou modelo de IA operacional nesta versão.

## 4. Fluxos principais e experiência
### Fluxo de revisão
1. A pessoa acessa a aplicação pelo navegador ou atalho instalado.
2. Insere o texto ou seleciona uma imagem.
3. Confere a prévia do conteúdo.
4. Concede autorização explícita para prosseguir.
5. Na versão atual, a interface informa a indisponibilidade da análise remota enquanto o backend não estiver implementado.
6. Em versão futura, o cliente enviará a solicitação ao backend e apresentará a resposta com explicação e orientações.

### Princípios de experiência
- Linguagem simples e não alarmista.
- Ações e próximos passos visíveis.
- Consentimento antes do envio.
- Nenhuma conclusão automática fictícia.
- Comunicação explícita dos limites da ferramenta.

## 5. Requisitos não funcionais, privacidade e segurança
- Interface responsiva e compatível com navegadores modernos.
- Recursos PWA instaláveis em navegadores compatíveis.
- Cache apenas de arquivos estáticos; não armazenar mensagens, imagens ou resultados pessoais no Service Worker.
- Solicitações de análise remota dependem de conectividade.
- Tráfego futuro deverá utilizar HTTPS.
- Segredos e credenciais de provedores de IA devem permanecer no servidor.
- Conteúdo enviado deve ser tratado como dado não confiável.
- A implementação do backend deverá definir retenção mínima, descarte e controles de acesso.
- A interface deve evitar alegações de certeza e oferecer orientação para confirmação em canais oficiais.

## 6. Critérios de aceite, métricas e dependências
### Critérios de aceite da versão cliente
- A página carrega e apresenta a interface principal.
- É possível inserir texto e selecionar imagem para pré-visualização.
- A aplicação solicita consentimento antes de iniciar envio.
- A interface adapta-se a telas móveis e desktop.
- Manifesto e Service Worker estão disponíveis no projeto.
- O cache do Service Worker não inclui conteúdo pessoal nem respostas da API.
- Sem backend disponível, a interface não inventa resultado de análise.

### Métricas para validação futura
- Taxa de conclusão do fluxo de revisão.
- Tempo para concluir uma tarefa de teste.
- Compreensão dos avisos e limitações.
- Percepção de utilidade e confiança.
- Taxa de retorno à aplicação.

### Dependências e estado
A análise automatizada depende da implementação e implantação de um backend para `POST /api/analyze`. A qualidade da análise dependerá de requisitos, dados, modelo ou regras selecionadas e avaliação de desempenho. A execução de testes de build e compatibilidade deve ser registrada separadamente quando realizada.

**Estado do documento:** especificação inicial do produto. Os requisitos planejados não devem ser interpretados como funcionalidades já entregues.
