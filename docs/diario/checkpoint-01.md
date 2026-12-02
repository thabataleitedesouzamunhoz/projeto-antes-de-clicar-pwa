# Diário do projeto — Checkpoint 01

## Identificação
- Projeto: Antes de Clicar
- Abordagem técnica: Progressive Web App (PWA)
- Stack da interface: React + Vite
- Integrantes: Thabata Leite, Rebeca Assis e Juan Almeida
- Repositório: https://github.com/thabataleitedesouzamunhoz/projeto-antes-de-clicar-pwa

## Objetivo do checkpoint
Registrar o estado inicial do produto, as decisões de arquitetura e a distinção entre o que está implementado e o que permanece planejado.

## Contexto do produto
A proposta é apoiar pessoas que recebem mensagens inesperadas com cobranças ou pedidos de dinheiro. O fluxo busca incentivar uma pausa, permitir a revisão do conteúdo e, em evolução futura, apresentar sinais de atenção e próximos passos.

As necessidades do público e a proposta de valor permanecem hipóteses que exigem validação com usuários.

## Decisão técnica
Foi escolhida a abordagem PWA, apresentada no material da disciplina Intelligent Web Dev — Aula 01, slide 54. A PWA utiliza capacidades do navegador para otimizar a experiência de uma aplicação web, incluindo manifesto e Service Worker.

A interface é construída com React e Vite. O manifesto descreve a aplicação para instalação em navegadores compatíveis. O Service Worker mantém cache restrito aos recursos estáticos da interface.

## Escopo implementado neste checkpoint
- Estrutura cliente em React + Vite.
- Interface responsiva.
- Entrada de texto e seleção de imagem.
- Pré-visualização local da imagem.
- Etapa de consentimento explícito.
- Leitura em voz alta quando suportada pelo navegador.
- Manifesto PWA e Service Worker.
- Cache do shell estático, sem persistência intencional de mensagens, uploads ou resultados.

## Itens ainda não implementados
- Backend para `POST /api/analyze`.
- Análise automatizada por IA ou regras.
- Autenticação, histórico e persistência de casos.
- Compartilhamento com contato de confiança.
- Política operacional de retenção e exclusão no backend.

A interface não deve produzir resultados fictícios enquanto o serviço de análise não existir.

## Riscos e cuidados
- Falsa sensação de segurança causada por uma classificação categórica.
- Exposição de dados pessoais em mensagens e imagens.
- Dependência de conectividade para análise remota.
- Diferenças de suporte a instalação e recursos PWA entre navegadores.
- Necessidade de testes com usuários para validar clareza e utilidade.

## Próximas atividades
1. Validar a proposta e o fluxo com participantes usando exemplos fictícios.
2. Refinar requisitos e critérios de aceite.
3. Projetar o contrato da API de análise.
4. Definir arquitetura, segurança e política de dados do backend.
5. Implementar testes automatizados e executar build em ambiente com dependências disponíveis.
6. Registrar evidências reais de execução e feedback.

## Evidências e status
Este checkpoint é um registro documental do escopo e das decisões iniciais. Não constitui evidência de teste de produção, validação de modelo de IA ou aprovação formal de usuários.

## Revisão
- Estado: checkpoint documental inicial.
- Revisão futura: atualizar após validação com usuários e implementação do backend.
