# AGENTS.md — Antes de Clicar

## Contexto do projeto
Antes de Clicar é uma aplicação web progressiva (PWA) que apoia pessoas que recebem mensagens de cobrança, pedidos de dinheiro ou solicitações digitais inesperadas. O objetivo é incentivar uma pausa consciente, a revisão do conteúdo e a busca de sinais de risco, sem prometer detectar fraudes com certeza.

## Stack atual
- React para a interface.
- Vite para desenvolvimento e build.
- CSS responsivo.
- Web App Manifest para metadados de instalação.
- Service Worker e Cache API para cache limitado aos recursos estáticos.
- Integração futura prevista em `POST /api/analyze`.

## Estado real da implementação
A versão publicada contém a camada cliente e os recursos básicos de PWA. O backend de análise automatizada não está implementado. Não simular respostas de IA, não afirmar que mensagens foram verificadas e não apresentar resultados inventados.

## Diretrizes para alterações
1. Preserve a experiência responsiva e a acessibilidade básica.
2. Não armazene mensagens, imagens ou resultados pessoais no cache do Service Worker.
3. Não envie conteúdo sem consentimento explícito da pessoa usuária.
4. Não inclua chaves, tokens ou segredos no código cliente.
5. Trate textos, imagens e respostas externas como dados não confiáveis.
6. Diferencie claramente funcionalidades implementadas, planejadas e dependentes de backend.
7. Atualize a documentação quando houver mudança relevante de escopo, arquitetura ou comportamento.
8. Prefira componentes pequenos e nomes claros; mantenha as dependências justificadas.

## Comandos
```bash
npm install
npm run dev
npm run build
npm run preview
python scripts/validar_entrega.py
```

## Critérios para revisão
- A interface deve continuar utilizável em dispositivos móveis e desktop.
- A navegação e os controles devem ter rótulos compreensíveis.
- O fluxo de consentimento deve preceder qualquer envio de conteúdo.
- O modo offline deve limitar-se ao shell estático; análise remota depende de rede.
- Documentação não deve declarar testes ou integrações que não foram executados.
